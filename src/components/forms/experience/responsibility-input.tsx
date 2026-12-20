import { useEffect, useId, useRef, useState } from 'react'
import { FormTextarea } from '../../common/form'
import { Sparkles } from 'lucide-react'
import { RemoveButton } from '#/components/common/remove-button'
import { Tooltip } from '#/components/common/delete-card-btn'
import * as AiService from '#/services/ai.service'
import type { WorkExperience } from '#/types/template.type'
import { RefineResponsibilitySkeleton } from './refine-responsibility-skeleton'
import { useAuth } from '#/context/auth.context'
import { useToast } from '#/context/toast.context'

export interface ResponsibilityInputProps {
  exp: WorkExperience
  value: string
  onChange: (value: string) => void
  onRemove: () => void
}

export function ResponsibilityInput({
  exp,
  value,
  onChange,
  onRemove,
}: ResponsibilityInputProps) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const { error, success } = useToast()
  const isAuthenticated = user?.type === 'authenticated'
  const tooltipId = useId()
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const typingInputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current)
    }
  }, [])

  useEffect(() => {
    if (isTyping && typingInputRef.current) {
      typingInputRef.current.scrollTop = typingInputRef.current.scrollHeight
    }
  }, [value, isTyping])

  async function handleReqRefinement(e: React.MouseEvent<HTMLButtonElement>) {
    e.stopPropagation()

    if (!isAuthenticated) return

    if (!value) {
      error('You have to provide a responsibility to refine', 'Error')
      return
    }

    setLoading(true)

    try {
      const response = await AiService.refineResponsibility({
        responsibility: value,
        position: exp.position,
        company: exp.company,
      })

      if (!('data' in response)) throw new Error(response.message)

      const refinedText = response.data
      setLoading(false)
      setIsTyping(true)
      onChange('')

      let i = 0
      const charDelay = Math.max(12, Math.min(30, 2500 / refinedText.length))

      function typeNext() {
        i++
        onChange(refinedText.slice(0, i))
        if (i < refinedText.length) {
          typingTimeoutRef.current = setTimeout(typeNext, charDelay)
        } else {
          setIsTyping(false)
          success('Responsibility refined successfully')
        }
      }

      typingTimeoutRef.current = setTimeout(typeNext, charDelay)
    } catch (err) {
      error(err instanceof Error ? err.message : String(err), 'Error')
      setLoading(false)
    }
  }

  if (loading) {
    return <RefineResponsibilitySkeleton />
  }

  return (
    <div className="space-y-1">
      <div className="flex items-start gap-2">
        {isTyping ? (
          <div className="noscroll flex flex-1 items-start rounded-control border border-border bg-surface py-2 ai-typing-glow">
            <textarea
              ref={typingInputRef}
              readOnly
              value={value}
              rows={1}
              className="noscroll min-h-16 field-sizing-content min-w-0 flex-1 resize-none bg-transparent px-4 outline-none caret-transparent"
            />
            <div className="flex shrink-0 items-center gap-1 px-2 pt-1">
              <span className="ai-cursor" />
              <Sparkles size={14} className="animate-pulse text-accent" />
            </div>
          </div>
        ) : (
          <FormTextarea
            value={value}
            classname="flex-1"
            name="responsibility"
            onChange={(e) => onChange(e.target.value)}
            placeholder="Built and maintained internal tooling that reduced deployment time by 50%"
            extra={
              <button
                type="button"
                onClick={handleReqRefinement}
                className="group relative flex size-7 items-center justify-center rounded-control text-secondary transition-colors hover:bg-accent-soft hover:text-accent"
                aria-label="Refine with AI"
                aria-describedby={tooltipId}
              >
                <Tooltip
                  id={tooltipId}
                  label={
                    isAuthenticated ? 'Refine with AI' : 'Log in to refine'
                  }
                />
                <Sparkles size={16} />
              </button>
            }
          />
        )}
        <RemoveButton label="Remove responsibility" onClick={onRemove} />
      </div>
    </div>
  )
}

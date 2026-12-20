import { useState } from 'react'
import { ArrowRightIcon, FilePlusCorner, FileUp } from 'lucide-react'
import { Modal } from '#/components/common/modal'
import { Button } from '#/components/common/button'
import { OptionCard } from '#/components/builder/cards/option-card'
import { ResumeUploadDropzone } from '#/components/builder/sections/resume-upload-dropzone'
import { usePdfTextExtraction } from '#/hooks/use-pdf-text-extraction'
import * as AiService from '#/services/ai.service'

import type { TemplateData } from '#/types/template.type'

type StartMethod = 'blank' | 'upload'
type View = 'choose-method' | 'upload'

const VIEW_COPY: Record<View, { title: string; description: string }> = {
  'choose-method': {
    title: 'How do you want to begin?',
    description: 'Pick a starting point. You can change every detail later.',
  },
  upload: {
    title: 'Import your resume',
    description: "We'll extract your details and fill the template.",
  },
}

export function CreateResumeModal({
  selectedTemplateId,
  createResume,
}: {
  selectedTemplateId: string | null
  createResume: (data?: TemplateData) => Promise<void>
}) {
  const upload = usePdfTextExtraction()
  const [open, setOpen] = useState(false)
  const [view, setView] = useState<View>('choose-method')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [method, setMethod] = useState<StartMethod | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const canContinue =
    !isSubmitting &&
    (view === 'choose-method'
      ? method !== null
      : upload.state.status === 'ready')

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen && isSubmitting) return

    setOpen(nextOpen)
    if (nextOpen) return

    setView('choose-method')
    setMethod(null)
    setSubmitError(null)
    upload.reset()
  }

  async function submit(getData?: () => Promise<TemplateData>) {
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      await createResume(getData ? await getData() : undefined)
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Unable to create resume.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  async function parseUploadedResume(text: string) {
    const response = await AiService.parseResumeData({ text })
    if (!('data' in response)) throw new Error(response.message)
    return response.data
  }

  async function handleContinue() {
    switch (view) {
      case 'choose-method':
        if (method === 'blank') await submit()
        if (method === 'upload') setView('upload')
        return

      case 'upload': {
        if (upload.state.status !== 'ready') return
        const { text } = upload.state
        await submit(() => parseUploadedResume(text))
        return
      }
    }
  }

  const { title, description } = VIEW_COPY[view]

  return (
    <Modal
      open={open}
      title={title}
      description={description}
      onOpenChange={handleOpenChange}
      trigger={
        <Button
          text="Continue"
          iconPosition="right"
          disabled={!selectedTemplateId}
          icon={<ArrowRightIcon size={16} />}
        />
      }
      width="md"
      footer={
        <div className="flex gap-2 items-center justify-end">
          {view === 'upload' ? (
            <Button
              variants="ghost"
              text="Back"
              disabled={isSubmitting}
              onClick={() => {
                setView('choose-method')
                setSubmitError(null)
              }}
            />
          ) : (
            <Button
              variants="ghost"
              text="Cancel"
              onClick={() => handleOpenChange(false)}
            />
          )}

          <Button
            text={isSubmitting ? 'Creating…' : 'Continue'}
            onClick={handleContinue}
            disabled={!canContinue}
          />
        </div>
      }
    >
      <div className="flex flex-col items-center gap-4">
        {view === 'choose-method' && (
          <div role="radiogroup" className="w-full flex flex-col gap-3">
            <OptionCard
              title="Start from Scratch"
              icon={<FilePlusCorner size={20} />}
              isSelected={method === 'blank'}
              onClick={() => setMethod('blank')}
              description="Begin with an empty and clean slate."
            />
            <OptionCard
              title="Upload Resume"
              icon={<FileUp size={20} />}
              isSelected={method === 'upload'}
              onClick={() => setMethod('upload')}
              description="We'll extract the information and fill the template."
            />
          </div>
        )}

        {view === 'upload' && (
          <ResumeUploadDropzone
            state={upload.state}
            onSelectFile={upload.selectFile}
            onRemove={upload.reset}
          />
        )}

        {submitError && (
          <p
            role="alert"
            className="w-full px-3 py-2 rounded-control bg-danger-soft text-sm text-danger-strong font-medium"
          >
            {submitError}
          </p>
        )}
      </div>
    </Modal>
  )
}

import { useRef, useState } from 'react'
import { Button } from '#/components/common/button'
import { TEMPLATES } from '#/data/templates/registry'
import { TemplateCard } from '#/components/template-card'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useDataSource } from '#/context/data-source.context'
import { CreateResumeModal } from '#/components/builder/modals/create-resume-modal'
import type { TemplateData } from '#/types/template.type'
import { useToast } from '#/context/toast.context'

export const Route = createFileRoute('/builder/templates')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()
  const { repository } = useDataSource()
  const templateContainer = useRef<HTMLDivElement>(null)
  const { error: toastError } = useToast()
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(
    null,
  )

  const handleScroll = (direction: 'left' | 'right') => {
    if (!templateContainer.current) return
    const container = templateContainer.current
    const scrollAmount = direction === 'left' ? -1 : 1
    const card = container.querySelector<HTMLElement>(':scope > button')
    const cardWidth = card?.offsetWidth ?? container.offsetWidth
    container.scrollBy({
      left: scrollAmount * cardWidth + 16,
      behavior: 'smooth',
    })
  }

  const handleCreateResume = async (data?: TemplateData) => {
    if (!selectedTemplateId) return
    try {
      const rand = crypto.randomUUID().slice(0, 8)

      const resume_id = await repository.createResume({
        template_id: selectedTemplateId,
        title: `New Resume-${rand}`,
        data,
      })

      navigate({ to: `/builder/${resume_id}` })
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      toastError(message)
    }
  }

  return (
    <main className="w-full flex flex-col justify-center items-center">
      <section className="page-container py-8 sm:py-12 min-[1440px]:py-20">
        <div className="flex flex-col gap-2">
          <h1 className="text-heading-1 font-semibold">Template Gallery</h1>
          <p className="text-secondary text-body-lg">
            Select a foundation for your professional narrative. Our minimalist,
            editorially-structured <br className="hidden lg:block" /> layouts
            ensure your content remains the focal point.
          </p>
        </div>
        <div
          ref={templateContainer}
          className="w-full gap-6 sm:gap-0 sm:min-h-112.5 overflow-x-scroll flex-1 flex items-center mt-6 py-3 sm:py-6 px-4 noscroll snap-x snap-proximity"
        >
          {TEMPLATES.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              isSelected={selectedTemplateId === template.id}
              onSelect={() => setSelectedTemplateId(template.id)}
            />
          ))}
        </div>

        <div className="w-full flex items-center justify-between px-2 my-4 lg:mb-0">
          <div className="flex gap-2">
            <Button
              size="icon"
              variants="outline"
              aria-label="Previous templates"
              onClick={() => handleScroll('left')}
              icon={<ArrowLeftIcon size={16} />}
            />
            <Button
              size="icon"
              variants="outline"
              aria-label="Next templates"
              onClick={() => handleScroll('right')}
              icon={<ArrowRightIcon size={16} />}
            />
          </div>

          <CreateResumeModal
            createResume={handleCreateResume}
            selectedTemplateId={selectedTemplateId}
          />
        </div>
      </section>
    </main>
  )
}

import { useResume } from '#/hooks/use-resumes'
import { useDebounce } from '#/hooks/use-debounce'
import { useEffect, useRef, useState } from 'react'
import { buttonStyles } from '#/components/common/button'
import { FileText, LayoutGrid } from 'lucide-react'
import { FormField } from '#/components/common/form'
import { useResumeData } from '#/hooks/use-resume-data'
import type { SectionId } from '#/data/templates/sections'
import { useDataSource } from '#/context/data-source.context'
import { SkillsForm } from '#/components/forms/skills/skills-form'
import { FormNavigation } from '#/components/forms/form-navigation'
import { GeneralInfoForm } from '#/components/forms/general-info-form'
import { ProjectsForm } from '#/components/forms/projects/projects-form'
import { createFileRoute, Link, useParams } from '@tanstack/react-router'
import { EducationForm } from '#/components/forms/education/education-form'
import { ExperienceForm } from '#/components/forms/experience/experience-form'
import { PdfPreviewSection } from '#/components/builder/pdf-preview-section'
import { ResumeSectionTopBar } from '#/components/builder/resume-section-topbar'
import { ResumeSectionSideBar } from '#/components/builder/resume-section-sidebar'

export const Route = createFileRoute('/builder/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id: resumeId } = useParams({ from: '/builder/$id' })
  const resume = useResume(resumeId)

  const { repository } = useDataSource()
  const { updateResumeData, renameResume } = repository

  const [title, setTitle] = useState('')
  const debouncedTitle = useDebounce(title, 600)
  const { resumeData, dispatch } = useResumeData()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const previewResumeData = useDebounce(resumeData, 300)
  const debouncedResumeData = useDebounce(resumeData, 600)
  const [activeSection, setActiveSection] = useState<SectionId>('general')
  const [isPreviewVisible, setIsPreviewVisible] = useState(false)

  const hydratedId = useRef<string | null>(null)
  useEffect(() => {
    if (resume && hydratedId.current !== resumeId) {
      dispatch({ type: 'SET_RESUME_DATA', data: resume.data })
      setTitle(resume.title)
      hydratedId.current = resumeId
    }
  }, [resume, resumeId, dispatch])

  useEffect(() => {
    if (hydratedId.current !== resumeId) return
    updateResumeData(resumeId, debouncedResumeData)
  }, [debouncedResumeData, resumeId, updateResumeData])

  useEffect(() => {
    if (hydratedId.current !== resumeId) return
    renameResume(resumeId, debouncedTitle)
  }, [debouncedTitle, resumeId, renameResume])

  if (!resume)
    return (
      <div className="page-container flex-1 flex flex-col gap-3 items-center justify-center text-center">
        <div className="mb-2 rounded-card bg-surface-muted p-5 text-secondary">
          <FileText size={40} />
        </div>
        <h1 className="text-heading-3 font-semibold">Resume not found</h1>
        <p className="max-w-md text-sm text-secondary">
          This document doesn't exist. The link may be wrong, or the resume has
          been deleted.
        </p>
        <Link
          to="/builder/templates"
          className={buttonStyles({ className: 'mt-3' })}
        >
          <LayoutGrid size={16} />
          Browse templates
        </Link>
      </div>
    )

  return (
    <main className="w-full flex-1 flex flex-col min-h-0">
      <ResumeSectionTopBar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isPreviewVisible={isPreviewVisible}
        setIsPreviewVisible={setIsPreviewVisible}
      />
      <section className="w-full flex-1 flex min-h-0 overflow-hidden">
        <ResumeSectionSideBar
          isOpen={sidebarOpen}
          activeSection={activeSection}
          isPreviewVisible={isPreviewVisible}
          setActiveSection={setActiveSection}
          setIsPreviewVisible={setIsPreviewVisible}
          onToggle={() => setSidebarOpen((prev) => !prev)}
        />
        <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-2 overflow-hidden">
          <div
            className={`${isPreviewVisible ? 'hidden lg:flex' : 'flex'} flex-1 min-h-0 flex-col py-4 px-4 min-[1440px]:px-8 overflow-y-auto short:max-h-dvh short:h-full lg:h-[calc(100dvh-var(--spacing-nav))] noscroll`}
          >
            <FormField
              classname="mb-5"
              name="Resume Name"
              label="Resume Name"
              value={title}
              inputClassName="bg-transparent"
              onChange={(e) => setTitle(e.target.value)}
            />

            {activeSection === 'general' && (
              <GeneralInfoForm dispatch={dispatch} resumeData={resumeData} />
            )}
            {activeSection === 'skills' && (
              <SkillsForm resumeData={resumeData} dispatch={dispatch} />
            )}
            {activeSection === 'experience' && (
              <ExperienceForm resumeData={resumeData} dispatch={dispatch} />
            )}
            {activeSection === 'education' && (
              <EducationForm resumeData={resumeData} dispatch={dispatch} />
            )}
            {activeSection === 'projects' && (
              <ProjectsForm resumeData={resumeData} dispatch={dispatch} />
            )}

            <FormNavigation
              section={activeSection}
              setActiveSection={setActiveSection}
              setIsPreviewVisible={setIsPreviewVisible}
            />
          </div>

          <PdfPreviewSection
            title={title}
            resumeId={resumeId}
            templateId={resume.template_id}
            previewData={previewResumeData}
            isPreviewVisible={isPreviewVisible}
          />
        </div>
      </section>
    </main>
  )
}

import { buttonStyles } from '#/components/common/button'
import { useResumes } from '#/hooks/use-resumes'
import { useAuth } from '#/context/auth.context'
import { useDataSource } from '#/context/data-source.context'
import type { ResumeMetadata } from '#/types/db.type'
import { formatDate } from '#/utils/date'
import { createFileRoute, Link } from '@tanstack/react-router'
import { Download, Edit, Plus, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useToast } from '#/context/toast.context'
import { downloadResume } from '#/utils/resume'

export const Route = createFileRoute('/resumes')({ component: RouteComponent })

function RouteComponent() {
  const resumes = useResumes()
  const { user } = useAuth()

  return (
    <div className="page-container py-8 sm:py-12">
      <div className="w-full flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-heading-2 font-semibold">My Resumes</h1>
          <span className="text-sm text-secondary">
            {resumes?.length ?? 0} Documents
          </span>
        </div>
        <Link to="/builder/templates" className={buttonStyles()}>
          Create resume
          <Plus size={16} />
        </Link>
      </div>
      {user?.type === 'guest' && (
        <div className="w-full mt-6 border border-border rounded-card bg-surface p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium">
              You're working as a guest
            </span>
            <span className="text-sm text-secondary">
              Resumes are stored on this device only. Create a free account to
              sync them anywhere and get free AI tokens.
            </span>
          </div>
          <Link
            to="/login"
            className="text-sm text-secondary underline underline-offset-2"
          >
            Log in
          </Link>
        </div>
      )}
      {resumes && resumes.length === 0 ? (
        <p className="text-secondary mt-10">
          No resumes yet. Create one to get started.
        </p>
      ) : (
        <section className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {resumes?.map((resume) => (
            <ResumeCard key={resume.id} resume={resume} />
          ))}
        </section>
      )}
    </div>
  )
}

function ResumeCard({ resume }: { resume: ResumeMetadata }) {
  const { repository } = useDataSource()
  const [isDownloading, setIsDownloading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const { success: toastSuccess, error: toastError } = useToast()

  useEffect(() => {
    if (!resume.preview) {
      setPreviewUrl(null)
      return
    }
    const url = URL.createObjectURL(resume.preview)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [resume.preview])

  const fallbackSrc =
    '/images/template/' + resume.template_id.split('-')[1] + '.webp'

  async function handleDownload() {
    if (isDownloading) return

    setIsDownloading(true)
    try {
      const fullResume = await repository.getResume(resume.id)
      if (!fullResume) {
        toastError('Failed to setup resume for download')
        return
      }

      await downloadResume(fullResume)

      toastSuccess('Resume downloaded successfully')
    } catch (error) {
      toastError('Failed to download resume')
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-card border border-border bg-surface">
      <div className="h-125 bg-surface-muted p-4">
        <img
          width={500}
          height={500}
          alt={resume.title}
          src={previewUrl ?? fallbackSrc}
          className="w-full h-full object-contain object-center shadow-card"
        />
      </div>
      <div className="flex flex-col gap-1 p-4 border-t border-border">
        <div className="w-full flex items-center justify-between gap-2">
          <span className="text-heading-4 font-semibold truncate">
            {resume.title}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={isDownloading}
              aria-label="Download resume"
              onClick={() => handleDownload()}
              className={buttonStyles({ variant: 'ghost', size: 'icon-sm' })}
            >
              <Download size={18} />
            </button>
            <button
              type="button"
              aria-label="Delete resume"
              onClick={() => repository.deleteResume(resume.id)}
              className={buttonStyles({
                variant: 'danger-ghost',
                size: 'icon-sm',
              })}
            >
              <Trash2 size={18} />
            </button>
            <Link
              to="/builder/$id"
              params={{ id: resume.id }}
              aria-label="Edit resume"
              className={buttonStyles({ variant: 'ghost', size: 'icon-sm' })}
            >
              <Edit size={18} />
            </Link>
          </div>
        </div>
        <span className="text-xs text-secondary">
          Edited {formatDate(resume.updated_at)}
        </span>
      </div>
    </div>
  )
}

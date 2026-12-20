import { Template1 } from '#/components/templates/template-1'
import { TEMPLATES } from '#/data/templates/registry'
import type { Resume } from '#/types/repository.type'
import { pdf } from '@react-pdf/renderer'

export async function downloadResume(resume: Resume) {
  const template = TEMPLATES.find((t) => t.id === resume.template_id)

  const SelectedTemplate = template?.component ?? Template1

  const blob = await pdf(<SelectedTemplate data={resume.data} />).toBlob()

  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${resume.title}.pdf`
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

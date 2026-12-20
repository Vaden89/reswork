import {
  FormSectionHeader,
  FormSubsectionHeader,
} from '#/components/forms/form-section-header'
import { useEffect } from 'react'
import { ProjectCard } from '../../project-card'
import type { Project } from '#/types/template.type'
import type { FormProps } from '#/types/section-forms.type'

export function ProjectsForm({ resumeData, dispatch }: FormProps) {
  const projects = resumeData.projects

  useEffect(() => {
    if (projects.length === 0) dispatch({ type: 'ADD_PROJECT' })
  }, [])

  const addProject = () => dispatch({ type: 'ADD_PROJECT' })

  const removeProject = (i: number) =>
    dispatch({ type: 'REMOVE_PROJECT', index: i })

  const updateProjectField = (i: number, field: keyof Project, value: string) =>
    dispatch({ type: 'UPDATE_PROJECT', index: i, field, value })

  const addTechnology = (i: number) =>
    dispatch({ type: 'ADD_TECHNOLOGY', index: i })

  const removeTechnology = (i: number, j: number) =>
    dispatch({ type: 'REMOVE_TECHNOLOGY', projIndex: i, techIndex: j })

  const updateTechnology = (i: number, j: number, value: string) =>
    dispatch({
      type: 'UPDATE_TECHNOLOGY',
      projIndex: i,
      techIndex: j,
      value,
    })

  return (
    <>
      <FormSectionHeader
        title="Project List"
        description="Showcase your most impactful work and personal projects."
      />
      <div className="w-full flex flex-col gap-4 mt-5">
        <FormSubsectionHeader
          title="Projects"
          addLabel="Add Project"
          onAdd={addProject}
        />
        {projects.map((proj, i) => (
          <ProjectCard
            key={i}
            project={proj}
            canRemove={projects.length > 1}
            onRemove={() => removeProject(i)}
            onUpdate={(field, value) => updateProjectField(i, field, value)}
            onAddTechnology={() => addTechnology(i)}
            onRemoveTechnology={(j) => removeTechnology(i, j)}
            onUpdateTechnology={(j, value) => updateTechnology(i, j, value)}
          />
        ))}
      </div>
    </>
  )
}

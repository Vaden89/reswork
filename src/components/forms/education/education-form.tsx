import {
  FormSectionHeader,
  FormSubsectionHeader,
} from '#/components/forms/form-section-header'
import { useEffect } from 'react'
import type { Education } from '#/types/template.type'
import type { FormProps } from '#/types/section-forms.type'
import { EducationCard } from './education-card'

export const EducationForm = ({ resumeData, dispatch }: FormProps) => {
  const education = resumeData.education

  useEffect(() => {
    if (education.length === 0) dispatch({ type: 'ADD_EDUCATION' })
  }, [])

  const addEducation = () => dispatch({ type: 'ADD_EDUCATION' })

  const removeEducation = (i: number) =>
    dispatch({ type: 'REMOVE_EDUCATION', index: i })

  const updateEducationField = (
    i: number,
    field: keyof Education,
    value: string,
  ) => dispatch({ type: 'UPDATE_EDUCATION', index: i, field, value })

  return (
    <>
      <FormSectionHeader
        title="Education"
        description="Add your academic background starting with the most recent."
      />
      <div className="w-full flex flex-col gap-4 mt-5">
        <FormSubsectionHeader
          title="Degrees"
          addLabel="Add Degree"
          onAdd={addEducation}
        />
        {education.map((edu, i) => (
          <EducationCard
            key={i}
            edu={edu}
            canRemove={education.length > 1}
            onRemove={() => removeEducation(i)}
            onUpdate={(field, value) => updateEducationField(i, field, value)}
          />
        ))}
      </div>
    </>
  )
}

import {
  FormSectionHeader,
  FormSubsectionHeader,
} from '#/components/forms/form-section-header'
import { useEffect } from 'react'
import { SkillGroupCard } from './skill-group-card'
import type { FormProps } from '#/types/section-forms.type'

export const SkillsForm = ({ resumeData, dispatch }: FormProps) => {
  const skills = resumeData.skills

  useEffect(() => {
    if (skills.length === 0) dispatch({ type: 'ADD_SKILL' })
  }, [])

  const addSkill = () => dispatch({ type: 'ADD_SKILL' })

  const removeSkill = (i: number) =>
    dispatch({ type: 'REMOVE_SKILL', index: i })

  const updateSkillName = (i: number, value: string) =>
    dispatch({ type: 'UPDATE_SKILL_NAME', index: i, value })

  const addSubSkill = (i: number) =>
    dispatch({ type: 'ADD_SUB_SKILL', index: i })

  const removeSubSkill = (i: number, j: number) =>
    dispatch({ type: 'REMOVE_SUB_SKILL', skillIndex: i, subSkillIndex: j })

  const updateSubSkill = (i: number, j: number, value: string) =>
    dispatch({
      type: 'UPDATE_SUB_SKILL',
      skillIndex: i,
      subSkillIndex: j,
      value,
    })

  return (
    <>
      <FormSectionHeader
        title="Skills"
        description="List your technical and soft skills grouped by category."
      />
      <div className="w-full flex flex-col gap-4 mt-5">
        <FormSubsectionHeader
          title="Skill Groups"
          addLabel="Add Skill Group"
          onAdd={addSkill}
        />
        {skills.map((skill, i) => (
          <SkillGroupCard
            key={i}
            skill={skill}
            canRemove={skills.length > 1}
            onRemove={() => removeSkill(i)}
            onAddSubSkill={() => addSubSkill(i)}
            onRemoveSubSkill={(j) => removeSubSkill(i, j)}
            onUpdateName={(value) => updateSkillName(i, value)}
            onUpdateSubSkill={(j, value) => updateSubSkill(i, j, value)}
          />
        ))}
      </div>
    </>
  )
}

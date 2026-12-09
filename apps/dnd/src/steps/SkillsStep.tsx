import { ChoiceGrid, Field } from '@forge/ui'
import { backgroundById } from '../data/backgrounds'
import { classById } from '../data/classes'
import { speciesById } from '../data/species'
import type { StepProps } from './props'

export function SkillsStep({ state, dispatch }: StepProps) {
  if (!state.classId) return null
  const cls = classById(state.classId)
  const background = state.backgroundId ? backgroundById(state.backgroundId) : null
  const species = state.speciesId ? speciesById(state.speciesId) : null

  const fromBackground = background?.skills ?? []
  const classOptions = cls.skills
    .filter((skill) => !fromBackground.includes(skill) && skill !== state.extraSkill)
    .map((skill) => ({ id: skill, label: skill }))
  const extraOptions = (species?.skillFrom ?? [])
    .filter((skill) => !fromBackground.includes(skill) && !state.skills.includes(skill))
    .map((skill) => ({ id: skill, label: skill }))

  return (
    <>
      {background && (
        <p className="dnd-note">
          From {background.name}: {background.skills.join(' and ')}.
        </p>
      )}
      <Field label={`${cls.name} skills`} hint={`Pick ${cls.skillCount}. Chosen: ${state.skills.length}.`}>
        <ChoiceGrid
          options={classOptions}
          selected={state.skills}
          max={cls.skillCount}
          onChange={(picks) => dispatch({ type: 'skills', picks })}
        />
      </Field>
      {species?.skillFrom && (
        <Field label={`Extra skill from ${species.name}`} hint="Pick 1.">
          <ChoiceGrid
            options={extraOptions}
            selected={state.extraSkill ? [state.extraSkill] : []}
            max={1}
            onChange={([skill]) => dispatch({ type: 'extraSkill', skill })}
          />
        </Field>
      )}
    </>
  )
}

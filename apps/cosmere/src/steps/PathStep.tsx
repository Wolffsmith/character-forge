import { ChoiceGrid, Field } from '@forge/ui'
import { PATHS, type PathId } from '../data/paths'
import { skillById } from '../data/skills'
import type { StepProps } from './props'

const options = PATHS.map((p) => ({
  id: p.id,
  label: p.name,
  hint: `${skillById(p.skill).name} · ${p.keyTalent}`,
}))

export function PathStep({ state, dispatch }: StepProps) {
  return (
    <Field
      label="Starting path"
      hint="You start with one free rank in its skill and its key talent."
    >
      <ChoiceGrid
        options={options}
        selected={state.path ? [state.path] : []}
        max={1}
        onChange={([id]) => dispatch({ type: 'path', path: id as PathId })}
      />
    </Field>
  )
}

import { ChoiceGrid, type Choice } from '@forge/ui'
import { abilityById } from '../data/abilities'
import { CLASSES } from '../data/classes'
import type { StepProps } from './props'

const options: Choice[] = CLASSES.map((c) => ({
  id: c.id,
  label: c.name,
  hint: `d${c.hitDie} · ${c.saves.map((id) => abilityById(id).short).join(', ')} saves · ${c.skillCount} skills`,
}))

export function ClassStep({ state, dispatch }: StepProps) {
  return (
    <ChoiceGrid
      label="Class"
      options={options}
      selected={state.classId ? [state.classId] : []}
      max={1}
      onChange={([id]) => dispatch({ type: 'class', id })}
    />
  )
}

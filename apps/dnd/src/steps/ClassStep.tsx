import { ChoiceGrid, type Choice } from '@forge/ui'
import { abilityShort } from '../data/abilities'
import { CLASSES } from '../data/classes'
import type { StepProps } from '../state'

const options: Choice[] = CLASSES.map((c) => ({
  id: c.id,
  label: c.name,
  hint: `d${c.hitDie} · ${c.saves.map(abilityShort).join(', ')} saves · ${c.skillCount} skills`,
}))

export function ClassStep({ state, dispatch }: StepProps) {
  return (
    <ChoiceGrid
      options={options}
      selected={state.classId ? [state.classId] : []}
      max={1}
      onChange={([id]) => dispatch({ type: 'class', id })}
    />
  )
}

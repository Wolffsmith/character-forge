import { Field } from '@forge/ui'
import type { TextField } from '../state'
import type { StepProps } from './props'

export function StoryStep({ state, dispatch }: StepProps) {
  const set = (field: TextField) => (e: { target: { value: string } }) =>
    dispatch({ type: 'text', field, value: e.target.value })

  return (
    <>
      <Field label="Purpose" hint="What drives your character.">
        <input value={state.purpose} onChange={set('purpose')} />
      </Field>
      <Field label="Obstacle" hint="What keeps getting in the way of that purpose.">
        <input value={state.obstacle} onChange={set('obstacle')} />
      </Field>
      <Field label="Goals (optional)" hint="One or two, a line each.">
        <textarea rows={3} value={state.goals} onChange={set('goals')} />
      </Field>
      <Field label="Character name">
        <input value={state.name} onChange={set('name')} />
      </Field>
    </>
  )
}

import { ChoiceGrid, Field } from '@forge/ui'
import { ANCESTRIES, CULTURES, CULTURES_PER_CHARACTER, LISTENER, type AncestryId } from '../data/origins'
import type { StepProps } from './props'

const ancestryOptions = ANCESTRIES.map((a) => ({ id: a.id, label: a.name, hint: a.hint }))

export function OriginsStep({ state, dispatch }: StepProps) {
  const isSinger = state.ancestry === 'singer'
  const cultures = CULTURES.filter((c) => isSinger || c !== LISTENER)
  const options = cultures.map((c) => ({ id: c, label: c }))

  return (
    <>
      <Field label="Ancestry">
        <ChoiceGrid
          options={ancestryOptions}
          selected={state.ancestry ? [state.ancestry] : []}
          max={1}
          onChange={([id]) => dispatch({ type: 'ancestry', ancestry: id as AncestryId })}
        />
      </Field>
      <Field
        label="Cultures"
        hint={`Up to ${CULTURES_PER_CHARACTER}. Each one is a cultural expertise.${isSinger ? '' : ' Listener is for singers.'}`}
      >
        <ChoiceGrid
          options={options}
          selected={state.cultures}
          max={CULTURES_PER_CHARACTER}
          onChange={(ids) => dispatch({ type: 'cultures', cultures: ids })}
        />
      </Field>
    </>
  )
}

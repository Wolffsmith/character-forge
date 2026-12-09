import { rollDie } from '@forge/contract'
import { Button, Field } from '@forge/ui'
import { BIRTHSIGNS, COAT_COLOURS, COAT_PATTERNS, PHYSICAL_DETAILS } from '../data/details'
import type { DetailPatch } from '../state'
import type { StepProps } from './props'

type DetailKey = keyof DetailPatch

const detailKeys = Object.keys(PHYSICAL_DETAILS).map(Number)

export function DetailsStep({ state, dispatch }: StepProps) {
  function rollAll() {
    dispatch({
      type: 'details',
      patch: {
        birthsign: rollDie(6),
        coatColour: rollDie(6),
        coatPattern: rollDie(6),
        detail: rollDie(6) * 10 + rollDie(6),
      },
    })
  }

  function select(key: DetailKey, label: string, options: { value: number; text: string }[]) {
    const change = (raw: string) => {
      dispatch({ type: 'details', patch: { [key]: raw === '' ? null : Number(raw) } as DetailPatch })
    }
    return (
      <Field label={label}>
        <select value={state[key] ?? ''} onChange={(e) => change(e.target.value)}>
          <option value="">Choose...</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.text}
            </option>
          ))}
        </select>
      </Field>
    )
  }

  return (
    <>
      <Button variant="ghost" onClick={rollAll}>
        Roll all details
      </Button>
      <div className="mausritter-details">
        {select(
          'birthsign',
          'Birthsign',
          BIRTHSIGNS.map((b, i) => ({ value: i + 1, text: `${b.name} (${b.disposition})` })),
        )}
        {select(
          'coatColour',
          'Coat colour',
          COAT_COLOURS.map((c, i) => ({ value: i + 1, text: c })),
        )}
        {select(
          'coatPattern',
          'Coat pattern',
          COAT_PATTERNS.map((p, i) => ({ value: i + 1, text: p })),
        )}
        {select(
          'detail',
          'Physical detail',
          detailKeys.map((k) => ({ value: k, text: PHYSICAL_DETAILS[k] })),
        )}
      </div>
      <Field label="Name">
        <input value={state.name} onChange={(e) => dispatch({ type: 'name', name: e.target.value })} />
      </Field>
    </>
  )
}

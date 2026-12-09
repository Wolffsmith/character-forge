import type { Dispatch } from 'react'
import { rollDie } from '@forge/contract'
import { Button, Field } from '@forge/ui'
import { birthsigns, coatColors, coatPatterns, physicalDetails } from '../data/details'
import { d66 } from '../rules/d66'
import type { Action, DetailPatch, State } from '../rules/wizard'

type Props = { state: State; dispatch: Dispatch<Action> }

type DetailKey = 'birthsign' | 'coatColor' | 'coatPattern' | 'detail'

const detailKeys = Object.keys(physicalDetails).map(Number)

export function DetailsStep({ state, dispatch }: Props) {
  function rollAll() {
    dispatch({
      type: 'details',
      patch: {
        birthsign: rollDie(6),
        coatColor: rollDie(6),
        coatPattern: rollDie(6),
        detail: d66(rollDie(6), rollDie(6)),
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
    <div>
      <Button variant="ghost" onClick={rollAll}>
        Roll all details
      </Button>
      <div className="mm-details">
        {select(
          'birthsign',
          'Birthsign',
          birthsigns.map((b, i) => ({ value: i + 1, text: `${b.name} (${b.disposition})` })),
        )}
        {select(
          'coatColor',
          'Coat colour',
          coatColors.map((c, i) => ({ value: i + 1, text: c })),
        )}
        {select(
          'coatPattern',
          'Coat pattern',
          coatPatterns.map((p, i) => ({ value: i + 1, text: p })),
        )}
        {select(
          'detail',
          'Physical detail',
          detailKeys.map((k) => ({ value: k, text: physicalDetails[k] })),
        )}
      </div>
      <Field label="Name">
        <input
          type="text"
          value={state.name}
          maxLength={60}
          onChange={(e) => dispatch({ type: 'name', name: e.target.value })}
        />
      </Field>
    </div>
  )
}

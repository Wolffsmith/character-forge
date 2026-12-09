import type { Dispatch } from 'react'
import { ChoiceGrid, Field } from '@forge/ui'
import { weapons } from '../data/weapons'
import { backgroundFor } from '../rules/background'
import { extraNames, type Action, type State } from '../rules/wizard'

type Props = { state: State; dispatch: Dispatch<Action> }

export function GearStep({ state, dispatch }: Props) {
  const { hp, pips } = state
  const background = hp !== null && pips !== null ? backgroundFor(hp, pips) : null
  const items = ['Torches', 'Rations', ...(background ? [background.itemA, background.itemB] : []), ...extraNames(state)]

  return (
    <div>
      <ul className="mm-items">
        {items.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
      <Field label="Weapon">
        <ChoiceGrid
          options={weapons.map((w) => ({ id: w.id, label: w.name, hint: w.damage }))}
          selected={state.weapon ? [state.weapon] : []}
          max={1}
          onChange={([id]) => dispatch({ type: 'weapon', id })}
        />
      </Field>
    </div>
  )
}

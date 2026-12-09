import { ChoiceGrid, Field } from '@forge/ui'
import { WEAPONS } from '../data/weapons'
import { backgroundFor } from '../rules/background'
import { extraNames } from '../rules/extras'
import type { StepProps } from './props'

const weaponOptions = WEAPONS.map((w) => ({ id: w.id, label: w.name, hint: w.damage }))

export function GearStep({ state, dispatch }: StepProps) {
  const { hp, pips } = state
  const background = hp !== null && pips !== null ? backgroundFor(hp, pips) : null
  const items = ['Torches', 'Rations', ...(background ? [background.itemA, background.itemB] : []), ...extraNames(state)]

  return (
    <>
      <ul className="mausritter-items">
        {items.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
      <Field label="Weapon">
        <ChoiceGrid
          options={weaponOptions}
          selected={state.weapon ? [state.weapon] : []}
          max={1}
          onChange={([id]) => dispatch({ type: 'weapon', id })}
        />
      </Field>
    </>
  )
}

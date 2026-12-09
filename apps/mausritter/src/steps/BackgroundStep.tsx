import type { Dispatch } from 'react'
import { rollDie } from '@forge/contract'
import { Button, ChoiceGrid, Field } from '@forge/ui'
import { backgroundFor } from '../rules/background'
import { extraCount, type Action, type State } from '../rules/wizard'

type Props = { state: State; dispatch: Dispatch<Action> }

export function BackgroundStep({ state, dispatch }: Props) {
  const { hp, pips, extraRoll } = state
  const extras = extraCount(state)
  const background = hp !== null && pips !== null ? backgroundFor(hp, pips) : null
  const second = extraRoll ? backgroundFor(extraRoll.hp, extraRoll.pips) : null

  return (
    <div>
      <Button onClick={() => dispatch({ type: 'vitals', hp: rollDie(6), pips: rollDie(6) })}>
        {background ? 'Roll again' : 'Roll HP and pips'}
      </Button>

      {background && (
        <div className="mm-result">
          <p className="mm-stats">
            HP {hp} · Pips {pips}
          </p>
          <h3 className="mm-title">{background.name}</h3>
          <ul className="mm-items">
            <li>{background.itemA}</li>
            <li>{background.itemB}</li>
          </ul>
        </div>
      )}

      {background && extras > 0 && (
        <div className="mm-result">
          <Button variant="ghost" onClick={() => dispatch({ type: 'extraRoll', hp: rollDie(6), pips: rollDie(6) })}>
            {second ? 'Roll the extra items again' : 'Roll for extra items'}
          </Button>
          {second && extraRoll && (
            <>
              <p className="mm-stats">
                HP {extraRoll.hp} · Pips {extraRoll.pips} · {second.name}
              </p>
              {extras === 2 ? (
                <ul className="mm-items">
                  <li>{second.itemA}</li>
                  <li>{second.itemB}</li>
                </ul>
              ) : (
                <Field label="Take one item">
                  <ChoiceGrid
                    options={[
                      { id: 'A', label: second.itemA, hint: 'Item A' },
                      { id: 'B', label: second.itemB, hint: 'Item B' },
                    ]}
                    selected={state.extraPick ? [state.extraPick] : []}
                    max={1}
                    onChange={([pick]) => dispatch({ type: 'extraPick', pick: pick === 'A' ? 'A' : 'B' })}
                  />
                </Field>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}

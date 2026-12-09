import { ChoiceGrid, Field, NumberStepper, type Choice } from '@forge/ui'
import { ABILITIES } from '../data/abilities'
import { modifier, POINT_BUDGET, pointBuyCost, STANDARD_ARRAY } from '../rules/abilities'
import { finalScores, type StepProps } from '../state'
import { signed } from '../toCharacter'
import type { AbilityId, ScoreMethod, Scores } from '../types'

const methods: (Choice & { id: ScoreMethod })[] = [
  { id: 'array', label: 'Standard array', hint: '15, 14, 13, 12, 10, 8' },
  { id: 'pointbuy', label: 'Point buy', hint: `${POINT_BUDGET} points to spend` },
]

// The highest score this ability can reach with the points still unspent.
function ceiling(scores: Scores, id: AbilityId): number {
  let top = scores[id]
  while (top < 15 && pointBuyCost({ ...scores, [id]: top + 1 }) <= POINT_BUDGET) top++
  return top
}

export function ScoresStep({ state, dispatch }: StepProps) {
  const final = finalScores(state)
  const left = POINT_BUDGET - pointBuyCost(state.scores)

  return (
    <>
      <Field label="How do you want to set your scores?">
        <ChoiceGrid
          options={methods}
          selected={[state.method]}
          max={1}
          onChange={([id]) => dispatch({ type: 'method', method: id as ScoreMethod })}
        />
      </Field>
      {state.method === 'pointbuy' && <p className="dnd-points">Points left: {left}</p>}
      <div className="dnd-scores">
        {ABILITIES.map((a) => {
          const bonus = final[a.id] - state.scores[a.id]
          return (
            <div className="dnd-score" key={a.id}>
              {state.method === 'array' ? (
                <>
                  <label className="dnd-score-name" htmlFor={`score-${a.id}`}>
                    {a.name}
                  </label>
                  <select
                    id={`score-${a.id}`}
                    value={state.scores[a.id]}
                    onChange={(e) => dispatch({ type: 'score', ability: a.id, value: Number(e.target.value) })}
                  >
                    {STANDARD_ARRAY.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </>
              ) : (
                <NumberStepper
                  label={a.name}
                  value={state.scores[a.id]}
                  min={8}
                  max={ceiling(state.scores, a.id)}
                  onChange={(value) => dispatch({ type: 'score', ability: a.id, value })}
                />
              )}
              <span className="dnd-score-final">
                {bonus > 0 && <span className="dnd-score-bonus">+{bonus}</span>}
                {final[a.id]} ({signed(modifier(final[a.id]))})
              </span>
            </div>
          )
        })}
      </div>
    </>
  )
}

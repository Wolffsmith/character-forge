import { ChoiceGrid, Field, type Choice } from '@forge/ui'
import { abilityName } from '../data/abilities'
import { BACKGROUNDS, findBackground } from '../data/backgrounds'
import type { StepProps } from '../state'
import type { AbilityId, IncreaseMode, Scores } from '../types'

const options: Choice[] = BACKGROUNDS.map((b) => ({
  id: b.id,
  label: b.name,
  hint: `${b.skills.join(', ')} · ${b.feat}`,
}))

const modes: (Choice & { id: IncreaseMode })[] = [
  { id: 'split', label: '+2 and +1' },
  { id: 'spread', label: '+1 to all three' },
]

function holder(increases: Partial<Scores>, amount: number): string {
  return (Object.entries(increases).find(([, value]) => value === amount)?.[0] as AbilityId | undefined) ?? ''
}

export function BackgroundStep({ state, dispatch }: StepProps) {
  const background = findBackground(state.backgroundId)

  return (
    <>
      <ChoiceGrid
        options={options}
        selected={state.backgroundId ? [state.backgroundId] : []}
        max={1}
        onChange={([id]) => dispatch({ type: 'background', id })}
      />
      {background && (
        <div className="dnd-increases">
          <Field
            label="Ability score increases"
            hint={`${background.name} raises ${background.abilities.map(abilityName).join(', ')}.`}
          >
            <ChoiceGrid
              options={modes}
              selected={[state.increaseMode]}
              max={1}
              onChange={([id]) => dispatch({ type: 'increaseMode', mode: id as IncreaseMode })}
            />
          </Field>
          {state.increaseMode === 'split' &&
            ([2, 1] as const).map((amount) => (
              <Field key={amount} label={`Raise by ${amount}`}>
                <select
                  value={holder(state.increases, amount)}
                  onChange={(e) => dispatch({ type: 'bump', ability: e.target.value as AbilityId, amount })}
                >
                  <option value="" disabled>
                    Choose an ability
                  </option>
                  {background.abilities.map((id) => (
                    <option key={id} value={id}>
                      {abilityName(id)}
                    </option>
                  ))}
                </select>
              </Field>
            ))}
        </div>
      )}
    </>
  )
}

import { rollDice } from '@forge/contract'
import { Button, ChoiceGrid, Field } from '@forge/ui'
import { KITS, diceLabel, kitById, type KitId } from '../data/kits'
import { kitExpertiseClash } from '../rules/kit'
import type { StepProps } from './props'

const kitOptions = KITS.map((kit) => ({
  id: kit.id,
  label: kit.name,
  hint: `${kit.marks ? diceLabel(kit.marks) + ' marks' : 'No marks'} · Deflect ${kit.deflect}`,
}))

export function KitStep({ state, dispatch }: StepProps) {
  const kit = state.kit ? kitById(state.kit) : null
  const marks = kit ? state.marks[kit.id] : undefined

  function rollMarks() {
    if (!kit?.marks) return
    const total = rollDice(kit.marks.count, kit.marks.sides).reduce((sum, face) => sum + face, 0)
    dispatch({ type: 'marks', marks: total })
  }

  return (
    <>
      <Field label="Starting kit">
        <ChoiceGrid
          options={kitOptions}
          selected={state.kit ? [state.kit] : []}
          max={1}
          onChange={([id]) => dispatch({ type: 'kit', kit: id as KitId })}
        />
      </Field>

      {kit && (
        <>
          {kit.weaponPicks > 0 && (
            <Field label={`Weapons (choose ${kit.weaponPicks})`}>
              <ChoiceGrid
                options={kit.weaponOptions.map((w) => ({ id: w, label: w }))}
                selected={state.weapons}
                max={kit.weaponPicks}
                onChange={(weapons) => dispatch({ type: 'weapons', weapons })}
              />
            </Field>
          )}

          <Field label="You also get">
            <ul className="cosmere-granted">
              {kit.armor && <li>{`${kit.armor} (deflect ${kit.deflect})`}</li>}
              {kit.gear.map((item) => (
                <li key={item}>{item}</li>
              ))}
              {kit.connection && <li>{`Connection: ${kit.connection}`}</li>}
            </ul>
          </Field>

          {kit.marks && (
            <Field label="Starting marks" hint={`Roll ${diceLabel(kit.marks)}. You roll once per kit.`}>
              {marks === undefined ? (
                <Button onClick={rollMarks}>Roll {diceLabel(kit.marks)}</Button>
              ) : (
                <p className="cosmere-rolled">{marks} marks</p>
              )}
            </Field>
          )}

          {kit.expertise && kitExpertiseClash(state) && (
            <Field
              label="Replacement expertise"
              hint={`The kit gives you ${kit.expertise}, which you already know. Name a cultural or utility expertise instead.`}
            >
              <input
                value={state.kitExpertise}
                onChange={(e) => dispatch({ type: 'kitExpertise', value: e.target.value })}
              />
            </Field>
          )}
          {kit.expertise && !kitExpertiseClash(state) && (
            <p className="cosmere-note">The kit also gives you the {kit.expertise} expertise.</p>
          )}
        </>
      )}
    </>
  )
}

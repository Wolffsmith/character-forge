import { ChoiceGrid, Field } from '@forge/ui'
import { CHANGE_FORM, FORMS_TALENTS } from '../data/origins'
import { PATHS, pathById } from '../data/paths'
import type { StepProps } from './props'

const formsOptions = FORMS_TALENTS.map((t) => ({
  id: t.id,
  label: t.name,
  hint: t.forms.join(' and '),
}))

export function TalentStep({ state, dispatch }: StepProps) {
  if (!state.path || !state.ancestry) return <p className="cosmere-note">Choose your origins and path first.</p>

  const path = pathById(state.path)
  const selected = state.talent ? [state.talent] : []
  const pick = ([id]: string[]) => dispatch({ type: 'talent', talent: id })

  const granted = [`${path.keyTalent} (key talent of the ${path.name} path)`]
  if (state.ancestry === 'singer') granted.push(`${CHANGE_FORM} (key talent of the Singer tree)`)

  return (
    <>
      <h3 className="cosmere-subhead">Granted</h3>
      <ul className="cosmere-granted">
        {granted.map((talent) => (
          <li key={talent}>{talent}</li>
        ))}
      </ul>

      {state.ancestry === 'human' ? (
        <Field label="Second key talent" hint="Humans take the key talent of another path.">
          <ChoiceGrid
            options={PATHS.filter((p) => p.id !== state.path).map((p) => ({
              id: p.id,
              label: p.keyTalent,
              hint: `${p.name} path`,
            }))}
            selected={selected}
            max={1}
            onChange={pick}
          />
        </Field>
      ) : (
        <Field label="Starting forms talent" hint={`Goes with ${CHANGE_FORM}. Pick one.`}>
          <ChoiceGrid options={formsOptions} selected={selected} max={1} onChange={pick} />
        </Field>
      )}
    </>
  )
}

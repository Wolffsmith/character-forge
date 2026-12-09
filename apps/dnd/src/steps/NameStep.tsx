import { Field } from '@forge/ui'
import { firstError } from '../rules/validate'
import type { StepProps } from '../state'
import { toCharacter } from '../toCharacter'

const RECAP = ['Class and origin', 'Combat']

export function NameStep({ state, dispatch }: StepProps) {
  const recap = firstError(state) === null ? toCharacter(state).sections.filter((s) => RECAP.includes(s.title)) : []

  return (
    <>
      <Field label="Character name">
        <input
          type="text"
          value={state.name}
          autoComplete="off"
          onChange={(e) => dispatch({ type: 'name', value: e.target.value })}
        />
      </Field>
      {recap.map((section) => (
        <section className="dnd-recap" key={section.title}>
          <h3 className="sheet-section-title">{section.title}</h3>
          <dl className="sheet-rows">
            {section.rows.map((row) => (
              <div className="sheet-row" key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </>
  )
}

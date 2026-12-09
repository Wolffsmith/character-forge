import { Field, SheetSection } from '@forge/ui'
import { firstError } from '../rules/checks'
import { sheetSections } from '../toCharacter'
import type { StepProps } from './props'

const RECAP = ['Class and origin', 'Combat']

export function NameStep({ state, dispatch }: StepProps) {
  const recap = firstError(state) === null ? sheetSections(state).filter((s) => RECAP.includes(s.title)) : []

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
        <SheetSection key={section.title} section={section} />
      ))}
    </>
  )
}

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Field } from './Field'

describe('Field', () => {
  it('links the hint to a native control', () => {
    render(
      <Field label="Name" hint="Shown on the sheet">
        <input />
      </Field>,
    )

    const hintId = screen.getByRole('textbox', { name: 'Name' }).getAttribute('aria-describedby')
    expect(document.getElementById(hintId ?? '')?.textContent).toBe('Shown on the sheet')
  })

  it('labels a button group as a group', () => {
    render(
      <Field label="Pick one" hint="Only one">
        <button type="button">A</button>
      </Field>,
    )

    expect(screen.getByRole('group', { name: 'Pick one' })).toBeDefined()
  })
})

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { NumberStepper } from './NumberStepper'

describe('NumberStepper', () => {
  it('steps up and down within the range', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<NumberStepper label="Strength" value={3} min={0} max={5} onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: 'Increase Strength' }))
    expect(onChange).toHaveBeenLastCalledWith(4)

    await user.click(screen.getByRole('button', { name: 'Decrease Strength' }))
    expect(onChange).toHaveBeenLastCalledWith(2)
  })

  it('ignores the click at the limit but keeps the button focusable', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<NumberStepper label="Strength" value={5} min={0} max={5} onChange={onChange} />)

    const increase = screen.getByRole('button', { name: 'Increase Strength' })
    increase.focus()
    await user.click(increase)

    expect(onChange).not.toHaveBeenCalled()
    expect(increase.getAttribute('aria-disabled')).toBe('true')
    expect(document.activeElement).toBe(increase)
  })
})

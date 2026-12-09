import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Stepper, type Step } from './Stepper'

function twoSteps(firstError: string | null): Step[] {
  return [
    { id: 'class', title: 'Class', error: firstError, content: <p>First body</p> },
    { id: 'name', title: 'Name', error: null, content: <p>Second body</p> },
  ]
}

describe('Stepper', () => {
  it('blocks Next and links the reason to it while a step is invalid', async () => {
    const user = userEvent.setup()
    render(<Stepper steps={twoSteps('Pick a class')} onFinish={vi.fn()} onCancel={vi.fn()} />)

    const next = screen.getByRole('button', { name: 'Next' })
    expect(next.getAttribute('aria-disabled')).toBe('true')
    expect(next.getAttribute('aria-describedby')).toBe(screen.getByText('Pick a class').id)

    await user.click(next)

    expect(screen.getByRole('heading', { name: 'Class' })).toBeDefined()
  })

  it('moves to the next step when there is no error', async () => {
    const user = userEvent.setup()
    render(<Stepper steps={twoSteps(null)} onFinish={vi.fn()} onCancel={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Next' }))

    expect(screen.getByRole('heading', { name: 'Name' })).toBeDefined()
  })

  it('moves focus to the new step heading', async () => {
    const user = userEvent.setup()
    render(<Stepper steps={twoSteps(null)} onFinish={vi.fn()} onCancel={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Next' }))

    expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Name' }))
  })

  it('offers Back only after the first step', async () => {
    const user = userEvent.setup()
    render(<Stepper steps={twoSteps(null)} onFinish={vi.fn()} onCancel={vi.fn()} />)

    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull()

    await user.click(screen.getByRole('button', { name: 'Next' }))
    await user.click(screen.getByRole('button', { name: 'Back' }))

    expect(screen.getByRole('heading', { name: 'Class' })).toBeDefined()
  })

  it('shows the finish label on the last step and calls onFinish once', async () => {
    const user = userEvent.setup()
    const onFinish = vi.fn()
    render(<Stepper steps={twoSteps(null)} onFinish={onFinish} onCancel={vi.fn()} finishLabel="Create character" />)

    await user.click(screen.getByRole('button', { name: 'Next' }))
    const finish = screen.getByRole('button', { name: 'Create character' })
    await user.click(finish)
    await user.click(finish)

    expect(onFinish).toHaveBeenCalledTimes(1)
  })

  it('calls onCancel from the Cancel button', async () => {
    const user = userEvent.setup()
    const onCancel = vi.fn()
    render(<Stepper steps={twoSteps(null)} onFinish={vi.fn()} onCancel={onCancel} />)

    await user.click(screen.getByRole('button', { name: 'Cancel' }))

    expect(onCancel).toHaveBeenCalledTimes(1)
  })
})

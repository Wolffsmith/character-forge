import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ChoiceGrid, type Choice } from './ChoiceGrid'

const options: Choice[] = [
  { id: 'a', label: 'Alpha' },
  { id: 'b', label: 'Beta' },
  { id: 'c', label: 'Gamma' },
]

describe('ChoiceGrid with one pick', () => {
  it('replaces the selection when another option is clicked', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<ChoiceGrid options={options} selected={['a']} max={1} onChange={onChange} />)

    await user.click(screen.getByRole('radio', { name: 'Beta' }))

    expect(onChange).toHaveBeenCalledWith(['b'])
  })

  it('does not unselect the chosen option', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<ChoiceGrid options={options} selected={['a']} max={1} onChange={onChange} />)

    await user.click(screen.getByRole('radio', { name: 'Alpha' }))

    expect(onChange).not.toHaveBeenCalled()
  })

  it('moves the choice with the arrow keys and wraps around', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<ChoiceGrid options={options} selected={['c']} max={1} onChange={onChange} />)

    screen.getByRole('radio', { name: 'Gamma' }).focus()
    await user.keyboard('{ArrowRight}')
    expect(onChange).toHaveBeenLastCalledWith(['a'])

    await user.keyboard('{ArrowLeft}')
    expect(onChange).toHaveBeenLastCalledWith(['c'])
  })

  it('is named by its label', () => {
    render(<ChoiceGrid options={options} selected={[]} max={1} label="Class" onChange={vi.fn()} />)

    expect(screen.getByRole('radiogroup', { name: 'Class' })).toBeDefined()
  })
})

describe('ChoiceGrid with several picks', () => {
  it('adds and removes picks', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<ChoiceGrid options={options} selected={['a']} max={2} onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: 'Beta' }))
    expect(onChange).toHaveBeenLastCalledWith(['a', 'b'])

    await user.click(screen.getByRole('button', { name: 'Alpha' }))
    expect(onChange).toHaveBeenLastCalledWith([])
  })

  it('ignores a click that would go over max', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<ChoiceGrid options={options} selected={['a', 'b']} max={2} onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: 'Gamma' }))

    expect(onChange).not.toHaveBeenCalled()
  })
})

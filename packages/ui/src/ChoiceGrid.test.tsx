import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ChoiceGrid, type Choice } from './ChoiceGrid'

const options: Choice[] = [
  { id: 'a', label: 'Alpha' },
  { id: 'b', label: 'Beta' },
  { id: 'c', label: 'Gamma' },
]

describe('ChoiceGrid', () => {
  it('replaces the selection when max is 1', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<ChoiceGrid options={options} selected={['a']} max={1} onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: 'Beta' }))

    expect(onChange).toHaveBeenCalledWith(['b'])
  })

  it('adds and removes picks when max is above 1', async () => {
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

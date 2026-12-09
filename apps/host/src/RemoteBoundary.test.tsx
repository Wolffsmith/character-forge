import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { BuilderProps } from '@forge/contract'
import { RemoteBoundary } from './RemoteBoundary'

const builderProps: BuilderProps = { onComplete: () => {}, onCancel: () => {} }

function Hello() {
  return <p>Builder is ready</p>
}

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('RemoteBoundary', () => {
  it('offers a retry when the remote fails to load', async () => {
    const load = vi.fn().mockRejectedValue(new Error('network down'))
    render(<RemoteBoundary load={load} builderProps={builderProps} label="Cosmere" />)

    expect(await screen.findByText('Could not load the Cosmere builder')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Retry' })).toBeTruthy()
  })

  it('calls load again when Retry is clicked', async () => {
    const load = vi
      .fn()
      .mockRejectedValueOnce(new Error('network down'))
      .mockResolvedValue({ default: Hello })
    render(<RemoteBoundary load={load} builderProps={builderProps} label="Cosmere" />)

    await userEvent.click(await screen.findByRole('button', { name: 'Retry' }))

    expect(await screen.findByText('Builder is ready')).toBeTruthy()
    expect(load).toHaveBeenCalledTimes(2)
  })

  it('renders the component once the remote resolves', async () => {
    const load = vi.fn().mockResolvedValue({ default: Hello })
    render(<RemoteBoundary load={load} builderProps={builderProps} label="Mausritter" />)

    expect(await screen.findByText('Builder is ready')).toBeTruthy()
  })
})

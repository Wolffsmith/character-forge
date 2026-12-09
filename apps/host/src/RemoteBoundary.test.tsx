import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { BuilderProps } from '@forge/contract'
import { RemoteBoundary } from './RemoteBoundary'

const builderProps: BuilderProps = { onComplete: () => {}, onCancel: () => {} }

function Hello() {
  return <p>Builder is ready</p>
}

function Broken(): never {
  throw new Error('bad render')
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

    await screen.findByText('Could not load the Cosmere builder')
    screen.getByRole('button', { name: 'Retry' })
  })

  it('does not call a render error a load failure and offers a way back', async () => {
    const onCancel = vi.fn()
    const load = vi.fn().mockResolvedValue({ default: Broken })
    render(<RemoteBoundary load={load} builderProps={{ ...builderProps, onCancel }} label="Cosmere" />)

    await screen.findByText('The Cosmere builder stopped working')
    expect(screen.queryByRole('button', { name: 'Retry' })).toBeNull()

    await userEvent.click(screen.getByRole('button', { name: 'Back to start' }))

    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('calls load again when Retry is clicked', async () => {
    const load = vi
      .fn()
      .mockRejectedValueOnce(new Error('network down'))
      .mockResolvedValue({ default: Hello })
    render(<RemoteBoundary load={load} builderProps={builderProps} label="Cosmere" />)

    await userEvent.click(await screen.findByRole('button', { name: 'Retry' }))

    await screen.findByText('Builder is ready')
    expect(load).toHaveBeenCalledTimes(2)
  })

  it('renders the component once the remote resolves', async () => {
    const load = vi.fn().mockResolvedValue({ default: Hello })
    render(<RemoteBoundary load={load} builderProps={builderProps} label="Mausritter" />)

    await screen.findByText('Builder is ready')
  })
})

import { Component, lazy, Suspense, useMemo, useState } from 'react'
import type { ComponentType, ReactNode } from 'react'
import type { BuilderProps } from '@forge/contract'
import { Button } from '@forge/ui'

type Loader = () => Promise<{ default: ComponentType<BuilderProps> }>

type RemoteBoundaryProps = {
  load: Loader
  builderProps: BuilderProps
  label: string
}

type CatcherProps = {
  label: string
  onRetry: () => void
  onBack: () => void
  children: ReactNode
}

type Failure = 'load' | 'render' | null

// Wraps what the loader rejects with, so the boundary can tell it from an error thrown while rendering.
class LoadFailure extends Error {}

class Catcher extends Component<CatcherProps, { failure: Failure }> {
  state: { failure: Failure } = { failure: null }

  static getDerivedStateFromError(error: unknown): { failure: Failure } {
    return { failure: error instanceof LoadFailure ? 'load' : 'render' }
  }

  render() {
    const { failure } = this.state
    const { label, onRetry, onBack } = this.props
    if (failure === null) return this.props.children
    if (failure === 'load') {
      return (
        <div className="remote-error" role="alert">
          <p>{`Could not load the ${label} builder`}</p>
          <Button onClick={onRetry}>Retry</Button>
        </div>
      )
    }
    return (
      <div className="remote-error" role="alert">
        <p>{`The ${label} builder stopped working`}</p>
        <Button onClick={onBack}>Back to start</Button>
      </div>
    )
  }
}

export function RemoteBoundary({ load, builderProps, label }: RemoteBoundaryProps) {
  const [attempt, setAttempt] = useState(0)
  // A lazy component remembers a rejected promise, so each attempt gets a fresh one.
  const Remote = useMemo(
    () =>
      lazy(() =>
        load().catch((error: unknown) => {
          throw new LoadFailure(error instanceof Error ? error.message : 'load failed')
        }),
      ),
    [load, attempt],
  )

  return (
    <Catcher key={attempt} label={label} onRetry={() => setAttempt((n) => n + 1)} onBack={builderProps.onCancel}>
      <Suspense fallback={<p className="remote-loading" role="status">{`Loading the ${label} builder...`}</p>}>
        <Remote {...builderProps} />
      </Suspense>
    </Catcher>
  )
}

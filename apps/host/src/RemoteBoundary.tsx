import { Component, lazy, Suspense, useMemo } from 'react'
import type { ComponentType, ReactNode } from 'react'
import type { BuilderProps } from '@forge/contract'
import { Button } from 'ui/kit'

type Loader = () => Promise<{ default: ComponentType<BuilderProps> }>

type RemoteBoundaryProps = {
  load: Loader
  builderProps: BuilderProps
  label: string
}

type CatcherProps = {
  label: string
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
    const { label, onBack } = this.props
    if (failure === null) return this.props.children
    if (failure === 'load') {
      return (
        <div className="remote-error" role="alert">
          <p>{`Could not load the ${label} builder`}</p>
          <Button onClick={() => window.location.reload()}>Reload the page</Button>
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
  // The federation runtime remembers a remote that failed, so a second import in the same page
  // hands back an empty module. The way out of a load failure is a reload, not another import.
  const Remote = useMemo(
    () =>
      lazy(() =>
        load().then(
          (loaded) => {
            if (typeof loaded?.default !== 'function') throw new LoadFailure('empty module')
            return loaded
          },
          (error: unknown) => {
            throw new LoadFailure(error instanceof Error ? error.message : 'load failed')
          },
        ),
      ),
    [load],
  )

  return (
    <Catcher label={label} onBack={builderProps.onCancel}>
      <Suspense fallback={<p className="remote-loading" role="status">{`Loading the ${label} builder...`}</p>}>
        <Remote {...builderProps} />
      </Suspense>
    </Catcher>
  )
}

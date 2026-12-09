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

type CatcherProps = { label: string; onRetry: () => void; children: ReactNode }

class Catcher extends Component<CatcherProps, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="remote-error" role="alert">
        <p>{`Could not load the ${this.props.label} builder`}</p>
        <Button onClick={this.props.onRetry}>Retry</Button>
      </div>
    )
  }
}

export function RemoteBoundary({ load, builderProps, label }: RemoteBoundaryProps) {
  const [attempt, setAttempt] = useState(0)
  // A lazy component remembers a rejected promise, so each attempt gets a fresh one.
  const Remote = useMemo(() => lazy(load), [load, attempt])

  return (
    <Catcher key={attempt} label={label} onRetry={() => setAttempt((n) => n + 1)}>
      <Suspense fallback={<p className="remote-loading" role="status">{`Loading the ${label} builder...`}</p>}>
        <Remote {...builderProps} />
      </Suspense>
    </Catcher>
  )
}

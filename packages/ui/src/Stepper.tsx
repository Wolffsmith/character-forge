import { useState, type ReactNode } from 'react'
import { Button } from './Button'

export type Step = {
  id: string
  title: string
  error: string | null
  content: ReactNode
}

type StepperProps = {
  steps: Step[]
  onFinish: () => void
  onCancel: () => void
  finishLabel?: string
}

export function Stepper({ steps, onFinish, onCancel, finishLabel = 'Finish' }: StepperProps) {
  const [index, setIndex] = useState(0)

  if (steps.length === 0) return null

  const current = Math.min(index, steps.length - 1)
  const step = steps[current]
  const isFirst = current === 0
  const isLast = current === steps.length - 1
  const progress = ((current + 1) / steps.length) * 100

  return (
    <section className="stepper">
      <header className="stepper-header">
        <p className="stepper-count">
          Step {current + 1} of {steps.length}
        </p>
        <div className="stepper-bar" aria-hidden="true">
          <div className="stepper-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <h2 className="stepper-title">{step.title}</h2>
      </header>
      <div className="stepper-body" key={step.id}>
        {step.content}
      </div>
      {step.error !== null && (
        <p className="stepper-error" role="status">
          {step.error}
        </p>
      )}
      <footer className="stepper-actions">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <span className="stepper-spacer" />
        {!isFirst && (
          <Button variant="ghost" onClick={() => setIndex(current - 1)}>
            Back
          </Button>
        )}
        <Button disabled={step.error !== null} onClick={() => (isLast ? onFinish() : setIndex(current + 1))}>
          {isLast ? finishLabel : 'Next'}
        </Button>
      </footer>
    </section>
  )
}

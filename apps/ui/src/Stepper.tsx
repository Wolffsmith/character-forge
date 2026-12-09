import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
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
  const [finished, setFinished] = useState(false)
  const errorId = useId()
  const heading = useRef<HTMLHeadingElement>(null)
  const shown = useRef(index)

  useEffect(() => {
    if (shown.current === index) return
    shown.current = index
    heading.current?.focus()
  }, [index])

  const step = steps[index]
  const isFirst = index === 0
  const isLast = index === steps.length - 1
  const blocked = step.error !== null
  const progress = ((index + 1) / steps.length) * 100

  function goTo(next: number) {
    setFinished(false)
    setIndex(next)
  }

  function advance() {
    if (blocked) return
    if (isLast) {
      setFinished(true)
      onFinish()
    } else {
      goTo(index + 1)
    }
  }

  return (
    <section className="stepper">
      <header className="stepper-header">
        <p className="stepper-count">
          Step {index + 1} of {steps.length}
        </p>
        <div className="stepper-bar" aria-hidden="true">
          <div className="stepper-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <h2 className="stepper-title" ref={heading} tabIndex={-1}>
          {step.title}
        </h2>
      </header>
      <div className="stepper-body" key={step.id}>
        {step.content}
      </div>
      {blocked && (
        <p className="stepper-error" id={errorId}>
          {step.error}
        </p>
      )}
      <footer className="stepper-actions">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <span className="stepper-spacer" />
        {!isFirst && (
          <Button variant="ghost" onClick={() => goTo(index - 1)}>
            Back
          </Button>
        )}
        <Button
          aria-disabled={blocked || undefined}
          aria-describedby={blocked ? errorId : undefined}
          disabled={isLast && finished}
          onClick={advance}
        >
          {isLast ? finishLabel : 'Next'}
        </Button>
      </footer>
    </section>
  )
}

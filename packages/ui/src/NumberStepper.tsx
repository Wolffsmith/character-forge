type NumberStepperProps = {
  label: string
  value: number
  min: number
  max: number
  onChange: (n: number) => void
}

// The buttons use aria-disabled so a keyboard user who reaches a limit keeps focus.
export function NumberStepper({ label, value, min, max, onChange }: NumberStepperProps) {
  const atMin = value <= min
  const atMax = value >= max

  return (
    <div className="number-stepper" role="group" aria-label={label}>
      <span className="number-stepper-label">{label}</span>
      <button
        type="button"
        className="number-stepper-button"
        aria-label={`Decrease ${label}`}
        aria-disabled={atMin}
        onClick={() => !atMin && onChange(value - 1)}
      >
        {'−'}
      </button>
      <output className="number-stepper-value" aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        className="number-stepper-button"
        aria-label={`Increase ${label}`}
        aria-disabled={atMax}
        onClick={() => !atMax && onChange(value + 1)}
      >
        +
      </button>
    </div>
  )
}

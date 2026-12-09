type NumberStepperProps = {
  label: string
  value: number
  min: number
  max: number
  onChange: (n: number) => void
}

export function NumberStepper({ label, value, min, max, onChange }: NumberStepperProps) {
  return (
    <div className="number-stepper" role="group" aria-label={label}>
      <span className="number-stepper-label">{label}</span>
      <button
        type="button"
        className="number-stepper-button"
        aria-label={`Decrease ${label}`}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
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
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  )
}

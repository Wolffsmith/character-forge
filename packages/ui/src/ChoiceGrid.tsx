export type Choice = { id: string; label: string; hint?: string }

type ChoiceGridProps = {
  options: Choice[]
  selected: string[]
  max: number
  onChange: (ids: string[]) => void
}

export function ChoiceGrid({ options, selected, max, onChange }: ChoiceGridProps) {
  const full = max > 1 && selected.length >= max

  function toggle(id: string) {
    if (max === 1) {
      if (selected.length !== 1 || selected[0] !== id) onChange([id])
      return
    }
    if (selected.includes(id)) {
      onChange(selected.filter((item) => item !== id))
    } else if (selected.length < max) {
      onChange([...selected, id])
    }
  }

  return (
    <div className="choice-grid">
      {options.map((option) => {
        const isSelected = selected.includes(option.id)
        return (
          <button
            key={option.id}
            type="button"
            className="choice"
            aria-pressed={isSelected}
            disabled={full && !isSelected}
            onClick={() => toggle(option.id)}
          >
            <span className="choice-label">{option.label}</span>
            {option.hint && <span className="choice-hint">{option.hint}</span>}
          </button>
        )
      })}
    </div>
  )
}

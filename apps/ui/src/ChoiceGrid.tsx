import { useRef, type KeyboardEvent } from 'react'

const ARROW_STEPS: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }

export type Choice = { id: string; label: string; hint?: string }

type ChoiceGridProps = {
  options: Choice[]
  selected: string[]
  max: number
  label?: string
  onChange: (ids: string[]) => void
}

export function ChoiceGrid({ options, selected, max, label, onChange }: ChoiceGridProps) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const single = max === 1
  const full = max > 1 && selected.length >= max

  function toggle(id: string) {
    if (selected.includes(id)) {
      if (!single) onChange(selected.filter((item) => item !== id))
    } else if (single) {
      onChange([id])
    } else if (selected.length < max) {
      onChange([...selected, id])
    }
  }

  function onKeyDown(event: KeyboardEvent, index: number) {
    const step = ARROW_STEPS[event.key]
    if (!step) return
    event.preventDefault()
    const next = (index + step + options.length) % options.length
    buttons.current[next]?.focus()
    onChange([options[next].id])
  }

  // Only one radio sits in the tab order: the chosen one, or the first when nothing is chosen.
  const tabStop = Math.max(0, options.findIndex((option) => selected.includes(option.id)))

  return (
    <div className="choice-grid" role={single ? 'radiogroup' : 'group'} aria-label={label}>
      {options.map((option, index) => {
        const isSelected = selected.includes(option.id)
        const state = single ? { role: 'radio', 'aria-checked': isSelected } : { 'aria-pressed': isSelected }
        return (
          <button
            key={option.id}
            ref={(node) => {
              buttons.current[index] = node
            }}
            type="button"
            className="choice"
            {...state}
            tabIndex={single && index !== tabStop ? -1 : undefined}
            disabled={full && !isSelected}
            onClick={() => toggle(option.id)}
            onKeyDown={single ? (event) => onKeyDown(event, index) : undefined}
          >
            <span className="choice-label">{option.label}</span>
            {option.hint && <span className="choice-hint">{option.hint}</span>}
          </button>
        )
      })}
    </div>
  )
}

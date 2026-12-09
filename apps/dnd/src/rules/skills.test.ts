import { describe, expect, it } from 'vitest'
import { skillChoiceError } from './skills'

describe('skillChoiceError', () => {
  const criminal = ['Sleight of Hand', 'Stealth']

  it('accepts four Rogue skills that are not from the background', () => {
    expect(skillChoiceError(['Acrobatics', 'Deception', 'Insight', 'Perception'], 'rogue', criminal, 0)).toBeNull()
  })

  it('rejects three picks for a Rogue', () => {
    expect(skillChoiceError(['Acrobatics', 'Deception', 'Insight'], 'rogue', criminal, 0)).not.toBeNull()
  })

  it('rejects too many picks', () => {
    expect(skillChoiceError(['Arcana', 'History', 'Insight'], 'wizard', [], 0)).not.toBeNull()
  })

  it('rejects a pick the background already gives', () => {
    expect(skillChoiceError(['Acrobatics', 'Stealth', 'Insight', 'Perception'], 'rogue', criminal, 0)).not.toBeNull()
  })

  it('rejects a pick outside the class list', () => {
    expect(skillChoiceError(['Arcana', 'Insight'], 'fighter', [], 0)).not.toBeNull()
  })

  it('rejects the same skill twice', () => {
    expect(skillChoiceError(['Insight', 'Insight'], 'fighter', [], 0)).not.toBeNull()
  })

  it('allows one pick off the class list when there is an extra skill', () => {
    expect(skillChoiceError(['Insight', 'Survival', 'Arcana'], 'fighter', [], 1)).toBeNull()
  })

  it('still rejects a second pick off the list', () => {
    expect(skillChoiceError(['Insight', 'Arcana', 'Medicine'], 'fighter', [], 1)).not.toBeNull()
  })

  it('limits the extra skill to the species list', () => {
    const keenSenses = ['Insight', 'Perception', 'Survival']
    expect(skillChoiceError(['Athletics', 'History', 'Perception'], 'fighter', [], 1, keenSenses)).toBeNull()
    expect(skillChoiceError(['Athletics', 'History', 'Arcana'], 'fighter', [], 1, keenSenses)).not.toBeNull()
  })

  it('does not let the species list add a class pick', () => {
    const keenSenses = ['Insight', 'Perception', 'Survival']
    expect(skillChoiceError(['Athletics', 'History', 'Acrobatics'], 'fighter', [], 1, keenSenses)).not.toBeNull()
  })

  it('asks for a class first', () => {
    expect(skillChoiceError([], '', [], 0)).not.toBeNull()
  })
})

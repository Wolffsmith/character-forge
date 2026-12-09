import { describe, expect, it } from 'vitest'
import type { Attrs } from './rules/attrs'
import { attrsOf, extraNames } from './rules/extras'
import { initialState, reducer, type Action, type State } from './state'

const low: Attrs = { str: 7, dex: 6, wil: 5 }
const middling: Attrs = { str: 9, dex: 9, wil: 2 }
const high: Attrs = { str: 11, dex: 7, wil: 12 }

function run(...actions: Action[]): State {
  return actions.reduce(reducer, initialState)
}

describe('extra items', () => {
  it('gives both items of the second roll when the highest is 7 or less', () => {
    const state = run({ type: 'attrs', attrs: low }, { type: 'extraRoll', hp: 3, pips: 6 })
    expect(extraNames(state)).toEqual(['Hireling: Pack rat', '20p IOU from a noblemouse'])
  })

  it('gives the chosen item when the highest is 8 or 9', () => {
    const state = run(
      { type: 'attrs', attrs: middling },
      { type: 'extraRoll', hp: 3, pips: 6 },
      { type: 'extraPick', pick: 'B' },
    )
    expect(extraNames(state)).toEqual(['20p IOU from a noblemouse'])
  })

  it('gives nothing until the choice is made', () => {
    const state = run({ type: 'attrs', attrs: middling }, { type: 'extraRoll', hp: 3, pips: 6 })
    expect(extraNames(state)).toEqual([])
  })
})

describe('changing attributes after the background', () => {
  it('drops the extra items when a reroll lifts the highest above 9', () => {
    const before = run({ type: 'attrs', attrs: low }, { type: 'extraRoll', hp: 2, pips: 5 })
    expect(extraNames(before)).toHaveLength(2)

    const after = reducer(before, { type: 'attrs', attrs: high })
    expect(extraNames(after)).toEqual([])
    expect(after.extraRoll).toBeNull()
    expect(after.extraPick).toBeNull()
  })

  it('drops the choice when both items are now taken', () => {
    const before = run(
      { type: 'attrs', attrs: middling },
      { type: 'extraRoll', hp: 2, pips: 5 },
      { type: 'extraPick', pick: 'A' },
    )
    const after = reducer(before, { type: 'attrs', attrs: low })
    expect(after.extraPick).toBeNull()
    expect(extraNames(after)).toEqual(['Hammer (Medium, d6/d8)', 'Metal file'])
  })

  it('keeps the roll and choice when the count stays at 1', () => {
    const before = run(
      { type: 'attrs', attrs: middling },
      { type: 'extraRoll', hp: 2, pips: 5 },
      { type: 'extraPick', pick: 'B' },
    )
    const after = reducer(before, { type: 'attrs', attrs: { str: 8, dex: 4, wil: 4 } })
    expect(after.extraRoll).toEqual({ hp: 2, pips: 5 })
    expect(after.extraPick).toBe('B')
  })

  it('does not touch the first background or the weapon', () => {
    const before = run(
      { type: 'vitals', hp: 3, pips: 6 },
      { type: 'weapon', id: 'light' },
      { type: 'attrs', attrs: low },
    )
    const after = reducer(before, { type: 'attrs', attrs: high })
    expect([after.hp, after.pips, after.weapon]).toEqual([3, 6, 'light'])
  })
})

describe('swap', () => {
  it('applies to the rolled attributes', () => {
    const state = run({ type: 'attrs', attrs: high }, { type: 'swap', swap: ['str', 'dex'] })
    expect(attrsOf(state)).toEqual({ str: 7, dex: 11, wil: 12 })
  })

  it('is cleared by a new roll', () => {
    const state = run(
      { type: 'attrs', attrs: high },
      { type: 'swap', swap: ['str', 'dex'] },
      { type: 'attrs', attrs: low },
    )
    expect(state.swap).toBeNull()
    expect(attrsOf(state)).toEqual(low)
  })
})

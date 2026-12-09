import { describe, expect, it } from 'vitest'
import { initialState, reducer, type Action, type State } from '../state'
import { attrsError, backgroundError, detailsError, gearError } from './checks'

function run(...actions: Action[]): State {
  return actions.reduce(reducer, initialState)
}

describe('attrsError', () => {
  it('wants a roll', () => {
    expect(attrsError(initialState)).not.toBeNull()
    expect(attrsError(run({ type: 'attrs', attrs: { str: 5, dex: 5, wil: 5 } }))).toBeNull()
  })
})

describe('backgroundError', () => {
  const strong = { str: 11, dex: 7, wil: 12 }

  it('wants HP and pips first', () => {
    expect(backgroundError(run({ type: 'attrs', attrs: strong }))).not.toBeNull()
  })

  it('is satisfied by one roll when there are no extra items', () => {
    expect(backgroundError(run({ type: 'attrs', attrs: strong }, { type: 'vitals', hp: 2, pips: 2 }))).toBeNull()
  })

  it('wants the second roll when extra items are due', () => {
    const state = run({ type: 'attrs', attrs: { str: 6, dex: 5, wil: 4 } }, { type: 'vitals', hp: 2, pips: 2 })
    expect(backgroundError(state)).not.toBeNull()
  })

  it('wants a choice at 8 or 9 and nothing more at 7 or less', () => {
    const mid = run(
      { type: 'attrs', attrs: { str: 9, dex: 5, wil: 4 } },
      { type: 'vitals', hp: 2, pips: 2 },
      { type: 'extraRoll', hp: 4, pips: 4 },
    )
    expect(backgroundError(mid)).not.toBeNull()
    expect(backgroundError(reducer(mid, { type: 'extraPick', pick: 'A' }))).toBeNull()

    const low = run(
      { type: 'attrs', attrs: { str: 7, dex: 5, wil: 4 } },
      { type: 'vitals', hp: 2, pips: 2 },
      { type: 'extraRoll', hp: 4, pips: 4 },
    )
    expect(backgroundError(low)).toBeNull()
  })
})

describe('gearError', () => {
  it('wants a weapon', () => {
    expect(gearError(initialState)).not.toBeNull()
    expect(gearError(reducer(initialState, { type: 'weapon', id: 'heavy' }))).toBeNull()
  })
})

describe('detailsError', () => {
  const picked = run({ type: 'details', patch: { birthsign: 1, coatColour: 2, coatPattern: 3, detail: 44 } })

  it('wants every detail', () => {
    expect(detailsError(run({ type: 'name', name: 'Pip' }))).not.toBeNull()
  })

  it('then wants a name', () => {
    expect(detailsError(picked)).toBe('Give your character a name')
    expect(detailsError(reducer(picked, { type: 'name', name: '  ' }))).not.toBeNull()
  })

  it('passes with a name', () => {
    expect(detailsError(reducer(picked, { type: 'name', name: 'Pip' }))).toBeNull()
  })
})

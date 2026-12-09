import { describe, expect, it } from 'vitest'
import { initialState, reduce, finalScores, type Action } from './state'
import type { State } from './types'

function run(...actions: Action[]): State {
  return actions.reduce(reduce, initialState())
}

describe('changing class', () => {
  it('clears skill picks that are not on the new class list', () => {
    const state = run(
      { type: 'class', id: 'rogue' },
      { type: 'skills', picks: ['Acrobatics', 'Deception', 'Stealth', 'Persuasion'] },
      { type: 'class', id: 'fighter' },
    )
    expect(state.skills).toEqual(['Acrobatics', 'Persuasion'])
  })

  it('keeps no more picks than the new class allows', () => {
    const state = run(
      { type: 'class', id: 'rogue' },
      { type: 'skills', picks: ['Acrobatics', 'Athletics', 'Insight', 'Perception'] },
      { type: 'class', id: 'fighter' },
    )
    expect(state.skills).toEqual(['Acrobatics', 'Athletics'])
  })

  it('keeps picks that are still legal', () => {
    const state = run(
      { type: 'class', id: 'fighter' },
      { type: 'skills', picks: ['History', 'Insight'] },
      { type: 'class', id: 'wizard' },
    )
    expect(state.skills).toEqual(['History', 'Insight'])
  })
})

describe('changing background', () => {
  it('clears increases on abilities the new background does not list', () => {
    const state = run(
      { type: 'background', id: 'soldier' },
      { type: 'bump', ability: 'str', amount: 2 },
      { type: 'bump', ability: 'dex', amount: 1 },
      { type: 'background', id: 'sage' },
    )
    expect(state.increases).toEqual({})
  })

  it('keeps increases on abilities both backgrounds list', () => {
    const state = run(
      { type: 'background', id: 'soldier' },
      { type: 'bump', ability: 'con', amount: 2 },
      { type: 'bump', ability: 'str', amount: 1 },
      { type: 'background', id: 'sage' },
    )
    expect(state.increases).toEqual({ con: 2 })
  })

  it('moves a +1 spread to the new background', () => {
    const state = run(
      { type: 'background', id: 'soldier' },
      { type: 'increaseMode', mode: 'spread' },
      { type: 'background', id: 'sage' },
    )
    expect(state.increases).toEqual({ con: 1, int: 1, wis: 1 })
  })

  it('frees a class pick the new background now grants', () => {
    const state = run(
      { type: 'background', id: 'sage' },
      { type: 'class', id: 'rogue' },
      { type: 'skills', picks: ['Insight', 'Perception', 'Stealth', 'Acrobatics'] },
      { type: 'background', id: 'acolyte' },
    )
    expect(state.skills).toEqual(['Perception', 'Stealth', 'Acrobatics'])
  })
})

describe('changing species', () => {
  it('removes the Human extra skill when leaving Human', () => {
    const state = run(
      { type: 'species', id: 'human' },
      { type: 'extraSkill', skill: 'Arcana' },
      { type: 'species', id: 'orc' },
    )
    expect(state.extraSkill).toBeNull()
  })

  it('keeps an Elf extra skill that is still on the list when switching to Human', () => {
    const state = run(
      { type: 'species', id: 'elf' },
      { type: 'extraSkill', skill: 'Perception' },
      { type: 'species', id: 'human' },
    )
    expect(state.extraSkill).toBe('Perception')
  })

  it('drops an extra skill the new background grants', () => {
    const state = run(
      { type: 'species', id: 'elf' },
      { type: 'extraSkill', skill: 'Insight' },
      { type: 'background', id: 'acolyte' },
    )
    expect(state.extraSkill).toBeNull()
  })

  it('forgets the lineage and size of the old species', () => {
    const state = run(
      { type: 'species', id: 'elf' },
      { type: 'lineage', value: 'Drow' },
      { type: 'species', id: 'tiefling' },
      { type: 'size', value: 'Small' },
      { type: 'species', id: 'dwarf' },
    )
    expect(state.lineage).toBeNull()
    expect(state.size).toBe('Medium')
  })

  it('picks the only size on its own', () => {
    expect(run({ type: 'species', id: 'gnome' }).size).toBe('Small')
    expect(run({ type: 'species', id: 'human' }).size).toBeNull()
  })
})

describe('ability scores', () => {
  it('swaps scores when the array is reassigned', () => {
    const state = run({ type: 'score', ability: 'dex', value: 15 })
    expect(state.scores.dex).toBe(15)
    expect(state.scores.str).toBe(14)
  })

  it('resets scores when the method changes', () => {
    const state = run({ type: 'method', method: 'pointbuy' })
    expect(Object.values(state.scores)).toEqual([8, 8, 8, 8, 8, 8])
  })

  it('moving a +2 to another ability frees the old one', () => {
    const state = run(
      { type: 'background', id: 'soldier' },
      { type: 'bump', ability: 'str', amount: 2 },
      { type: 'bump', ability: 'dex', amount: 1 },
      { type: 'bump', ability: 'dex', amount: 2 },
    )
    expect(state.increases).toEqual({ dex: 2 })
  })

  it('adds the increases to the base scores', () => {
    const state = run(
      { type: 'background', id: 'soldier' },
      { type: 'bump', ability: 'str', amount: 2 },
      { type: 'bump', ability: 'con', amount: 1 },
    )
    expect(finalScores(state)).toEqual({ str: 17, dex: 14, con: 14, int: 12, wis: 10, cha: 8 })
  })
})

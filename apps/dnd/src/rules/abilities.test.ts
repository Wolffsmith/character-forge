import { describe, expect, it } from 'vitest'
import type { Scores } from '../types'
import {
  STANDARD_ARRAY,
  applyIncreases,
  arrayError,
  increaseError,
  modifier,
  pointBuyCost,
  pointBuyError,
} from './abilities'

function scores(str: number, dex: number, con: number, int: number, wis: number, cha: number): Scores {
  return { str, dex, con, int, wis, cha }
}

describe('modifier', () => {
  it('follows the score table', () => {
    expect(modifier(8)).toBe(-1)
    expect(modifier(10)).toBe(0)
    expect(modifier(15)).toBe(2)
    expect(modifier(17)).toBe(3)
  })

  it('rounds odd scores down', () => {
    expect(modifier(9)).toBe(-1)
    expect(modifier(11)).toBe(0)
    expect(modifier(20)).toBe(5)
  })
})

describe('arrayError', () => {
  it('accepts the array in any order', () => {
    expect(STANDARD_ARRAY).toEqual([15, 14, 13, 12, 10, 8])
    expect(arrayError(scores(8, 10, 12, 13, 14, 15))).toBeNull()
  })

  it('rejects a score used twice', () => {
    expect(arrayError(scores(15, 15, 13, 12, 10, 8))).not.toBeNull()
  })
})

describe('point buy', () => {
  it('costs nothing for all 8s', () => {
    expect(pointBuyCost(scores(8, 8, 8, 8, 8, 8))).toBe(0)
  })

  it('spends 27 on three 15s', () => {
    expect(pointBuyCost(scores(15, 15, 15, 8, 8, 8))).toBe(27)
  })

  it('accepts exactly 27', () => {
    expect(pointBuyError(scores(15, 15, 15, 8, 8, 8))).toBeNull()
  })

  it('rejects a 16', () => {
    expect(pointBuyError(scores(16, 8, 8, 8, 8, 8))).not.toBeNull()
  })

  it('rejects a cost of 26', () => {
    const s = scores(15, 15, 14, 9, 8, 8)
    expect(pointBuyCost(s)).toBe(26)
    expect(pointBuyError(s)).not.toBeNull()
  })

  it('rejects a cost over 27', () => {
    expect(pointBuyError(scores(15, 15, 15, 9, 8, 8))).not.toBeNull()
  })
})

describe('increaseError', () => {
  const soldier = ['str', 'dex', 'con'] as const

  it('accepts +2 and +1', () => {
    expect(increaseError({ str: 2, dex: 1 }, [...soldier])).toBeNull()
  })

  it('accepts +1 on all three', () => {
    expect(increaseError({ str: 1, dex: 1, con: 1 }, [...soldier])).toBeNull()
  })

  it('rejects two +2s', () => {
    expect(increaseError({ str: 2, dex: 2 }, [...soldier])).not.toBeNull()
  })

  it('rejects an ability the background does not list', () => {
    expect(increaseError({ str: 2, int: 1 }, [...soldier])).not.toBeNull()
  })

  it('rejects an empty or partial spread', () => {
    expect(increaseError({}, [...soldier])).not.toBeNull()
    expect(increaseError({ str: 1, dex: 1 }, [...soldier])).not.toBeNull()
  })
})

describe('applyIncreases', () => {
  it('adds the bonuses', () => {
    const result = applyIncreases(scores(15, 14, 13, 12, 10, 8), { str: 2, dex: 1 })
    expect(result).toEqual(scores(17, 15, 13, 12, 10, 8))
  })

  it('stops at 20', () => {
    const result = applyIncreases(scores(19, 20, 8, 8, 8, 8), { str: 2, dex: 1 })
    expect(result.str).toBe(20)
    expect(result.dex).toBe(20)
  })
})

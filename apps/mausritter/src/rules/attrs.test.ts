import { fixedRng } from '@forge/contract'
import { describe, expect, it } from 'vitest'
import { extraItems, keepTwoHighest, rollAttrs, swapAttrs } from './attrs'

describe('keepTwoHighest', () => {
  it('adds the two highest dice', () => {
    expect(keepTwoHighest([1, 5, 6])).toBe(11)
  })

  it('handles ties', () => {
    expect(keepTwoHighest([2, 2, 2])).toBe(4)
  })

  it('leaves the input as it was', () => {
    const dice = [6, 1, 5]
    keepTwoHighest(dice)
    expect(dice).toEqual([6, 1, 5])
  })
})

describe('rollAttrs', () => {
  const rolled = rollAttrs(fixedRng([1, 5, 6, 3, 3, 4, 6, 6, 1], 6))

  it('rolls 3d6 for each attribute in order', () => {
    expect(rolled).toEqual({ str: 11, dex: 7, wil: 12 })
  })

  it('can swap two of them', () => {
    expect(swapAttrs(rolled, 'str', 'dex')).toEqual({ str: 7, dex: 11, wil: 12 })
  })

  it('does not change the original when swapping', () => {
    swapAttrs(rolled, 'str', 'wil')
    expect(rolled).toEqual({ str: 11, dex: 7, wil: 12 })
  })
})

describe('extraItems', () => {
  it('is 0 when the highest is 10 or more', () => {
    expect(extraItems({ str: 10, dex: 4, wil: 3 })).toBe(0)
  })

  it('is 1 when the highest is 8 or 9', () => {
    expect(extraItems({ str: 9, dex: 9, wil: 2 })).toBe(1)
    expect(extraItems({ str: 8, dex: 3, wil: 2 })).toBe(1)
  })

  it('is 2 when the highest is 7 or less', () => {
    expect(extraItems({ str: 7, dex: 6, wil: 5 })).toBe(2)
  })
})

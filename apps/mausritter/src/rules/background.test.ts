import { describe, expect, it } from 'vitest'
import { backgrounds } from '../data/backgrounds'
import { backgroundFor } from './background'

describe('backgroundFor', () => {
  it('reads HP down and pips across', () => {
    expect(backgroundFor(3, 6).name).toBe('Merchant')
    expect(backgroundFor(2, 5).name).toBe('Blacksmith')
    expect(backgroundFor(1, 1).name).toBe('Test subject')
    expect(backgroundFor(6, 6).name).toBe('Pauper noblemouse')
  })

  it('returns both items', () => {
    expect(backgroundFor(3, 6)).toEqual({
      name: 'Merchant',
      itemA: 'Hireling: Pack rat',
      itemB: '20p IOU from a noblemouse',
    })
  })

  it('has a background for every HP and pips pair', () => {
    for (let hp = 1; hp <= 6; hp++) {
      for (let pips = 1; pips <= 6; pips++) {
        const found = backgroundFor(hp, pips)
        expect(found.name, `${hp}/${pips}`).toBeTruthy()
        expect(found.itemA).toBeTruthy()
        expect(found.itemB).toBeTruthy()
      }
    }
    expect(backgrounds).toHaveLength(36)
  })

  it('refuses a roll off the table', () => {
    expect(() => backgroundFor(0, 3)).toThrow()
    expect(() => backgroundFor(3, 7)).toThrow()
  })
})

import { describe, expect, it } from 'vitest'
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

  it('refuses a roll off the table', () => {
    expect(() => backgroundFor(0, 3)).toThrow()
    expect(() => backgroundFor(3, 7)).toThrow()
  })
})

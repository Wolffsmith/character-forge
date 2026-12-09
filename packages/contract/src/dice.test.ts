import { describe, expect, it } from 'vitest'
import { fixedRng, nameError, newId, rollDice, rollDie } from './index'

describe('rollDice', () => {
  it('returns the faces a fixed rng yields, in order', () => {
    expect(rollDice(3, 6, fixedRng([1, 5, 6], 6))).toEqual([1, 5, 6])
  })

  it('works for other die sizes', () => {
    expect(rollDice(2, 20, fixedRng([1, 20], 20))).toEqual([1, 20])
  })
})

describe('rollDie', () => {
  it('stays within 1 and the number of sides', () => {
    for (let i = 0; i < 200; i++) {
      const roll = rollDie(6)
      expect(roll).toBeGreaterThanOrEqual(1)
      expect(roll).toBeLessThanOrEqual(6)
    }
  })
})

describe('fixedRng', () => {
  it('throws once the faces run out', () => {
    const rng = fixedRng([3], 6)
    rng()
    expect(() => rng()).toThrow()
  })
})

describe('nameError', () => {
  it('asks for a name when blank', () => {
    expect(nameError('  ')).toBe('Give your character a name')
  })

  it('accepts a real name', () => {
    expect(nameError('Pip')).toBeNull()
  })
})

describe('newId', () => {
  it('gives a different id each time', () => {
    expect(newId()).not.toBe(newId())
  })
})

import { describe, expect, it } from 'vitest'
import { liftingKg, movementM, recoveryDie, sensesM } from './tables'

const scores = [0, 1, 2, 3, 4, 5]

describe('attribute tables', () => {
  it('lifts 50 kg at strength 0 and 100 kg at strength 2', () => {
    expect(liftingKg(0)).toBe(50)
    expect(liftingKg(2)).toBe(100)
  })

  it('moves 7.5 m at speed 2 and 9 m at speed 3', () => {
    expect(movementM(2)).toBe(7.5)
    expect(movementM(3)).toBe(9)
  })

  it('rolls a d6 to recover at willpower 2', () => {
    expect(recoveryDie(2)).toBe('d6')
  })

  it('senses 6 m at awareness 3', () => {
    expect(sensesM(3)).toBe(6)
  })

  it('steps up between score bands', () => {
    expect(liftingKg(3)).toBe(250)
    expect(movementM(5)).toBe(12)
    expect(recoveryDie(0)).toBe('d4')
    expect(sensesM(5)).toBe(15)
  })

  it('has a value for every score from 0 to 5', () => {
    for (const score of scores) {
      expect(liftingKg(score)).toBeGreaterThan(0)
      expect(movementM(score)).toBeGreaterThan(0)
      expect(recoveryDie(score)).toMatch(/^d\d+$/)
      expect(sensesM(score)).toBeGreaterThan(0)
    }
  })

  it('never goes down as the score rises', () => {
    for (const score of scores.slice(1)) {
      expect(liftingKg(score)).toBeGreaterThanOrEqual(liftingKg(score - 1))
      expect(movementM(score)).toBeGreaterThanOrEqual(movementM(score - 1))
      expect(sensesM(score)).toBeGreaterThanOrEqual(sensesM(score - 1))
    }
  })
})

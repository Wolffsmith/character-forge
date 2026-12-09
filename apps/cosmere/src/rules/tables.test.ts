import { describe, expect, it } from 'vitest'
import { liftingKg, movementM, recoveryDie, sensesM } from './tables'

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
})

import { describe, expect, it } from 'vitest'
import type { Scores } from '../data/abilities'
import { derive, hitPoints } from './derive'

const base: Scores = { str: 15, dex: 14, con: 13, int: 12, wis: 10, cha: 8 }
const fighter = { classId: 'fighter', scores: base, skills: [], feat: 'Savage Attacker' }

describe('hitPoints', () => {
  it('adds the Constitution modifier to the die', () => {
    expect(hitPoints(10, 14)).toBe(12)
    expect(hitPoints(6, 8)).toBe(5)
  })

  it('adds a species bonus on top', () => {
    expect(hitPoints(10, 14, 1)).toBe(13)
  })
})

describe('derive', () => {
  it('sets unarmored AC from Dexterity', () => {
    expect(derive(fighter).ac).toBe(12)
  })

  it('adds proficiency only to the class saves', () => {
    const { saves } = derive(fighter)
    expect(saves).toEqual({ str: 4, dex: 2, con: 3, int: 1, wis: 0, cha: -1 })
  })

  it('gives the Wizard Intelligence and Wisdom saves', () => {
    const { saves } = derive({ ...fighter, classId: 'wizard' })
    expect(saves.int).toBe(3)
    expect(saves.wis).toBe(2)
    expect(saves.str).toBe(2)
  })

  it('adds proficiency to trained skills only', () => {
    const { skills } = derive({ ...fighter, skills: ['Athletics'] })
    expect(skills.Athletics).toBe(4)
    expect(skills.Acrobatics).toBe(2)
  })

  it('passive Perception is 10 plus the Perception bonus', () => {
    expect(derive(fighter).passivePerception).toBe(10)
    expect(derive({ ...fighter, skills: ['Perception'] }).passivePerception).toBe(12)
  })

  it('initiative is the Dexterity modifier', () => {
    expect(derive(fighter).initiative).toBe(2)
  })

  it('Alert adds the proficiency bonus to initiative', () => {
    expect(derive({ ...fighter, feat: 'Alert' }).initiative).toBe(4)
  })
})

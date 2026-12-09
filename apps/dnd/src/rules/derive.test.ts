import { describe, expect, it } from 'vitest'
import type { Scores } from '../types'
import { derive, hitPoints } from './derive'

const base: Scores = { str: 15, dex: 14, con: 13, int: 12, wis: 10, cha: 8 }

describe('hitPoints', () => {
  it('adds the Constitution modifier to the die', () => {
    expect(hitPoints(10, 14)).toBe(12)
    expect(hitPoints(6, 8)).toBe(5)
  })
})

describe('derive', () => {
  it('sets unarmoured AC from Dexterity', () => {
    expect(derive({ classId: 'fighter', scores: base, skills: [] }).ac).toBe(12)
  })

  it('adds proficiency only to the class saves', () => {
    const { saves } = derive({ classId: 'fighter', scores: base, skills: [] })
    expect(saves).toEqual({ str: 4, dex: 2, con: 3, int: 1, wis: 0, cha: -1 })
  })

  it('gives the Wizard Intelligence and Wisdom saves', () => {
    const { saves } = derive({ classId: 'wizard', scores: base, skills: [] })
    expect(saves.int).toBe(3)
    expect(saves.wis).toBe(2)
    expect(saves.str).toBe(2)
  })

  it('adds proficiency to trained skills only', () => {
    const { skills } = derive({ classId: 'fighter', scores: base, skills: ['Athletics'] })
    expect(skills.Athletics).toBe(4)
    expect(skills.Acrobatics).toBe(2)
    expect(Object.keys(skills)).toHaveLength(18)
  })

  it('passive Perception is 10 plus the Perception bonus', () => {
    expect(derive({ classId: 'fighter', scores: base, skills: [] }).passivePerception).toBe(10)
    expect(derive({ classId: 'fighter', scores: base, skills: ['Perception'] }).passivePerception).toBe(12)
  })
})

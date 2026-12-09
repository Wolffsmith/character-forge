import { ABILITY_IDS } from '../data/abilities'
import { findClass } from '../data/classes'
import { SKILLS } from '../data/skills'
import type { AbilityId, Scores } from '../types'
import { modifier } from './abilities'

export const PROFICIENCY_BONUS = 2

type DeriveInput = { classId: string; scores: Scores; skills: string[] }

type Derived = {
  ac: number
  saves: Record<AbilityId, number>
  skills: Record<string, number>
  passivePerception: number
}

export function hitPoints(hitDie: number, con: number): number {
  return hitDie + modifier(con)
}

export function derive({ classId, scores, skills }: DeriveInput): Derived {
  const saveProficiencies = findClass(classId)?.saves ?? []

  const saves = {} as Record<AbilityId, number>
  for (const id of ABILITY_IDS) {
    saves[id] = modifier(scores[id]) + (saveProficiencies.includes(id) ? PROFICIENCY_BONUS : 0)
  }

  const bonuses: Record<string, number> = {}
  for (const skill of SKILLS) {
    bonuses[skill.name] = modifier(scores[skill.ability]) + (skills.includes(skill.name) ? PROFICIENCY_BONUS : 0)
  }

  return {
    ac: 10 + modifier(scores.dex),
    saves,
    skills: bonuses,
    passivePerception: 10 + bonuses.Perception,
  }
}

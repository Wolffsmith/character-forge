import { ABILITY_IDS, type AbilityId, type Scores } from '../data/abilities'
import { ALERT } from '../data/backgrounds'
import { classById } from '../data/classes'
import { SKILLS } from '../data/skills'
import { modifier } from './abilities'

export const PROFICIENCY_BONUS = 2

type DeriveInput = { classId: string; scores: Scores; skills: string[]; feat: string }

type Derived = {
  ac: number
  initiative: number
  saves: Record<AbilityId, number>
  skills: Record<string, number>
  passivePerception: number
}

export function hitPoints(hitDie: number, con: number, speciesBonus = 0): number {
  return hitDie + modifier(con) + speciesBonus
}

export function derive({ classId, scores, skills, feat }: DeriveInput): Derived {
  const saveProficiencies = classById(classId).saves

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
    initiative: modifier(scores.dex) + (feat === ALERT ? PROFICIENCY_BONUS : 0),
    saves,
    skills: bonuses,
    passivePerception: 10 + bonuses.Perception,
  }
}

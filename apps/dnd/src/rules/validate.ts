import { findBackground } from '../data/backgrounds'
import { findClass } from '../data/classes'
import { findSpecies } from '../data/species'
import type { State } from '../types'
import { arrayError, increaseError, pointBuyError } from './abilities'
import { skillChoiceError } from './skills'

export function classError(s: State): string | null {
  return findClass(s.classId) ? null : 'Choose a class'
}

export function backgroundError(s: State): string | null {
  const background = findBackground(s.backgroundId)
  if (!background) return 'Choose a background'
  return increaseError(s.increases, background.abilities)
}

export function speciesError(s: State): string | null {
  const species = findSpecies(s.speciesId)
  if (!species) return 'Choose a species'
  if (species.lineage && !(s.lineage && species.lineage.options.includes(s.lineage))) {
    return `Choose your ${species.lineage.label}`
  }
  if (species.sizes.length > 1 && !(s.size && species.sizes.includes(s.size))) return 'Choose a size'
  return null
}

export function scoresError(s: State): string | null {
  return s.method === 'array' ? arrayError(s.scores) : pointBuyError(s.scores)
}

export function skillsError(s: State): string | null {
  const species = findSpecies(s.speciesId)
  const extra = species?.skillFrom ? 1 : 0
  if (extra && !s.extraSkill) return `Pick the extra skill your ${species?.name} gives you`
  const picked = s.extraSkill ? [...s.skills, s.extraSkill] : s.skills
  const background = findBackground(s.backgroundId)
  return skillChoiceError(picked, s.classId ?? '', background?.skills ?? [], extra, species?.skillFrom)
}

export function firstError(s: State): string | null {
  const checks = [classError, backgroundError, speciesError, scoresError, skillsError]
  for (const check of checks) {
    const error = check(s)
    if (error) return error
  }
  return null
}

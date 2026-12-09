import { backgroundById } from '../data/backgrounds'
import { classById } from '../data/classes'
import { speciesById } from '../data/species'
import type { State } from '../state'
import { arrayError, increaseError, pointBuyError } from './abilities'
import { skillChoiceError } from './skills'

export function classError(s: State): string | null {
  return s.classId ? null : 'Choose a class'
}

export function backgroundError(s: State): string | null {
  if (!s.backgroundId) return 'Choose a background'
  return increaseError(s.increases, backgroundById(s.backgroundId).abilities)
}

export function speciesError(s: State): string | null {
  if (!s.speciesId) return 'Choose a species'
  const species = speciesById(s.speciesId)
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
  const species = s.speciesId ? speciesById(s.speciesId) : null
  const extra = species?.skillFrom ? 1 : 0
  if (species && extra && !s.extraSkill) return `Pick the extra skill your ${species.name} gives you`
  const picked = s.extraSkill ? [...s.skills, s.extraSkill] : s.skills
  const fromBackground = s.backgroundId ? backgroundById(s.backgroundId).skills : []
  return skillChoiceError(picked, s.classId ?? '', fromBackground, extra, species?.skillFrom)
}

export function firstError(s: State): string | null {
  const checks = [classError, backgroundError, speciesError, scoresError, skillsError]
  for (const check of checks) {
    const error = check(s)
    if (error) return error
  }
  return null
}

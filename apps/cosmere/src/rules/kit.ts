import { kitById } from '../data/kits'
import type { State } from '../state'
import { chosenExpertises } from './expertises'

// The kit's bonus expertise sits outside the chosen ones, so a repeat is swapped for a free pick.
export function kitExpertiseClash(s: State): boolean {
  if (!s.kit) return false
  const bonus = kitById(s.kit).expertise
  if (!bonus) return false
  const known = [...s.cultures, ...chosenExpertises(s)].map((e) => e.toLowerCase())
  return known.includes(bonus.toLowerCase())
}

export function kitExpertiseName(s: State): string | null {
  if (!s.kit) return null
  const bonus = kitById(s.kit).expertise
  if (!bonus) return null
  if (!kitExpertiseClash(s)) return bonus
  return s.kitExpertise.trim() || null
}

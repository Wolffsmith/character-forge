import { nameError } from '@forge/contract'
import { kitById } from '../data/kits'
import { pathById } from '../data/paths'
import type { State } from '../state'
import { attributeError } from './attributes'
import { kitExpertiseClash } from './kit'
import { skillError } from './skills'

export function originsError(s: State): string | null {
  if (!s.ancestry) return 'Choose an ancestry'
  if (s.cultures.length === 0) return 'Choose at least one culture'
  return null
}

export function pathError(s: State): string | null {
  return s.path ? null : 'Choose a starting path'
}

export function attributesError(s: State): string | null {
  return attributeError(s.attrs)
}

export function expertiseError(s: State): string | null {
  const named = s.expertises.map((e) => e.trim().toLowerCase()).filter(Boolean)
  const known = [...s.cultures.map((c) => c.toLowerCase()), ...named]
  return new Set(known).size === known.length ? null : 'Each expertise can be taken only once'
}

export function skillsError(s: State): string | null {
  if (!s.path) return 'Choose a starting path first'
  return skillError(s.ranks, pathById(s.path).skill) ?? expertiseError(s)
}

export function talentError(s: State): string | null {
  if (s.talent) return null
  return s.ancestry === 'singer' ? 'Choose a starting forms talent' : 'Choose a second key talent'
}

export function kitError(s: State): string | null {
  if (!s.kit) return 'Choose a starting kit'
  const kit = kitById(s.kit)
  if (s.weapons.length !== kit.weaponPicks) {
    return `Choose ${kit.weaponPicks} weapon${kit.weaponPicks === 1 ? '' : 's'}`
  }
  if (kit.marks && s.marks === null) return 'Roll your starting marks'
  if (kitExpertiseClash(s) && s.kitExpertise.trim() === '') {
    return `You already know ${kit.expertise}; name another expertise`
  }
  return null
}

export function storyError(s: State): string | null {
  if (s.purpose.trim() === '') return 'Write your purpose'
  if (s.obstacle.trim() === '') return 'Write your obstacle'
  return nameError(s.name)
}

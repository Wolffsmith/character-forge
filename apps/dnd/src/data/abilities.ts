import type { AbilityId } from '../types'

export const ABILITIES: { id: AbilityId; name: string; short: string }[] = [
  { id: 'str', name: 'Strength', short: 'Str' },
  { id: 'dex', name: 'Dexterity', short: 'Dex' },
  { id: 'con', name: 'Constitution', short: 'Con' },
  { id: 'int', name: 'Intelligence', short: 'Int' },
  { id: 'wis', name: 'Wisdom', short: 'Wis' },
  { id: 'cha', name: 'Charisma', short: 'Cha' },
]

export const ABILITY_IDS = ABILITIES.map((a) => a.id)

export function abilityName(id: AbilityId): string {
  return ABILITIES.find((a) => a.id === id)?.name ?? id
}

export function abilityShort(id: AbilityId): string {
  return ABILITIES.find((a) => a.id === id)?.short ?? id
}

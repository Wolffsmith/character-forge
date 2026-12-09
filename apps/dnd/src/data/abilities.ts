export type AbilityId = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha'

export type Scores = Record<AbilityId, number>

export const ABILITIES: { id: AbilityId; name: string; short: string }[] = [
  { id: 'str', name: 'Strength', short: 'Str' },
  { id: 'dex', name: 'Dexterity', short: 'Dex' },
  { id: 'con', name: 'Constitution', short: 'Con' },
  { id: 'int', name: 'Intelligence', short: 'Int' },
  { id: 'wis', name: 'Wisdom', short: 'Wis' },
  { id: 'cha', name: 'Charisma', short: 'Cha' },
]

export const ABILITY_IDS = ABILITIES.map((a) => a.id)

export function abilityById(id: AbilityId) {
  const ability = ABILITIES.find((a) => a.id === id)
  if (!ability) throw new Error(`Unknown ability ${id}`)
  return ability
}

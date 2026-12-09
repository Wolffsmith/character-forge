import type { AbilityId } from './abilities'

export type Background = {
  id: string
  name: string
  abilities: AbilityId[]
  skills: string[]
  feat: string
}

export const ALERT = 'Alert'

export const BACKGROUNDS: Background[] = [
  {
    id: 'acolyte',
    name: 'Acolyte',
    abilities: ['int', 'wis', 'cha'],
    skills: ['Insight', 'Religion'],
    feat: 'Magic Initiate (Cleric)',
  },
  {
    id: 'criminal',
    name: 'Criminal',
    abilities: ['dex', 'con', 'int'],
    skills: ['Sleight of Hand', 'Stealth'],
    feat: ALERT,
  },
  {
    id: 'sage',
    name: 'Sage',
    abilities: ['con', 'int', 'wis'],
    skills: ['Arcana', 'History'],
    feat: 'Magic Initiate (Wizard)',
  },
  {
    id: 'soldier',
    name: 'Soldier',
    abilities: ['str', 'dex', 'con'],
    skills: ['Athletics', 'Intimidation'],
    feat: 'Savage Attacker',
  },
]

export function backgroundById(id: string): Background {
  const background = BACKGROUNDS.find((b) => b.id === id)
  if (!background) throw new Error(`Unknown background ${id}`)
  return background
}

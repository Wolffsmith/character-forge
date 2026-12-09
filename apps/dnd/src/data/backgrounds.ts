import type { AbilityId } from '../types'

export type Background = {
  id: string
  name: string
  abilities: AbilityId[]
  skills: string[]
  feat: string
}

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
    feat: 'Alert',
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

export function findBackground(id: string | null): Background | undefined {
  return BACKGROUNDS.find((b) => b.id === id)
}

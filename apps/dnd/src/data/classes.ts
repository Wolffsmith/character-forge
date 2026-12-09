import type { AbilityId } from './abilities'

export type ClassInfo = {
  id: string
  name: string
  hitDie: number
  saves: AbilityId[]
  skillCount: number
  skills: string[]
}

export const CLASSES: ClassInfo[] = [
  {
    id: 'fighter',
    name: 'Fighter',
    hitDie: 10,
    saves: ['str', 'con'],
    skillCount: 2,
    skills: [
      'Acrobatics',
      'Animal Handling',
      'Athletics',
      'History',
      'Insight',
      'Intimidation',
      'Persuasion',
      'Perception',
      'Survival',
    ],
  },
  {
    id: 'rogue',
    name: 'Rogue',
    hitDie: 8,
    saves: ['dex', 'int'],
    skillCount: 4,
    skills: [
      'Acrobatics',
      'Athletics',
      'Deception',
      'Insight',
      'Intimidation',
      'Investigation',
      'Perception',
      'Persuasion',
      'Sleight of Hand',
      'Stealth',
    ],
  },
  {
    id: 'wizard',
    name: 'Wizard',
    hitDie: 6,
    saves: ['int', 'wis'],
    skillCount: 2,
    skills: ['Arcana', 'History', 'Insight', 'Investigation', 'Medicine', 'Nature', 'Religion'],
  },
]

export function classById(id: string): ClassInfo {
  const cls = CLASSES.find((c) => c.id === id)
  if (!cls) throw new Error(`Unknown class ${id}`)
  return cls
}

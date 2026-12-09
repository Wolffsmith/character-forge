import { SKILL_NAMES } from './skills'

export type Species = {
  id: string
  name: string
  speed: number
  sizes: string[]
  lineage?: { label: string; options: string[] }
  speedByLineage?: Record<string, number>
  skillFrom?: string[]
  hpBonus?: number
}

export const SPECIES: Species[] = [
  {
    id: 'dragonborn',
    name: 'Dragonborn',
    speed: 30,
    sizes: ['Medium'],
    lineage: {
      label: 'Draconic Ancestry',
      options: ['Black', 'Blue', 'Brass', 'Bronze', 'Copper', 'Gold', 'Green', 'Red', 'Silver', 'White'],
    },
  },
  { id: 'dwarf', name: 'Dwarf', speed: 30, sizes: ['Medium'], hpBonus: 1 },
  {
    id: 'elf',
    name: 'Elf',
    speed: 30,
    sizes: ['Medium'],
    lineage: { label: 'Elven Lineage', options: ['Drow', 'High Elf', 'Wood Elf'] },
    speedByLineage: { 'Wood Elf': 35 },
    skillFrom: ['Insight', 'Perception', 'Survival'],
  },
  {
    id: 'gnome',
    name: 'Gnome',
    speed: 30,
    sizes: ['Small'],
    lineage: { label: 'Gnomish Lineage', options: ['Forest Gnome', 'Rock Gnome'] },
  },
  {
    id: 'goliath',
    name: 'Goliath',
    speed: 35,
    sizes: ['Medium'],
    lineage: {
      label: 'Giant Ancestry',
      options: [
        "Cloud's Jaunt",
        "Fire's Burn",
        "Frost's Chill",
        "Hill's Tumble",
        "Stone's Endurance",
        "Storm's Thunder",
      ],
    },
  },
  { id: 'halfling', name: 'Halfling', speed: 30, sizes: ['Small'] },
  { id: 'human', name: 'Human', speed: 30, sizes: ['Medium', 'Small'], skillFrom: SKILL_NAMES },
  { id: 'orc', name: 'Orc', speed: 30, sizes: ['Medium'] },
  {
    id: 'tiefling',
    name: 'Tiefling',
    speed: 30,
    sizes: ['Medium', 'Small'],
    lineage: { label: 'Fiendish Legacy', options: ['Abyssal', 'Chthonic', 'Infernal'] },
  },
]

export function speciesById(id: string): Species {
  const species = SPECIES.find((s) => s.id === id)
  if (!species) throw new Error(`Unknown species ${id}`)
  return species
}

export function speciesSpeed(species: Species, lineage: string | null): number {
  return (lineage && species.speedByLineage?.[lineage]) || species.speed
}

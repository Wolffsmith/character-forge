export type KitId = 'academic' | 'artisan' | 'military' | 'courtier' | 'prisoner' | 'underworld'

export type Dice = { count: number; sides: number }

export type Kit = {
  id: KitId
  name: string
  weaponPicks: number
  weaponOptions: string[]
  armor: string | null
  deflect: number
  gear: string[]
  marks: Dice | null
  expertise?: string
  connection?: string
}

export const LIGHT_WEAPONS = [
  'Javelin',
  'Knife',
  'Mace',
  'Rapier',
  'Shortbow',
  'Shortspear',
  'Sidesword',
  'Sling',
  'Staff',
]

export const HEAVY_WEAPONS = [
  'Axe',
  'Crossbow',
  'Greatsword',
  'Halberd',
  'Hammer',
  'Longbow',
  'Longspear',
  'Longsword',
  'Shield',
]

export const KITS: Kit[] = [
  {
    id: 'academic',
    name: 'Academic Kit',
    weaponPicks: 1,
    weaponOptions: ['Knife', 'Sling', 'Staff'],
    armor: 'Uniform',
    deflect: 0,
    gear: [
      'Backpack',
      'Common clothes',
      'Fountain pen',
      'Bottle of ink',
      '10 sheets of paper',
      '3 empty vials',
      'Block of wax',
      'Reference book',
      '1 dose of weak poison',
    ],
    marks: { count: 3, sides: 12 },
    expertise: 'Literature',
  },
  {
    id: 'artisan',
    name: 'Artisan Kit',
    weaponPicks: 1,
    weaponOptions: ['Hammer', ...LIGHT_WEAPONS],
    armor: 'Leather armor',
    deflect: 1,
    gear: [
      'Chest',
      'Common clothes',
      'Surgical supplies',
      '5 doses of weak antiseptic',
      'Fountain pen',
      'Bottle of ink',
      '5 sheets of parchment',
      '5 candles',
      'Flint and steel',
      '3 empty bottles',
      'Tuning fork',
      'Musical instrument',
      'Scale',
    ],
    marks: { count: 4, sides: 8 },
  },
  {
    id: 'military',
    name: 'Military Kit',
    weaponPicks: 2,
    weaponOptions: [...LIGHT_WEAPONS, ...HEAVY_WEAPONS],
    armor: 'Uniform and chain armor',
    deflect: 2,
    gear: [
      'Backpack',
      'Common clothes',
      'Waterskin',
      'Flint and steel',
      'Whetstone',
      'Blanket',
      '10 days of rations',
    ],
    marks: { count: 2, sides: 6 },
  },
  {
    id: 'courtier',
    name: 'Courtier Kit',
    weaponPicks: 1,
    weaponOptions: ['Sidesword', 'Greatsword', 'Longsword', 'Longbow'],
    armor: null,
    deflect: 0,
    gear: ['Bottle of violet wine', 'Fine clothes'],
    marks: { count: 4, sides: 20 },
    connection: 'Patron from a noble house',
  },
  {
    id: 'prisoner',
    name: 'Prisoner Kit',
    weaponPicks: 0,
    weaponOptions: [],
    armor: null,
    deflect: 0,
    gear: ['Shackles', 'Rags'],
    marks: null,
    connection: 'Bond with a Radiant spren',
  },
  {
    id: 'underworld',
    name: 'Underworld Kit',
    weaponPicks: 2,
    weaponOptions: LIGHT_WEAPONS,
    armor: 'Leather armor',
    deflect: 1,
    gear: [
      'Backpack',
      'Common clothes',
      'Bottle of Horneater white',
      'Crowbar',
      'Lockpicks',
      '15 m of rope',
      'Flint and steel',
      'Oil lantern',
      'Flask of oil',
      '5 days of street food',
    ],
    marks: { count: 1, sides: 20 },
  },
]

export function kitById(id: KitId): Kit {
  const kit = KITS.find((k) => k.id === id)
  if (!kit) throw new Error(`Unknown kit ${id}`)
  return kit
}

export function diceLabel(dice: Dice): string {
  return `${dice.count}d${dice.sides}`
}

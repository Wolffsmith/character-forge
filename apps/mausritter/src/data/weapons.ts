export type Weapon = {
  id: string
  name: string
  damage: string
}

export const WEAPONS: Weapon[] = [
  { id: 'improvised', name: 'Improvised', damage: 'd6' },
  { id: 'light', name: 'Light', damage: 'd6' },
  { id: 'medium', name: 'Medium', damage: 'd6/d8' },
  { id: 'heavy', name: 'Heavy', damage: 'd10' },
  { id: 'light-ranged', name: 'Light ranged', damage: 'd6' },
  { id: 'heavy-ranged', name: 'Heavy ranged', damage: 'd8' },
]

export function weaponById(id: string): Weapon {
  const weapon = WEAPONS.find((w) => w.id === id)
  if (!weapon) throw new RangeError(`Unknown weapon: ${id}`)
  return weapon
}

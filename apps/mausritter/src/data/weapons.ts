export type Weapon = {
  id: string
  name: string
  damage: string
}

export const weapons: Weapon[] = [
  { id: 'improvised', name: 'Improvised', damage: 'd6' },
  { id: 'light', name: 'Light', damage: 'd6' },
  { id: 'medium', name: 'Medium', damage: 'd6/d8' },
  { id: 'heavy', name: 'Heavy', damage: 'd10' },
  { id: 'light-ranged', name: 'Light ranged', damage: 'd6' },
  { id: 'heavy-ranged', name: 'Heavy ranged', damage: 'd8' },
]

export function findWeapon(id: string): Weapon | undefined {
  return weapons.find((weapon) => weapon.id === id)
}

import { backgrounds } from '../data/backgrounds'

export function backgroundFor(hp: number, pips: number): { name: string; itemA: string; itemB: string } {
  const row = backgrounds.find((b) => b.hp === hp && b.pips === pips)
  if (!row) throw new RangeError(`No background for HP ${hp}, pips ${pips}`)
  return { name: row.name, itemA: row.itemA, itemB: row.itemB }
}

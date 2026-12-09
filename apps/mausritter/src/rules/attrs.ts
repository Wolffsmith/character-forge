import { rollDice, type Rng } from '@forge/contract'

export type Attrs = { str: number; dex: number; wil: number }

export function keepTwoHighest(dice: number[]): number {
  const [first, second] = [...dice].sort((a, b) => b - a)
  return first + second
}

export function rollAttrs(rng?: Rng): Attrs {
  const roll = () => keepTwoHighest(rollDice(3, 6, rng))
  const str = roll()
  const dex = roll()
  const wil = roll()
  return { str, dex, wil }
}

export function swapAttrs(a: Attrs, x: keyof Attrs, y: keyof Attrs): Attrs {
  return { ...a, [x]: a[y], [y]: a[x] }
}

export function extraItems(a: Attrs): 0 | 1 | 2 {
  const highest = Math.max(a.str, a.dex, a.wil)
  if (highest <= 7) return 2
  if (highest <= 9) return 1
  return 0
}

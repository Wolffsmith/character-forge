import type { State } from '../state'
import { backgroundFor } from './background'
import { extraItems, swapAttrs, type Attrs } from './attrs'

export function attrsOf(state: State): Attrs | null {
  if (!state.rolled) return null
  return state.swap ? swapAttrs(state.rolled, state.swap[0], state.swap[1]) : state.rolled
}

export function extraCount(state: State): 0 | 1 | 2 {
  const attrs = attrsOf(state)
  return attrs ? extraItems(attrs) : 0
}

export function extraNames(state: State): string[] {
  const count = extraCount(state)
  if (count === 0 || !state.extraRoll) return []
  const { itemA, itemB } = backgroundFor(state.extraRoll.hp, state.extraRoll.pips)
  if (count === 2) return [itemA, itemB]
  if (state.extraPick === 'A') return [itemA]
  if (state.extraPick === 'B') return [itemB]
  return []
}

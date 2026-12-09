import type { Attrs } from './rules/attrs'
import { extraCount } from './rules/extras'

export type Swap = [keyof Attrs, keyof Attrs]

export type State = {
  rolled: Attrs | null
  swap: Swap | null
  hp: number | null
  pips: number | null
  extraRoll: { hp: number; pips: number } | null
  extraPick: 'A' | 'B' | null
  weapon: string | null
  birthsign: number | null
  coatColour: number | null
  coatPattern: number | null
  detail: number | null
  name: string
}

export type DetailPatch = Partial<Pick<State, 'birthsign' | 'coatColour' | 'coatPattern' | 'detail'>>

export type Action =
  | { type: 'attrs'; attrs: Attrs }
  | { type: 'swap'; swap: Swap | null }
  | { type: 'vitals'; hp: number; pips: number }
  | { type: 'extraRoll'; hp: number; pips: number }
  | { type: 'extraPick'; pick: 'A' | 'B' }
  | { type: 'weapon'; id: string }
  | { type: 'details'; patch: DetailPatch }
  | { type: 'name'; name: string }

export const initialState: State = {
  rolled: null,
  swap: null,
  hp: null,
  pips: null,
  extraRoll: null,
  extraPick: null,
  weapon: null,
  birthsign: null,
  coatColour: null,
  coatPattern: null,
  detail: null,
  name: '',
}

// Whatever the attributes now allow: no extra roll at 0, no choosing at 2 (both are taken).
function dropIllegalExtras(state: State): State {
  const count = extraCount(state)
  if (count === 0) return { ...state, extraRoll: null, extraPick: null }
  if (count === 2) return { ...state, extraPick: null }
  return state
}

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'attrs':
      return dropIllegalExtras({ ...state, rolled: action.attrs, swap: null })
    case 'swap':
      return dropIllegalExtras({ ...state, swap: action.swap })
    case 'vitals':
      return { ...state, hp: action.hp, pips: action.pips }
    case 'extraRoll':
      return { ...state, extraRoll: { hp: action.hp, pips: action.pips }, extraPick: null }
    case 'extraPick':
      return { ...state, extraPick: action.pick }
    case 'weapon':
      return { ...state, weapon: action.id }
    case 'details':
      return { ...state, ...action.patch }
    case 'name':
      return { ...state, name: action.name }
  }
}

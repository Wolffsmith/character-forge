import { nameError } from '@forge/contract'
import type { State } from '../state'
import { attrsOf, extraCount } from './extras'

export function attrsError(state: State): string | null {
  return attrsOf(state) ? null : 'Roll your attributes to continue'
}

export function backgroundError(state: State): string | null {
  if (state.hp === null || state.pips === null) return 'Roll for HP and pips'
  const extras = extraCount(state)
  if (extras > 0 && !state.extraRoll) return 'Roll again for your extra items'
  if (extras === 1 && !state.extraPick) return 'Choose item A or item B'
  return null
}

export function gearError(state: State): string | null {
  return state.weapon ? null : 'Choose a weapon'
}

export function detailsError(state: State): string | null {
  const { birthsign, coatColour, coatPattern, detail } = state
  if (birthsign === null || coatColour === null || coatPattern === null || detail === null) {
    return 'Roll or choose a birthsign, coat and physical detail'
  }
  return nameError(state.name)
}

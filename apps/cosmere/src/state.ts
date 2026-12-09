import { NO_ATTRIBUTES, type AttrId, type Attrs } from './data/attributes'
import type { KitId } from './data/kits'
import { CULTURES_PER_CHARACTER, LISTENER, type AncestryId } from './data/origins'
import { pathById, type PathId } from './data/paths'
import { expertiseSlots } from './rules/attributes'
import { RANK_MAX } from './rules/skills'

export type State = {
  ancestry: AncestryId | null
  cultures: string[]
  path: PathId | null
  attrs: Attrs
  ranks: Record<string, number>
  expertises: string[]
  // A human's second key talent is the id of another path; a singer's is a forms talent id.
  talent: string | null
  kit: KitId | null
  weapons: string[]
  marks: number | null
  kitExpertise: string
  purpose: string
  obstacle: string
  goals: string
  name: string
}

export type TextField = 'purpose' | 'obstacle' | 'goals' | 'name'

export type Action =
  | { type: 'ancestry'; ancestry: AncestryId }
  | { type: 'cultures'; cultures: string[] }
  | { type: 'path'; path: PathId }
  | { type: 'attribute'; id: AttrId; value: number }
  | { type: 'rank'; skill: string; value: number }
  | { type: 'expertise'; index: number; value: string }
  | { type: 'talent'; talent: string }
  | { type: 'kit'; kit: KitId }
  | { type: 'weapons'; weapons: string[] }
  | { type: 'marks'; marks: number }
  | { type: 'kitExpertise'; value: string }
  | { type: 'text'; field: TextField; value: string }

export const initialState: State = {
  ancestry: null,
  cultures: [],
  path: null,
  attrs: NO_ATTRIBUTES,
  ranks: {},
  expertises: [],
  talent: null,
  kit: null,
  weapons: [],
  marks: null,
  kitExpertise: '',
  purpose: '',
  obstacle: '',
  goals: '',
  name: '',
}

function legalCultures(cultures: string[], ancestry: AncestryId | null): string[] {
  const allowed = ancestry === 'singer' ? cultures : cultures.filter((c) => c !== LISTENER)
  return allowed.slice(0, CULTURES_PER_CHARACTER)
}

function changePath(state: State, next: PathId): State {
  if (state.path === next) return state

  const ranks = { ...state.ranks }
  if (state.path) {
    const old = pathById(state.path).skill
    ranks[old] = Math.max(0, (ranks[old] ?? 0) - 1)
  }
  const skill = pathById(next).skill
  ranks[skill] = Math.min(RANK_MAX, (ranks[skill] ?? 0) + 1)

  const clashes = state.ancestry === 'human' && state.talent === next
  return { ...state, path: next, ranks, talent: clashes ? null : state.talent }
}

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ancestry':
      if (state.ancestry === action.ancestry) return state
      return {
        ...state,
        ancestry: action.ancestry,
        talent: null,
        cultures: legalCultures(state.cultures, action.ancestry),
      }

    case 'cultures':
      return { ...state, cultures: legalCultures(action.cultures, state.ancestry) }

    case 'path':
      return changePath(state, action.path)

    case 'attribute': {
      const attrs = { ...state.attrs, [action.id]: action.value }
      return { ...state, attrs, expertises: state.expertises.slice(0, expertiseSlots(attrs)) }
    }

    case 'rank':
      return { ...state, ranks: { ...state.ranks, [action.skill]: action.value } }

    case 'expertise': {
      const expertises = [...state.expertises]
      while (expertises.length < action.index) expertises.push('')
      expertises[action.index] = action.value
      return { ...state, expertises: expertises.slice(0, expertiseSlots(state.attrs)) }
    }

    case 'talent':
      return { ...state, talent: action.talent }

    case 'kit':
      if (state.kit === action.kit) return state
      return { ...state, kit: action.kit, weapons: [], marks: null, kitExpertise: '' }

    case 'weapons':
      return { ...state, weapons: action.weapons }

    case 'marks':
      return { ...state, marks: action.marks }

    case 'kitExpertise':
      return { ...state, kitExpertise: action.value }

    case 'text':
      return { ...state, [action.field]: action.value }
  }
}

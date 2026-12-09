import { ABILITY_IDS, type AbilityId, type Scores } from './data/abilities'
import { backgroundById } from './data/backgrounds'
import { classById } from './data/classes'
import { speciesById } from './data/species'
import { applyIncreases, STANDARD_ARRAY } from './rules/abilities'

export type ScoreMethod = 'array' | 'pointbuy'

export type IncreaseMode = 'split' | 'spread'

export type State = {
  classId: string | null
  backgroundId: string | null
  increaseMode: IncreaseMode
  increases: Partial<Scores>
  speciesId: string | null
  lineage: string | null
  size: string | null
  method: ScoreMethod
  scores: Scores
  skills: string[]
  extraSkill: string | null
  name: string
}

export type Action =
  | { type: 'class'; id: string }
  | { type: 'background'; id: string }
  | { type: 'increaseMode'; mode: IncreaseMode }
  | { type: 'bump'; ability: AbilityId; amount: 1 | 2 }
  | { type: 'species'; id: string }
  | { type: 'lineage'; value: string }
  | { type: 'size'; value: string }
  | { type: 'method'; method: ScoreMethod }
  | { type: 'score'; ability: AbilityId; value: number }
  | { type: 'skills'; picks: string[] }
  | { type: 'extraSkill'; skill: string | null }
  | { type: 'name'; value: string }

function arrayScores(): Scores {
  const [str, dex, con, int, wis, cha] = STANDARD_ARRAY
  return { str, dex, con, int, wis, cha }
}

function flatScores(): Scores {
  return { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 }
}

export const initialState: State = {
  classId: null,
  backgroundId: null,
  increaseMode: 'split',
  increases: {},
  speciesId: null,
  lineage: null,
  size: null,
  method: 'array',
  scores: arrayScores(),
  skills: [],
  extraSkill: null,
  name: '',
}

export function finalScores(state: State): Scores {
  return applyIncreases(state.scores, state.increases)
}

function spread(abilities: AbilityId[]): Partial<Scores> {
  const increases: Partial<Scores> = {}
  for (const id of abilities) increases[id] = 1
  return increases
}

// Run after any earlier choice changes: later picks that are no longer legal go.
function prune(state: State): State {
  const cls = state.classId ? classById(state.classId) : null
  const background = state.backgroundId ? backgroundById(state.backgroundId) : null
  const species = state.speciesId ? speciesById(state.speciesId) : null
  const fromBackground = background?.skills ?? []

  const skills = state.skills
    .filter((skill) => cls?.skills.includes(skill) && !fromBackground.includes(skill))
    .slice(0, cls?.skillCount ?? 0)

  const extra = state.extraSkill
  const keepExtra =
    extra !== null &&
    species?.skillFrom?.includes(extra) &&
    !fromBackground.includes(extra) &&
    !skills.includes(extra)

  const increases: Partial<Scores> = {}
  for (const id of ABILITY_IDS) {
    const amount = state.increases[id]
    if (amount !== undefined && background?.abilities.includes(id)) increases[id] = amount
  }

  return { ...state, skills, extraSkill: keepExtra ? extra : null, increases }
}

function assign(state: State, ability: AbilityId, value: number): Scores {
  const scores = { ...state.scores, [ability]: value }
  if (state.method === 'array') {
    const holder = ABILITY_IDS.find((id) => id !== ability && state.scores[id] === value)
    if (holder) scores[holder] = state.scores[ability]
  }
  return scores
}

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'class':
      return prune({ ...state, classId: action.id })

    case 'background': {
      const background = backgroundById(action.id)
      const increases = state.increaseMode === 'spread' ? spread(background.abilities) : state.increases
      return prune({ ...state, backgroundId: action.id, increases })
    }

    case 'increaseMode': {
      const background = state.backgroundId ? backgroundById(state.backgroundId) : null
      const increases = action.mode === 'spread' && background ? spread(background.abilities) : {}
      return { ...state, increaseMode: action.mode, increases }
    }

    case 'bump': {
      const increases: Partial<Scores> = {}
      for (const id of ABILITY_IDS) {
        const amount = state.increases[id]
        if (amount !== undefined && amount !== action.amount && id !== action.ability) increases[id] = amount
      }
      increases[action.ability] = action.amount
      return prune({ ...state, increases })
    }

    case 'species': {
      if (action.id === state.speciesId) return state
      const species = speciesById(action.id)
      const size = species.sizes.length === 1 ? species.sizes[0] : null
      return prune({ ...state, speciesId: action.id, lineage: null, size })
    }

    case 'lineage':
      return { ...state, lineage: action.value }

    case 'size':
      return { ...state, size: action.value }

    case 'method':
      if (action.method === state.method) return state
      return { ...state, method: action.method, scores: action.method === 'array' ? arrayScores() : flatScores() }

    case 'score':
      return { ...state, scores: assign(state, action.ability, action.value) }

    case 'skills':
      return prune({ ...state, skills: action.picks })

    case 'extraSkill':
      return prune({ ...state, extraSkill: action.skill })

    case 'name':
      return { ...state, name: action.value }
  }
}

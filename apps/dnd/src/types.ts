export type AbilityId = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha'

export type Scores = Record<AbilityId, number>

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

import { ABILITY_IDS } from '../data/abilities'
import type { AbilityId, Scores } from '../types'

export const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8]

export const POINT_BUDGET = 27

const POINT_COST: Record<number, number> = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 }

export function modifier(score: number): number {
  return Math.floor((score - 10) / 2)
}

export function arrayError(s: Scores): string | null {
  const given = ABILITY_IDS.map((id) => s[id]).sort((a, b) => b - a)
  const matches = given.every((value, i) => value === STANDARD_ARRAY[i])
  return matches ? null : 'Use each of 15, 14, 13, 12, 10 and 8 exactly once'
}

export function pointBuyCost(s: Scores): number {
  return ABILITY_IDS.reduce((sum, id) => sum + (POINT_COST[s[id]] ?? Infinity), 0)
}

export function pointBuyError(s: Scores): string | null {
  if (ABILITY_IDS.some((id) => POINT_COST[s[id]] === undefined)) {
    return 'Each score must be between 8 and 15 before bonuses'
  }
  const cost = pointBuyCost(s)
  if (cost > POINT_BUDGET) return `${cost - POINT_BUDGET} points over the ${POINT_BUDGET} you have`
  if (cost < POINT_BUDGET) return `${POINT_BUDGET - cost} points left to spend`
  return null
}

export function increaseError(inc: Partial<Scores>, allowed: AbilityId[]): string | null {
  const given = (Object.entries(inc) as [AbilityId, number][]).filter(([, amount]) => amount)
  if (given.some(([id]) => !allowed.includes(id))) {
    return 'Bonuses can only go to the abilities your background lists'
  }
  const amounts = given.map(([, amount]) => amount).sort((a, b) => a - b).join(',')
  const spread = amounts === '1,1,1' && given.length === allowed.length
  if (amounts === '1,2' || spread) return null
  return 'Raise one ability by 2 and another by 1, or raise all three by 1'
}

export function applyIncreases(base: Scores, inc: Partial<Scores>): Scores {
  const result = { ...base }
  for (const id of ABILITY_IDS) result[id] = Math.min(20, base[id] + (inc[id] ?? 0))
  return result
}

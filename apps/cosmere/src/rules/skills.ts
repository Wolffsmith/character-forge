export const SKILL_RANKS = 5
export const RANK_MAX = 2

export function rankTotal(ranks: Record<string, number>): number {
  return Object.values(ranks).reduce((sum, r) => sum + r, 0)
}

export function skillModifier(ranks: number, attr: number): number {
  return ranks + attr
}

// The free rank from the starting path is one of the five, so the path skill must hold at least 1.
export function skillError(ranks: Record<string, number>, pathSkill: string): string | null {
  if (Object.values(ranks).some((r) => r < 0 || r > RANK_MAX)) {
    return `No skill can have more than ${RANK_MAX} ranks`
  }
  if ((ranks[pathSkill] ?? 0) < 1) return 'Your path skill needs at least 1 rank'
  const total = rankTotal(ranks)
  if (total !== SKILL_RANKS) return `Spend exactly ${SKILL_RANKS} ranks (${total} spent)`
  return null
}

import { describe, expect, it } from 'vitest'
import { skillError, skillModifier } from './skills'

describe('skillModifier', () => {
  it('adds ranks and the attribute', () => {
    expect(skillModifier(2, 3)).toBe(5)
    expect(skillModifier(0, 2)).toBe(2)
  })
})

describe('skillError', () => {
  const valid = { insight: 1, stealth: 2, lore: 1, survival: 1 }

  it('accepts the path skill at 1 plus four other ranks', () => {
    expect(skillError(valid, 'insight')).toBeNull()
  })

  it('rejects a path skill with no ranks', () => {
    const ranks = { insight: 0, stealth: 2, lore: 2, survival: 1 }
    expect(skillError(ranks, 'insight')).not.toBeNull()
  })

  it('rejects a skill at 3 ranks', () => {
    const ranks = { insight: 1, stealth: 3, lore: 1 }
    expect(skillError(ranks, 'insight')).not.toBeNull()
  })

  it('rejects a total of 4', () => {
    const ranks = { insight: 1, stealth: 2, lore: 1 }
    expect(skillError(ranks, 'insight')).not.toBeNull()
  })

  it('rejects a total of 6', () => {
    const ranks = { insight: 2, stealth: 2, lore: 1, survival: 1 }
    expect(skillError(ranks, 'insight')).not.toBeNull()
  })
})

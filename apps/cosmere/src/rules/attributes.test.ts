import { describe, expect, it } from 'vitest'
import type { Attrs } from '../data/attributes'
import { attributeError, derive } from './attributes'

const base: Attrs = { str: 0, spd: 3, int: 2, wil: 3, awa: 3, pre: 1 }

function attrs(overrides: Partial<Attrs>): Attrs {
  return { ...base, ...overrides }
}

describe('attributeError', () => {
  it('accepts twelve points with no score above 3', () => {
    expect(attributeError(base)).toBeNull()
  })

  it('rejects a total of 11', () => {
    expect(attributeError(attrs({ pre: 0 }))).not.toBeNull()
  })

  it('rejects a total above 12', () => {
    expect(attributeError(attrs({ str: 1 }))).not.toBeNull()
  })

  it('rejects any value of 4', () => {
    expect(attributeError({ str: 4, spd: 2, int: 2, wil: 2, awa: 1, pre: 1 })).not.toBeNull()
  })
})

describe('derive', () => {
  it('adds strength to 10 for health', () => {
    expect(derive(attrs({ str: 2 })).health).toBe(12)
  })

  it('adds willpower to 2 for focus', () => {
    expect(derive(attrs({ wil: 2 })).focus).toBe(4)
  })

  it('adds strength and speed to 10 for the physical defense', () => {
    expect(derive(attrs({ str: 2, spd: 3 })).physical).toBe(15)
  })

  it('adds intellect and willpower to 10 for the cognitive defense', () => {
    expect(derive(attrs({ int: 2, wil: 2 })).cognitive).toBe(14)
  })

  it('adds awareness and presence to 10 for the spiritual defense', () => {
    expect(derive(attrs({ awa: 3, pre: 0 })).spiritual).toBe(13)
  })
})

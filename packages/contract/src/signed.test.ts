import { describe, expect, it } from 'vitest'
import { signed } from './signed'

describe('signed', () => {
  it('puts a plus on positive numbers and zero', () => {
    expect(signed(2)).toBe('+2')
    expect(signed(0)).toBe('+0')
  })

  it('keeps the minus on negative numbers', () => {
    expect(signed(-1)).toBe('-1')
  })
})

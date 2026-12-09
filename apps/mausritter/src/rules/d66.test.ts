import { describe, expect, it } from 'vitest'
import { physicalDetails } from '../data/details'
import { d66 } from './d66'

describe('d66', () => {
  it('reads the first die as tens', () => {
    expect(d66(3, 4)).toBe(34)
    expect(d66(6, 1)).toBe(61)
  })

  it('has a physical detail for every roll', () => {
    for (let tens = 1; tens <= 6; tens++) {
      for (let ones = 1; ones <= 6; ones++) {
        expect(physicalDetails[d66(tens, ones)], `${tens}${ones}`).toBeTruthy()
      }
    }
  })

  it('has no stray keys', () => {
    expect(Object.keys(physicalDetails)).toHaveLength(36)
  })
})

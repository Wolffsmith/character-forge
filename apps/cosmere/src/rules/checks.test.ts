import { describe, expect, it } from 'vitest'
import { kitById } from '../data/kits'
import { initialState, type State } from '../state'
import { kitError } from './checks'

const academic = kitById('academic')
const bonus = academic.expertise ?? ''

function scholar(kitExpertise: string): State {
  return {
    ...initialState,
    cultures: ['Alethi'],
    attrs: { ...initialState.attrs, int: 1 },
    expertises: [bonus],
    kit: 'academic',
    weapons: academic.weaponOptions.slice(0, academic.weaponPicks),
    marks: { academic: 10 },
    kitExpertise,
  }
}

describe('kitError', () => {
  it('asks for another expertise when the kit repeats one already known', () => {
    expect(kitError(scholar(''))).toContain('name another expertise')
  })

  it('rejects a replacement that is already known', () => {
    expect(kitError(scholar('alethi'))).toBe('Each expertise can be taken only once')
  })

  it('accepts a new replacement', () => {
    expect(kitError(scholar('Cartography'))).toBeNull()
  })
})

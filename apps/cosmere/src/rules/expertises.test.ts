import { describe, expect, it } from 'vitest'
import { initialState, type State } from '../state'
import { chosenExpertises } from './expertises'

function from(overrides: Partial<State>): State {
  return { ...initialState, ...overrides }
}

describe('chosenExpertises', () => {
  const attrs = { ...initialState.attrs, int: 2 }

  it('skips blank slots and trims the rest', () => {
    const s = from({ attrs, expertises: [' History ', '  '] })
    expect(chosenExpertises(s)).toEqual(['History'])
  })

  it('counts only as many as Intellect allows', () => {
    const s = from({ attrs, expertises: ['Engineering', 'History', 'Religion'] })
    expect(chosenExpertises(s)).toEqual(['Engineering', 'History'])
  })

  it('brings typed expertises back when Intellect rises again', () => {
    const typed = ['Engineering', 'History', 'Religion']
    expect(chosenExpertises(from({ attrs: { ...attrs, int: 1 }, expertises: typed }))).toEqual(['Engineering'])
    expect(chosenExpertises(from({ attrs: { ...attrs, int: 3 }, expertises: typed }))).toEqual(typed)
  })
})

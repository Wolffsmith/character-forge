import { describe, expect, it } from 'vitest'
import { initialState, reduce, type Action } from '../state'
import { firstError, scoresError, skillsError, speciesError } from './validate'

function run(...actions: Action[]) {
  return actions.reduce(reduce, initialState())
}

describe('step errors', () => {
  it('asks for a choice before anything is picked', () => {
    expect(firstError(initialState())).toBe('Choose a class')
  })

  it('wants the lineage when the species has one', () => {
    expect(speciesError(run({ type: 'species', id: 'elf' }))).not.toBeNull()
    expect(speciesError(run({ type: 'species', id: 'elf' }, { type: 'lineage', value: 'Wood Elf' }))).toBeNull()
  })

  it('wants a size from a Human', () => {
    expect(speciesError(run({ type: 'species', id: 'human' }))).not.toBeNull()
    expect(speciesError(run({ type: 'species', id: 'human' }, { type: 'size', value: 'Small' }))).toBeNull()
    expect(speciesError(run({ type: 'species', id: 'dwarf' }))).toBeNull()
  })

  it('checks the method that is in use', () => {
    expect(scoresError(initialState())).toBeNull()
    expect(scoresError(run({ type: 'method', method: 'pointbuy' }))).not.toBeNull()
  })

  it('wants the species skill as well as the class skills', () => {
    const state = run(
      { type: 'class', id: 'wizard' },
      { type: 'background', id: 'soldier' },
      { type: 'species', id: 'human' },
      { type: 'skills', picks: ['Arcana', 'History'] },
    )
    expect(skillsError(state)).not.toBeNull()
    expect(skillsError(reduce(state, { type: 'extraSkill', skill: 'Stealth' }))).toBeNull()
  })
})

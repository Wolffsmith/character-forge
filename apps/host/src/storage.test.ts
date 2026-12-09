import { beforeEach, describe, expect, it } from 'vitest'
import type { Character } from '@forge/contract'
import { deleteCharacter, loadCharacters, saveCharacter } from './storage'

const KEY = 'forge.characters.v1'

function character(id: string, name = 'Pip'): Character {
  return {
    id,
    system: 'mausritter',
    name,
    createdAt: '2026-12-01T10:00:00.000Z',
    sections: [{ title: 'Stats', rows: [{ label: 'STR', value: '9' }] }],
  }
}

beforeEach(() => {
  localStorage.clear()
})

describe('loadCharacters', () => {
  it('gives an empty list when nothing is stored', () => {
    expect(loadCharacters()).toEqual([])
  })

  it('gives an empty list when the stored text is not json', () => {
    localStorage.setItem(KEY, 'not json')
    expect(loadCharacters()).toEqual([])
  })

  it('keeps only the entries that look like characters', () => {
    const { sections: _sections, ...broken } = character('b')
    localStorage.setItem(KEY, JSON.stringify([character('a'), broken]))
    expect(loadCharacters()).toEqual([character('a')])
  })
})

describe('saveCharacter', () => {
  it('leaves one entry when the same id is saved twice', () => {
    saveCharacter(character('a'))
    saveCharacter(character('a', 'Pip the Bold'))
    const saved = loadCharacters()
    expect(saved).toHaveLength(1)
    expect(saved[0].name).toBe('Pip the Bold')
  })
})

describe('entries this version does not recognise', () => {
  const unknown = { id: 'x', system: 'starfinder', name: 'Zed', createdAt: '', sections: [] }

  it('survive a save', () => {
    localStorage.setItem(KEY, JSON.stringify([unknown]))
    saveCharacter(character('a'))
    expect(JSON.parse(localStorage.getItem(KEY) ?? '[]')).toEqual([unknown, character('a')])
  })

  it('survive a delete', () => {
    localStorage.setItem(KEY, JSON.stringify([unknown, character('a')]))
    deleteCharacter('a')
    expect(JSON.parse(localStorage.getItem(KEY) ?? '[]')).toEqual([unknown])
  })
})

describe('deleteCharacter', () => {
  it('removes the entry with that id', () => {
    saveCharacter(character('a'))
    saveCharacter(character('b'))
    deleteCharacter('a')
    expect(loadCharacters().map((c) => c.id)).toEqual(['b'])
  })
})

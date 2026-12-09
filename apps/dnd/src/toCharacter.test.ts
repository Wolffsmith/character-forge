import { describe, expect, it } from 'vitest'
import { initialState, reduce, type Action } from './state'
import { signed, toCharacter } from './toCharacter'

const actions: Action[] = [
  { type: 'class', id: 'fighter' },
  { type: 'background', id: 'soldier' },
  { type: 'bump', ability: 'str', amount: 2 },
  { type: 'bump', ability: 'con', amount: 1 },
  { type: 'species', id: 'human' },
  { type: 'size', value: 'Small' },
  { type: 'skills', picks: ['Insight', 'Perception'] },
  { type: 'extraSkill', skill: 'Stealth' },
  { type: 'name', value: '  Pip  ' },
]

function rows(title: string) {
  const character = toCharacter(actions.reduce(reduce, initialState()))
  const section = character.sections.find((s) => s.title === title)
  return Object.fromEntries((section?.rows ?? []).map((r) => [r.label, r.value]))
}

describe('toCharacter', () => {
  it('names the character and lists the five sections', () => {
    const character = toCharacter(actions.reduce(reduce, initialState()))
    expect(character.name).toBe('Pip')
    expect(character.system).toBe('dnd')
    expect(character.sections.map((s) => s.title)).toEqual([
      'Class and origin',
      'Ability scores',
      'Combat',
      'Saving throws',
      'Skills',
    ])
  })

  it('writes class and origin', () => {
    expect(rows('Class and origin')).toMatchObject({
      Class: 'Fighter',
      Background: 'Soldier',
      'Origin feat': 'Savage Attacker',
      Species: 'Human',
      Size: 'Small',
      Speed: '30 ft.',
    })
  })

  it('applies the background increases to the scores', () => {
    expect(rows('Ability scores')).toMatchObject({ Strength: '17 (+3)', Dexterity: '14 (+2)', Constitution: '14 (+2)' })
  })

  it('works out combat numbers', () => {
    expect(rows('Combat')).toMatchObject({
      'Hit Points': '12',
      'Armor Class': '12',
      Initiative: '+2',
      'Proficiency Bonus': '+2',
      'Passive Perception': '12',
    })
  })

  it('marks proficient saves and skills', () => {
    expect(rows('Saving throws')).toMatchObject({ Strength: '+5 (proficient)', Dexterity: '+2' })
    expect(rows('Skills')).toMatchObject({
      'Athletics (Str)': '+5 (proficient)',
      'Stealth (Dex)': '+4 (proficient)',
      'Arcana (Int)': '+1',
    })
  })
})

describe('signed', () => {
  it('always shows the sign', () => {
    expect(signed(3)).toBe('+3')
    expect(signed(0)).toBe('+0')
    expect(signed(-1)).toBe('-1')
  })
})

import { describe, expect, it } from 'vitest'
import { initialState, reducer, type Action } from './state'
import { toCharacter } from './toCharacter'

const humanFighter: Action[] = [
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

const dwarfRogue: Action[] = [
  { type: 'class', id: 'rogue' },
  { type: 'background', id: 'criminal' },
  { type: 'bump', ability: 'dex', amount: 2 },
  { type: 'bump', ability: 'con', amount: 1 },
  { type: 'species', id: 'dwarf' },
  { type: 'skills', picks: ['Acrobatics', 'Deception', 'Insight', 'Perception'] },
  { type: 'name', value: 'Dara' },
]

function build(actions: Action[]) {
  return toCharacter(actions.reduce(reducer, initialState))
}

function rows(character: ReturnType<typeof build>, title: string) {
  const section = character.sections.find((s) => s.title === title)
  return Object.fromEntries((section?.rows ?? []).map((r) => [r.label, r.value]))
}

describe('toCharacter', () => {
  const pip = build(humanFighter)

  it('names the character and lists the five sections', () => {
    expect(pip.name).toBe('Pip')
    expect(pip.system).toBe('dnd')
    expect(pip.sections.map((s) => s.title)).toEqual([
      'Class and origin',
      'Ability scores',
      'Combat',
      'Saving throws',
      'Skills',
    ])
  })

  it('writes class and origin', () => {
    expect(rows(pip, 'Class and origin')).toMatchObject({
      Class: 'Fighter',
      Background: 'Soldier',
      'Origin feat': 'Savage Attacker',
      Species: 'Human',
      Size: 'Small',
      Speed: '30 ft.',
    })
  })

  it('applies the background increases to the scores', () => {
    expect(rows(pip, 'Ability scores')).toMatchObject({
      Strength: '17 (+3)',
      Dexterity: '14 (+2)',
      Constitution: '14 (+2)',
    })
  })

  it('works out combat numbers', () => {
    expect(rows(pip, 'Combat')).toMatchObject({
      'Hit Points': '12',
      'Armor Class (unarmored)': '12',
      Initiative: '+2',
      'Proficiency Bonus': '+2',
      'Passive Perception': '12',
    })
  })

  it('marks proficient saves and skills', () => {
    expect(rows(pip, 'Saving throws')).toMatchObject({ Strength: '+5 (proficient)', Dexterity: '+2' })
    expect(rows(pip, 'Skills')).toMatchObject({
      'Athletics (Str)': '+5 (proficient)',
      'Stealth (Dex)': '+4 (proficient)',
      'Arcana (Int)': '+1',
    })
  })

  it('gives a Dwarf one extra hit point', () => {
    const fighter = humanFighter.filter((a) => a.type !== 'species' && a.type !== 'size' && a.type !== 'extraSkill')
    const dwarf = build([...fighter, { type: 'species', id: 'dwarf' }])
    expect(rows(dwarf, 'Combat')['Hit Points']).toBe('13')
  })

  it('adds the proficiency bonus to initiative for a Criminal (Alert)', () => {
    const combat = rows(build(dwarfRogue), 'Combat')
    expect(combat.Initiative).toBe('+5')
    expect(combat['Hit Points']).toBe('11')
  })
})

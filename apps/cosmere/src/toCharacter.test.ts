import { describe, expect, it } from 'vitest'
import type { Character, SheetRow } from '@forge/contract'
import { initialState, type State } from './state'
import { toCharacter } from './toCharacter'

const human: State = {
  ...initialState,
  ancestry: 'human',
  cultures: ['Alethi', 'Veden'],
  path: 'agent',
  attrs: { str: 2, spd: 3, int: 2, wil: 2, awa: 1, pre: 2 },
  ranks: { insight: 1, stealth: 2, lore: 1, survival: 1 },
  expertises: ['Engineering', 'History'],
  talent: 'warrior',
  kit: 'underworld',
  weapons: ['Knife', 'Sling'],
  marks: { underworld: 11 },
  purpose: 'Protect my crew',
  obstacle: 'Pride',
  goals: 'Escape the camp\n\nFind a patron',
  name: '  Kal  ',
}

function section(character: Character, title: string): SheetRow[] {
  const found = character.sections.find((s) => s.title === title)
  if (!found) throw new Error(`No section ${title}`)
  return found.rows
}

function value(rows: SheetRow[], label: string): string | undefined {
  return rows.find((r) => r.label === label)?.value
}

describe('toCharacter', () => {
  const character = toCharacter(human)

  it('names the sections in order', () => {
    expect(character.sections.map((s) => s.title)).toEqual([
      'Origins',
      'Attributes',
      'Defenses and resources',
      'Skills',
      'Talents and expertises',
      'Equipment',
      'Story',
    ])
  })

  it('stamps the character', () => {
    expect(character.system).toBe('cosmere')
    expect(character.name).toBe('Kal')
    expect(character.id).not.toBe('')
    expect(Number.isNaN(Date.parse(character.createdAt))).toBe(false)
  })

  it('lists origins', () => {
    const rows = section(character, 'Origins')
    expect(value(rows, 'Ancestry')).toBe('Human')
    expect(value(rows, 'Cultures')).toBe('Alethi, Veden')
    expect(value(rows, 'Starting path')).toBe('Agent')
    expect(value(rows, 'Level')).toBe('1')
  })

  it('formats attributes and their lookups in metric', () => {
    const rows = section(character, 'Attributes')
    expect(value(rows, 'Strength')).toBe('2')
    expect(value(rows, 'Lifting capacity')).toBe('100 kg')
    expect(value(rows, 'Movement rate')).toBe('9 m')
    expect(value(rows, 'Recovery die')).toBe('d6')
    expect(value(rows, 'Senses range')).toBe('3 m')
  })

  it('derives defenses and resources', () => {
    const rows = section(character, 'Defenses and resources')
    expect(value(rows, 'Physical defense')).toBe('15')
    expect(value(rows, 'Cognitive defense')).toBe('14')
    expect(value(rows, 'Spiritual defense')).toBe('13')
    expect(value(rows, 'Deflect')).toBe('1')
    expect(value(rows, 'Health')).toBe('12')
    expect(value(rows, 'Focus')).toBe('4')
    expect(value(rows, 'Investiture')).toBe('0')
  })

  it('shows every skill with a signed modifier', () => {
    const rows = section(character, 'Skills')
    expect(rows).toHaveLength(18)
    expect(value(rows, 'Stealth (Spd)')).toBe('+5 (2 ranks)')
    expect(value(rows, 'Insight (Awa)')).toBe('+2 (1 rank)')
    expect(value(rows, 'Athletics (Str)')).toBe('+2')
  })

  it('lists talents and expertises', () => {
    const rows = section(character, 'Talents and expertises')
    expect(value(rows, 'Key talent')).toBe('Opportunist')
    expect(value(rows, 'Second key talent')).toBe('Vigilant Stance (Warrior)')
    expect(value(rows, 'Cultural expertises')).toBe('Alethi, Veden')
    expect(value(rows, 'Expertises')).toBe('Engineering, History')
  })

  it('lists the kit', () => {
    const rows = section(character, 'Equipment')
    expect(value(rows, 'Kit')).toBe('Underworld Kit')
    expect(value(rows, 'Weapons')).toBe('Knife, Sling')
    expect(value(rows, 'Armor')).toBe('Leather armor (deflect 1)')
    expect(value(rows, 'Marks')).toBe('11')
  })

  it('splits goals into one row each and skips blank lines', () => {
    const rows = section(character, 'Story')
    expect(value(rows, 'Purpose')).toBe('Protect my crew')
    expect(value(rows, 'Obstacle')).toBe('Pride')
    expect(value(rows, 'Goal 1')).toBe('Escape the camp')
    expect(value(rows, 'Goal 2')).toBe('Find a patron')
    expect(value(rows, 'Goal 3')).toBeUndefined()
  })

  it('lists only as many typed expertises as Intellect allows', () => {
    const slim = toCharacter({
      ...human,
      attrs: { ...human.attrs, int: 1 },
      expertises: ['Engineering', 'History', 'Religion'],
    })
    const rows = section(slim, 'Talents and expertises')
    expect(value(rows, 'Expertises')).toBe('Engineering')
  })

  it('gives a singer Change Form and the chosen forms talent', () => {
    const singer = toCharacter({
      ...human,
      ancestry: 'singer',
      cultures: ['Listener'],
      talent: 'wisdom',
    })
    const rows = section(singer, 'Talents and expertises')
    expect(value(rows, 'Ancestry talent')).toBe('Change Form')
    expect(value(rows, 'Starting forms talent')).toBe('Forms of Wisdom')
    expect(value(rows, 'Second key talent')).toBeUndefined()
  })

  it('swaps a repeated kit expertise for the replacement', () => {
    const academic = toCharacter({
      ...human,
      kit: 'academic',
      weapons: ['Knife'],
      expertises: ['Literature'],
      kitExpertise: 'Religion',
    })
    const rows = section(academic, 'Talents and expertises')
    expect(value(rows, 'Kit expertise')).toBe('Religion')
  })

  it('omits the weapons row for a kit without any', () => {
    const prisoner = toCharacter({ ...human, kit: 'prisoner', weapons: [] })
    const rows = section(prisoner, 'Equipment')
    expect(value(rows, 'Weapons')).toBeUndefined()
    expect(value(rows, 'Armor')).toBe('None')
    expect(value(rows, 'Marks')).toBeUndefined()
  })
})

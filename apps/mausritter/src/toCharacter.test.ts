import { describe, expect, it } from 'vitest'
import { toCharacter } from './toCharacter'
import { initialState, reduce, type Action } from './rules/wizard'

function finished(...extra: Action[]) {
  const actions: Action[] = [
    { type: 'attrs', attrs: { str: 11, dex: 7, wil: 12 } },
    { type: 'vitals', hp: 3, pips: 6 },
    { type: 'weapon', id: 'medium' },
    { type: 'details', patch: { birthsign: 1, coatColor: 2, coatPattern: 2, detail: 63 } },
    { type: 'name', name: 'Pip' },
    ...extra,
  ]
  return actions.reduce(reduce, initialState)
}

function rows(character: ReturnType<typeof toCharacter>, title: string) {
  const section = character.sections.find((s) => s.title === title)
  return section ? section.rows.map((r) => [r.label, r.value]) : []
}

describe('toCharacter', () => {
  const character = toCharacter(finished())

  it('names the character for this system', () => {
    expect(character.system).toBe('mausritter')
    expect(character.name).toBe('Pip')
    expect(character.sections.map((s) => s.title)).toEqual(['Attributes', 'Background', 'Inventory', 'Details'])
  })

  it('shows attributes and background', () => {
    expect(rows(character, 'Attributes')).toEqual([
      ['STR', '11'],
      ['DEX', '7'],
      ['WIL', '12'],
    ])
    expect(rows(character, 'Background')).toEqual([
      ['Background', 'Merchant'],
      ['HP', '3'],
      ['Pips', '6'],
    ])
  })

  it('lists supplies, background items and the weapon', () => {
    expect(rows(character, 'Inventory')).toEqual([
      ['Supplies', 'Torches'],
      ['Supplies', 'Rations'],
      ['Background item', 'Hireling: Pack rat'],
      ['Background item', '20p IOU from a noblemouse'],
      ['Weapon', 'Medium (d6/d8)'],
    ])
  })

  it('lists extra items between the background items and the weapon', () => {
    const lowRolls = toCharacter(
      finished({ type: 'attrs', attrs: { str: 7, dex: 6, wil: 5 } }, { type: 'extraRoll', hp: 2, pips: 5 }),
    )
    const labels = rows(lowRolls, 'Inventory').map(([label]) => label)
    expect(labels).toEqual([
      'Supplies',
      'Supplies',
      'Background item',
      'Background item',
      'Extra item',
      'Extra item',
      'Weapon',
    ])
  })

  it('writes the details', () => {
    expect(rows(character, 'Details')).toEqual([
      ['Birthsign', 'Star'],
      ['Disposition', 'Brave / Reckless'],
      ['Coat', 'Black, brindle'],
      ['Physical detail', 'Tufted tail'],
    ])
  })

  it('refuses an unfinished wizard', () => {
    expect(() => toCharacter(initialState)).toThrow()
  })
})

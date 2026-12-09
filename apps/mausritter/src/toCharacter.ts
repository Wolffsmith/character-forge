import { newId, type Character, type SheetRow } from '@forge/contract'
import { birthsigns, coatColors, coatPatterns, physicalDetails } from './data/details'
import { findWeapon } from './data/weapons'
import { backgroundFor } from './rules/background'
import { attrsOf, extraNames, type State } from './rules/wizard'

function row(label: string, value: string): SheetRow {
  return { label, value }
}

export function toCharacter(state: State): Character {
  const { hp, pips, weapon, birthsign, coatColor, coatPattern, detail } = state
  const attrs = attrsOf(state)
  if (
    !attrs ||
    hp === null ||
    pips === null ||
    !weapon ||
    birthsign === null ||
    coatColor === null ||
    coatPattern === null ||
    detail === null
  ) {
    throw new Error('The character is not finished')
  }

  const background = backgroundFor(hp, pips)
  const sign = birthsigns[birthsign - 1]
  const chosen = findWeapon(weapon)
  if (!chosen) throw new Error(`Unknown weapon: ${weapon}`)

  return {
    id: newId(),
    system: 'mausritter',
    name: state.name.trim(),
    createdAt: new Date().toISOString(),
    sections: [
      {
        title: 'Attributes',
        rows: [row('STR', String(attrs.str)), row('DEX', String(attrs.dex)), row('WIL', String(attrs.wil))],
      },
      {
        title: 'Background',
        rows: [row('Background', background.name), row('HP', String(hp)), row('Pips', String(pips))],
      },
      {
        title: 'Inventory',
        rows: [
          row('Supplies', 'Torches'),
          row('Supplies', 'Rations'),
          row('Background item', background.itemA),
          row('Background item', background.itemB),
          ...extraNames(state).map((item) => row('Extra item', item)),
          row('Weapon', `${chosen.name} (${chosen.damage})`),
        ],
      },
      {
        title: 'Details',
        rows: [
          row('Birthsign', sign.name),
          row('Disposition', sign.disposition),
          row('Coat', `${coatColors[coatColor - 1]}, ${coatPatterns[coatPattern - 1].toLowerCase()}`),
          row('Physical detail', physicalDetails[detail]),
        ],
      },
    ],
  }
}

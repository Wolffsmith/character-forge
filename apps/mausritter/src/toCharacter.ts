import { newId, type Character, type SheetRow } from '@forge/contract'
import { BIRTHSIGNS, COAT_COLOURS, COAT_PATTERNS, PHYSICAL_DETAILS } from './data/details'
import { weaponById } from './data/weapons'
import { backgroundFor } from './rules/background'
import { attrsOf, extraNames } from './rules/extras'
import type { State } from './state'

const row = (label: string, value: string): SheetRow => ({ label, value })

export function toCharacter(state: State): Character {
  const { hp, pips, weapon, birthsign, coatColour, coatPattern, detail } = state
  const attrs = attrsOf(state)
  if (
    !attrs ||
    hp === null ||
    pips === null ||
    !weapon ||
    birthsign === null ||
    coatColour === null ||
    coatPattern === null ||
    detail === null
  ) {
    throw new Error('The character is not finished')
  }

  const background = backgroundFor(hp, pips)
  const sign = BIRTHSIGNS[birthsign - 1]
  const chosen = weaponById(weapon)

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
          row('Coat', `${COAT_COLOURS[coatColour - 1]}, ${COAT_PATTERNS[coatPattern - 1].toLowerCase()}`),
          row('Physical detail', PHYSICAL_DETAILS[detail]),
        ],
      },
    ],
  }
}

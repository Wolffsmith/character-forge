export type AttrId = 'str' | 'spd' | 'int' | 'wil' | 'awa' | 'pre'

export type Attrs = Record<AttrId, number>

export type Attribute = { id: AttrId; name: string; short: string }

export const ATTRIBUTES: Attribute[] = [
  { id: 'str', name: 'Strength', short: 'Str' },
  { id: 'spd', name: 'Speed', short: 'Spd' },
  { id: 'int', name: 'Intellect', short: 'Int' },
  { id: 'wil', name: 'Willpower', short: 'Wil' },
  { id: 'awa', name: 'Awareness', short: 'Awa' },
  { id: 'pre', name: 'Presence', short: 'Pre' },
]

export const NO_ATTRIBUTES: Attrs = { str: 0, spd: 0, int: 0, wil: 0, awa: 0, pre: 0 }

export function attributeShort(id: AttrId): string {
  return ATTRIBUTES.find((a) => a.id === id)?.short ?? id
}

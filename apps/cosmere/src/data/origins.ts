export type AncestryId = 'human' | 'singer'

export const ANCESTRIES: { id: AncestryId; name: string; hint: string }[] = [
  { id: 'human', name: 'Human', hint: 'A second key talent' },
  { id: 'singer', name: 'Singer', hint: 'Change Form' },
]

export function ancestryById(id: AncestryId) {
  const ancestry = ANCESTRIES.find((a) => a.id === id)
  if (!ancestry) throw new Error(`Unknown ancestry ${id}`)
  return ancestry
}

export const LISTENER = 'Listener'

export const CULTURES = [
  'Alethi',
  'Azish',
  'Herdazian',
  'Iriali',
  'Kharbranthian',
  LISTENER,
  'Natan',
  'Reshi',
  'Shin',
  'Thaylen',
  'Unkalaki',
  'Veden',
  'Wayfarer',
]

export const CULTURES_PER_CHARACTER = 2

export const CHANGE_FORM = 'Change Form'

export type FormsTalent = { id: string; name: string; forms: [string, string] }

export const FORMS_TALENTS: FormsTalent[] = [
  { id: 'finesse', name: 'Forms of Finesse', forms: ['Artform', 'Nimbleform'] },
  { id: 'resolve', name: 'Forms of Resolve', forms: ['Warform', 'Workform'] },
  { id: 'wisdom', name: 'Forms of Wisdom', forms: ['Mediationform', 'Scholarform'] },
]

export function formsTalentById(id: string): FormsTalent {
  const talent = FORMS_TALENTS.find((t) => t.id === id)
  if (!talent) throw new Error(`Unknown forms talent ${id}`)
  return talent
}

export const EXPERTISE_IDEAS = [
  'Animal Care',
  'Armor Crafting',
  'Engineering',
  'Equipment Crafting',
  'High Society',
  'History',
  'Horsemanship',
  'Improvised Weapons',
  'Leather Armor',
  'Military Life',
  'Military Strategy',
  'Religion',
  'Shortbow',
  'Underworld',
  'Unarmed Attacks',
  'Weapon Crafting',
]

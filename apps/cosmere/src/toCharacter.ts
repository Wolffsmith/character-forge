import { newId, type Character, type SheetRow, type SheetSection } from '@forge/contract'
import { ATTRIBUTES, attributeShort } from './data/attributes'
import { kitById } from './data/kits'
import { ANCESTRIES, CHANGE_FORM, formsTalentById } from './data/origins'
import { PATHS, pathById } from './data/paths'
import { SKILL_GROUPS } from './data/skills'
import { derive } from './rules/attributes'
import { kitExpertiseName } from './rules/kit'
import { skillModifier } from './rules/skills'
import { liftingKg, movementM, recoveryDie, sensesM } from './rules/tables'
import type { State } from './state'

const row = (label: string, value: string): SheetRow => ({ label, value })

const signed = (n: number) => (n < 0 ? `${n}` : `+${n}`)

function nonBlank(items: string[]): string[] {
  return items.map((item) => item.trim()).filter(Boolean)
}

function origins(s: State, ancestry: string): SheetSection {
  return {
    title: 'Origins',
    rows: [
      row('Ancestry', ancestry),
      row('Cultures', s.cultures.join(', ')),
      row('Starting path', s.path ? pathById(s.path).name : ''),
      row('Level', '1'),
    ],
  }
}

function attributes(s: State): SheetSection {
  const a = s.attrs
  return {
    title: 'Attributes',
    rows: [
      ...ATTRIBUTES.map((attr) => row(attr.name, String(a[attr.id]))),
      row('Lifting capacity', `${liftingKg(a.str)} kg`),
      row('Movement rate', `${movementM(a.spd)} m`),
      row('Recovery die', recoveryDie(a.wil)),
      row('Senses range', `${sensesM(a.awa)} m`),
    ],
  }
}

function defences(s: State, deflect: number): SheetSection {
  const d = derive(s.attrs)
  return {
    title: 'Defences and resources',
    rows: [
      row('Physical defence', String(d.physical)),
      row('Cognitive defence', String(d.cognitive)),
      row('Spiritual defence', String(d.spiritual)),
      row('Deflect', String(deflect)),
      row('Health', String(d.health)),
      row('Focus', String(d.focus)),
      row('Investiture', '0'),
    ],
  }
}

function skills(s: State): SheetSection {
  const rows = SKILL_GROUPS.flatMap((group) => group.skills).map((skill) => {
    const ranks = s.ranks[skill.id] ?? 0
    const modifier = signed(skillModifier(ranks, s.attrs[skill.attr]))
    const detail = ranks > 0 ? ` (${ranks} ${ranks === 1 ? 'rank' : 'ranks'})` : ''
    return row(`${skill.name} (${attributeShort(skill.attr)})`, modifier + detail)
  })
  return { title: 'Skills', rows }
}

function talentRows(s: State): SheetRow[] {
  const path = s.path ? pathById(s.path) : null
  const rows = [row('Key talent', path?.keyTalent ?? '')]

  if (s.ancestry === 'singer') {
    rows.push(row('Ancestry talent', CHANGE_FORM))
    const forms = s.talent ? formsTalentById(s.talent) : undefined
    if (forms) rows.push(row('Starting forms talent', forms.name))
  } else {
    const other = PATHS.find((p) => p.id === s.talent)
    if (other) rows.push(row('Second key talent', `${other.keyTalent} (${other.name})`))
  }
  return rows
}

function expertiseRows(s: State): SheetRow[] {
  const chosen = nonBlank(s.expertises)
  const fromKit = kitExpertiseName(s)
  const rows = [row('Cultural expertises', s.cultures.join(', '))]
  if (chosen.length > 0) rows.push(row('Expertises', chosen.join(', ')))
  if (fromKit) rows.push(row('Kit expertise', fromKit))
  return rows
}

function equipment(s: State): SheetSection {
  const kit = s.kit ? kitById(s.kit) : null
  const rows = [row('Kit', kit?.name ?? '')]
  if (kit) {
    if (s.weapons.length > 0) rows.push(row('Weapons', s.weapons.join(', ')))
    rows.push(row('Armour', kit.armor ? `${kit.armor} (deflect ${kit.deflect})` : 'None'))
    rows.push(row('Gear', kit.gear.join(', ')))
    if (kit.marks && s.marks !== null) rows.push(row('Marks', String(s.marks)))
    if (kit.connection) rows.push(row('Connection', kit.connection))
  }
  return { title: 'Equipment', rows }
}

function story(s: State): SheetSection {
  const goals = nonBlank(s.goals.split('\n'))
  return {
    title: 'Story',
    rows: [
      row('Purpose', s.purpose.trim()),
      row('Obstacle', s.obstacle.trim()),
      ...goals.map((goal, i) => row(`Goal ${i + 1}`, goal)),
    ],
  }
}

export function toCharacter(s: State): Character {
  if (!s.ancestry || !s.path || !s.kit) throw new Error('The character is not finished')

  const ancestry = ANCESTRIES.find((a) => a.id === s.ancestry)?.name ?? ''
  const kit = kitById(s.kit)

  return {
    id: newId(),
    system: 'cosmere',
    name: s.name.trim(),
    createdAt: new Date().toISOString(),
    sections: [
      origins(s, ancestry),
      attributes(s),
      defences(s, kit.deflect),
      skills(s),
      { title: 'Talents and expertises', rows: [...talentRows(s), ...expertiseRows(s)] },
      equipment(s),
      story(s),
    ],
  }
}

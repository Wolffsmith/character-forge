import type { Character, SheetRow, SheetSection } from '@forge/contract'
import { newId } from '@forge/contract'
import { ABILITIES, abilityShort } from './data/abilities'
import { findBackground } from './data/backgrounds'
import { findClass } from './data/classes'
import { SKILLS } from './data/skills'
import { findSpecies, speciesSpeed } from './data/species'
import { modifier } from './rules/abilities'
import { derive, hitPoints, PROFICIENCY_BONUS } from './rules/derive'
import { finalScores } from './state'
import type { State } from './types'

export function signed(n: number): string {
  return n < 0 ? `${n}` : `+${n}`
}

function withMark(bonus: number, proficient: boolean): string {
  return proficient ? `${signed(bonus)} (proficient)` : signed(bonus)
}

export function toCharacter(state: State): Character {
  const cls = findClass(state.classId)
  const background = findBackground(state.backgroundId)
  const species = findSpecies(state.speciesId)
  if (!cls || !background || !species) throw new Error('The character is not finished yet')

  const scores = finalScores(state)
  const extra = state.extraSkill ? [state.extraSkill] : []
  const proficient = [...background.skills, ...state.skills, ...extra]
  const numbers = derive({ classId: cls.id, scores, skills: proficient })

  const origin: SheetRow[] = [
    { label: 'Class', value: cls.name },
    { label: 'Level', value: '1' },
    { label: 'Background', value: background.name },
    { label: 'Origin feat', value: background.feat },
    { label: 'Species', value: species.name },
  ]
  if (species.lineage && state.lineage) origin.push({ label: species.lineage.label, value: state.lineage })
  origin.push(
    { label: 'Size', value: state.size ?? species.sizes[0] },
    { label: 'Speed', value: `${speciesSpeed(species, state.lineage)} ft.` },
  )

  const sections: SheetSection[] = [
    { title: 'Class and origin', rows: origin },
    {
      title: 'Ability scores',
      rows: ABILITIES.map((a) => ({
        label: a.name,
        value: `${scores[a.id]} (${signed(modifier(scores[a.id]))})`,
      })),
    },
    {
      title: 'Combat',
      rows: [
        { label: 'Hit Points', value: `${hitPoints(cls.hitDie, scores.con)}` },
        { label: 'Hit Die', value: `d${cls.hitDie}` },
        { label: 'Armor Class', value: `${numbers.ac}` },
        { label: 'Initiative', value: signed(modifier(scores.dex)) },
        { label: 'Proficiency Bonus', value: signed(PROFICIENCY_BONUS) },
        { label: 'Passive Perception', value: `${numbers.passivePerception}` },
      ],
    },
    {
      title: 'Saving throws',
      rows: ABILITIES.map((a) => ({
        label: a.name,
        value: withMark(numbers.saves[a.id], cls.saves.includes(a.id)),
      })),
    },
    {
      title: 'Skills',
      rows: SKILLS.map((skill) => ({
        label: `${skill.name} (${abilityShort(skill.ability)})`,
        value: withMark(numbers.skills[skill.name], proficient.includes(skill.name)),
      })),
    },
  ]

  return {
    id: newId(),
    system: 'dnd',
    name: state.name.trim(),
    createdAt: new Date().toISOString(),
    sections,
  }
}

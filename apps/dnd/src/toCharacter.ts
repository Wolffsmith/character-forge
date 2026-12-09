import { newId, signed, type Character, type SheetRow, type SheetSection } from '@forge/contract'
import { ABILITIES, abilityById } from './data/abilities'
import { backgroundById } from './data/backgrounds'
import { classById } from './data/classes'
import { SKILLS } from './data/skills'
import { speciesById, speciesSpeed } from './data/species'
import { modifier } from './rules/abilities'
import { derive, hitPoints, PROFICIENCY_BONUS } from './rules/derive'
import { finalScores, type State } from './state'

const row = (label: string, value: string): SheetRow => ({ label, value })

function withMark(bonus: number, proficient: boolean): string {
  return proficient ? `${signed(bonus)} (proficient)` : signed(bonus)
}

export function sheetSections(state: State): SheetSection[] {
  if (!state.classId || !state.backgroundId || !state.speciesId) {
    throw new Error('The character is not finished yet')
  }
  const cls = classById(state.classId)
  const background = backgroundById(state.backgroundId)
  const species = speciesById(state.speciesId)

  const scores = finalScores(state)
  const extra = state.extraSkill ? [state.extraSkill] : []
  const proficient = [...background.skills, ...state.skills, ...extra]
  const numbers = derive({ classId: cls.id, scores, skills: proficient, feat: background.feat })

  const origin = [
    row('Class', cls.name),
    row('Level', '1'),
    row('Background', background.name),
    row('Origin feat', background.feat),
    row('Species', species.name),
  ]
  if (species.lineage && state.lineage) origin.push(row(species.lineage.label, state.lineage))
  origin.push(
    row('Size', state.size ?? species.sizes[0]),
    row('Speed', `${speciesSpeed(species, state.lineage)} ft.`),
  )

  return [
    { title: 'Class and origin', rows: origin },
    {
      title: 'Ability scores',
      rows: ABILITIES.map((a) => row(a.name, `${scores[a.id]} (${signed(modifier(scores[a.id]))})`)),
    },
    {
      title: 'Combat',
      rows: [
        row('Hit Points', String(hitPoints(cls.hitDie, scores.con, species.hpBonus))),
        row('Hit Die', `d${cls.hitDie}`),
        row('Armor Class (unarmored)', String(numbers.ac)),
        row('Initiative', signed(numbers.initiative)),
        row('Proficiency Bonus', signed(PROFICIENCY_BONUS)),
        row('Passive Perception', String(numbers.passivePerception)),
      ],
    },
    {
      title: 'Saving throws',
      rows: ABILITIES.map((a) => row(a.name, withMark(numbers.saves[a.id], cls.saves.includes(a.id)))),
    },
    {
      title: 'Skills',
      rows: SKILLS.map((skill) =>
        row(
          `${skill.name} (${abilityById(skill.ability).short})`,
          withMark(numbers.skills[skill.name], proficient.includes(skill.name)),
        ),
      ),
    },
  ]
}

export function toCharacter(state: State): Character {
  return {
    id: newId(),
    system: 'dnd',
    name: state.name.trim(),
    createdAt: new Date().toISOString(),
    sections: sheetSections(state),
  }
}

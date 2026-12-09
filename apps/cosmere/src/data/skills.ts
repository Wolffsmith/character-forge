import type { AttrId } from './attributes'

export type SkillId =
  | 'agility'
  | 'athletics'
  | 'heavyWeaponry'
  | 'lightWeaponry'
  | 'stealth'
  | 'thievery'
  | 'crafting'
  | 'deduction'
  | 'discipline'
  | 'intimidation'
  | 'lore'
  | 'medicine'
  | 'deception'
  | 'insight'
  | 'leadership'
  | 'perception'
  | 'persuasion'
  | 'survival'

export type Skill = { id: SkillId; name: string; attr: AttrId }

export type SkillGroup = { title: string; skills: Skill[] }

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Physical',
    skills: [
      { id: 'agility', name: 'Agility', attr: 'spd' },
      { id: 'athletics', name: 'Athletics', attr: 'str' },
      { id: 'heavyWeaponry', name: 'Heavy Weaponry', attr: 'str' },
      { id: 'lightWeaponry', name: 'Light Weaponry', attr: 'spd' },
      { id: 'stealth', name: 'Stealth', attr: 'spd' },
      { id: 'thievery', name: 'Thievery', attr: 'spd' },
    ],
  },
  {
    title: 'Cognitive',
    skills: [
      { id: 'crafting', name: 'Crafting', attr: 'int' },
      { id: 'deduction', name: 'Deduction', attr: 'int' },
      { id: 'discipline', name: 'Discipline', attr: 'wil' },
      { id: 'intimidation', name: 'Intimidation', attr: 'wil' },
      { id: 'lore', name: 'Lore', attr: 'int' },
      { id: 'medicine', name: 'Medicine', attr: 'int' },
    ],
  },
  {
    title: 'Spiritual',
    skills: [
      { id: 'deception', name: 'Deception', attr: 'pre' },
      { id: 'insight', name: 'Insight', attr: 'awa' },
      { id: 'leadership', name: 'Leadership', attr: 'pre' },
      { id: 'perception', name: 'Perception', attr: 'awa' },
      { id: 'persuasion', name: 'Persuasion', attr: 'pre' },
      { id: 'survival', name: 'Survival', attr: 'awa' },
    ],
  },
]

export const SKILLS: Skill[] = SKILL_GROUPS.flatMap((group) => group.skills)

export function skillById(id: SkillId): Skill {
  const skill = SKILLS.find((s) => s.id === id)
  if (!skill) throw new Error(`Unknown skill ${id}`)
  return skill
}

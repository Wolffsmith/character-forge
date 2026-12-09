import { classById } from '../data/classes'
import { SKILL_NAMES } from '../data/skills'

// The extra skills (a species trait) may come from extraPool; the rest must come from the class list.
export function skillChoiceError(
  picked: string[],
  classId: string,
  backgroundSkills: string[],
  extra: number,
  extraPool: string[] = SKILL_NAMES,
): string | null {
  if (!classId) return 'Choose a class first'
  const cls = classById(classId)

  if (new Set(picked).size !== picked.length) return 'Each skill can only be picked once'
  const taken = picked.find((skill) => backgroundSkills.includes(skill))
  if (taken) return `${taken} already comes from your background`

  const pool = extra > 0 ? extraPool : []
  const offList = picked.find((skill) => !cls.skills.includes(skill) && !pool.includes(skill))
  if (offList) return `${offList} is not on the ${cls.name} skill list`

  const classOnly = picked.filter((skill) => cls.skills.includes(skill) && !pool.includes(skill))
  const poolOnly = picked.filter((skill) => !cls.skills.includes(skill) && pool.includes(skill))
  if (classOnly.length > cls.skillCount || poolOnly.length > extra) {
    return 'Too many skills from outside the class list'
  }

  const wanted = cls.skillCount + extra
  if (picked.length !== wanted) return `Pick ${wanted} skills`
  return null
}

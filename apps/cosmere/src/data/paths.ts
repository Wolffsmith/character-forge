import type { SkillId } from './skills'

export type PathId = 'agent' | 'envoy' | 'hunter' | 'leader' | 'scholar' | 'warrior'

export type Path = { id: PathId; name: string; skill: SkillId; keyTalent: string }

export const PATHS: Path[] = [
  { id: 'agent', name: 'Agent', skill: 'insight', keyTalent: 'Opportunist' },
  { id: 'envoy', name: 'Envoy', skill: 'discipline', keyTalent: 'Rousing Presence' },
  { id: 'hunter', name: 'Hunter', skill: 'perception', keyTalent: 'Seek Quarry' },
  { id: 'leader', name: 'Leader', skill: 'leadership', keyTalent: 'Decisive Command' },
  { id: 'scholar', name: 'Scholar', skill: 'lore', keyTalent: 'Erudition' },
  { id: 'warrior', name: 'Warrior', skill: 'athletics', keyTalent: 'Vigilant Stance' },
]

export function pathById(id: PathId): Path {
  const path = PATHS.find((p) => p.id === id)
  if (!path) throw new Error(`Unknown path ${id}`)
  return path
}

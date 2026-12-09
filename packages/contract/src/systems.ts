const IDS = ['dnd', 'cosmere', 'mausritter'] as const

export type SystemId = (typeof IDS)[number]

export const SYSTEM_IDS: SystemId[] = [...IDS]

export const SYSTEM_NAMES: Record<SystemId, string> = {
  dnd: 'Dungeons & Dragons',
  cosmere: 'Cosmere RPG',
  mausritter: 'Mausritter',
}

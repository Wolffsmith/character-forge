const IDS = ['dnd', 'cosmere', 'mausritter'] as const

export type SystemId = (typeof IDS)[number]

export const SYSTEM_IDS: SystemId[] = [...IDS]

export const SYSTEM_NAMES: Record<SystemId, string> = {
  dnd: 'Fifth Edition (SRD 5.2)',
  cosmere: 'Cosmere RPG',
  mausritter: 'Mausritter',
}

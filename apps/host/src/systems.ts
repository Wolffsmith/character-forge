import { SYSTEM_NAMES, type BuilderProps, type SystemId } from '@forge/contract'
import type { ComponentType } from 'react'

export type SystemInfo = {
  id: SystemId
  label: string
  tagline: string
  load: () => Promise<{ default: ComponentType<BuilderProps> }>
}

export const SYSTEMS: SystemInfo[] = [
  {
    id: 'dnd',
    label: SYSTEM_NAMES.dnd,
    tagline: 'Class, background, species and scores at level 1.',
    load: () => import('dnd/Builder'),
  },
  {
    id: 'cosmere',
    label: SYSTEM_NAMES.cosmere,
    tagline: 'Origins, path, attributes, skills, talent and kit.',
    load: () => import('cosmere/Builder'),
  },
  {
    id: 'mausritter',
    label: SYSTEM_NAMES.mausritter,
    tagline: 'Attributes, background, gear and details for a new mouse.',
    load: () => import('mausritter/Builder'),
  },
]

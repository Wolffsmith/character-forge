import type { BuilderProps, SystemId } from '@forge/contract'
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
    label: 'Dungeons & Dragons',
    tagline: 'Classic heroic fantasy with classes, races and the d20.',
    load: () => import('dnd/Builder'),
  },
  {
    id: 'cosmere',
    label: 'Cosmere RPG',
    tagline: 'Adventure on Roshar, with Surges and Orders of the Radiants.',
    load: () => import('cosmere/Builder'),
  },
  {
    id: 'mausritter',
    label: 'Mausritter',
    tagline: 'Tiny mouse adventurers in a dangerous meadow.',
    load: () => import('mausritter/Builder'),
  },
]

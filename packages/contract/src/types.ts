export type SystemId = 'dnd' | 'cosmere' | 'mausritter'

export type SheetRow = { label: string; value: string }

export type SheetSection = { title: string; rows: SheetRow[] }

export type Character = {
  id: string
  system: SystemId
  name: string
  createdAt: string
  sections: SheetSection[]
}

export type BuilderProps = {
  onComplete: (character: Character) => void
  onCancel: () => void
}

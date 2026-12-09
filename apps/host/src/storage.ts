import type { Character, SheetSection, SystemId } from '@forge/contract'

const KEY = 'forge.characters.v1'
const SYSTEMS: SystemId[] = ['dnd', 'cosmere', 'mausritter']

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isSection(value: unknown): value is SheetSection {
  if (!isRecord(value) || typeof value.title !== 'string' || !Array.isArray(value.rows)) return false
  return value.rows.every(
    (row) => isRecord(row) && typeof row.label === 'string' && typeof row.value === 'string',
  )
}

function isCharacter(value: unknown): value is Character {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.system === 'string' &&
    SYSTEMS.includes(value.system as SystemId) &&
    typeof value.name === 'string' &&
    typeof value.createdAt === 'string' &&
    Array.isArray(value.sections) &&
    value.sections.every(isSection)
  )
}

export function loadCharacters(): Character[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed.filter(isCharacter) : []
  } catch {
    return []
  }
}

function write(characters: Character[]): void {
  localStorage.setItem(KEY, JSON.stringify(characters))
}

export function saveCharacter(character: Character): void {
  const others = loadCharacters().filter((c) => c.id !== character.id)
  write([...others, character])
}

export function deleteCharacter(id: string): void {
  write(loadCharacters().filter((c) => c.id !== id))
}

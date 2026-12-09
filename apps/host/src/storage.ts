import { SYSTEM_IDS, type Character, type SheetSection, type SystemId } from '@forge/contract'

const KEY = 'forge.characters.v1'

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
    SYSTEM_IDS.includes(value.system as SystemId) &&
    typeof value.name === 'string' &&
    typeof value.createdAt === 'string' &&
    Array.isArray(value.sections) &&
    value.sections.every(isSection)
  )
}

// Entries this version does not recognise stay in storage, so writing never drops them.
function readEntries(): unknown[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function write(entries: unknown[]): void {
  localStorage.setItem(KEY, JSON.stringify(entries))
}

function withoutId(entries: unknown[], id: string): unknown[] {
  return entries.filter((entry) => !(isCharacter(entry) && entry.id === id))
}

export function loadCharacters(): Character[] {
  return readEntries().filter(isCharacter)
}

export function saveCharacter(character: Character): void {
  write([...withoutId(readEntries(), character.id), character])
}

export function deleteCharacter(id: string): void {
  write(withoutId(readEntries(), id))
}

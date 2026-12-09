import { SYSTEM_NAMES, type Character } from '@forge/contract'
import { SheetSection } from './SheetSection'

function formatDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' })
}

export function Sheet({ character }: { character: Character }) {
  const created = formatDate(character.createdAt)
  return (
    <article className="sheet">
      <header className="sheet-header">
        <h2 className="sheet-name">{character.name}</h2>
        <p className="sheet-meta">
          {SYSTEM_NAMES[character.system]}
          {created && ` · ${created}`}
        </p>
      </header>
      {character.sections.map((section) => (
        <SheetSection key={section.title} section={section} />
      ))}
    </article>
  )
}

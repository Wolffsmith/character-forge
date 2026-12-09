import type { Character, SystemId } from '@forge/contract'

const SYSTEM_NAMES: Record<SystemId, string> = {
  dnd: 'Dungeons & Dragons',
  cosmere: 'Cosmere RPG',
  mausritter: 'Mausritter',
}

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
        <section className="sheet-section" key={section.title}>
          <h3 className="sheet-section-title">{section.title}</h3>
          <dl className="sheet-rows">
            {section.rows.map((row, index) => (
              <div className="sheet-row" key={`${row.label}-${index}`}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </article>
  )
}

import { SYSTEM_NAMES, type Character } from '@forge/contract'
import { Button } from '@forge/ui'
import { SYSTEMS } from './systems'
import type { SystemInfo } from './systems'

type HomeProps = {
  characters: Character[]
  onStart: (system: SystemInfo) => void
  onOpen: (character: Character) => void
  onDelete: (character: Character) => void
}

export function Home({ characters, onStart, onOpen, onDelete }: HomeProps) {
  return (
    <>
      <section aria-labelledby="new-heading">
        <h2 id="new-heading">Start a character</h2>
        <ul className="system-cards">
          {SYSTEMS.map((system) => (
            <li key={system.id}>
              <button type="button" className="system-card" onClick={() => onStart(system)}>
                <span className="system-card-label">{system.label}</span>
                <span className="system-card-tagline">{system.tagline}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="saved-heading">
        <h2 id="saved-heading">Saved characters</h2>
        {characters.length === 0 ? (
          <p className="muted">Nobody here yet. Pick a system above to build your first character.</p>
        ) : (
          <ul className="saved-list">
            {[...characters].reverse().map((character) => (
              <li key={character.id} className="saved-item">
                <span className="saved-name">{character.name}</span>
                <span className="saved-system muted">
                  {SYSTEM_NAMES[character.system]}
                </span>
                <Button
                  variant="ghost"
                  aria-label={`Open ${character.name}`}
                  onClick={() => onOpen(character)}
                >
                  Open
                </Button>
                <Button
                  variant="ghost"
                  aria-label={`Delete ${character.name}`}
                  onClick={() => onDelete(character)}
                >
                  Delete
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}

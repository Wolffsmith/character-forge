import { useRef, useState } from 'react'
import type { Character } from '@forge/contract'
import { Button, Sheet } from '@forge/ui'
import { Home } from './Home'
import { RemoteBoundary } from './RemoteBoundary'
import { deleteCharacter, loadCharacters, saveCharacter } from './storage'
import type { SystemInfo } from './systems'
import './host.css'

type View =
  | { kind: 'home' }
  | { kind: 'build'; system: SystemInfo }
  | { kind: 'sheet'; character: Character }

export default function App() {
  const [view, setView] = useState<View>({ kind: 'home' })
  const [characters, setCharacters] = useState(loadCharacters)
  const [saveFailed, setSaveFailed] = useState(false)
  const building = useRef(false)

  function startBuilding(system: SystemInfo) {
    building.current = true
    setSaveFailed(false)
    setView({ kind: 'build', system })
  }

  function goHome() {
    building.current = false
    setView({ kind: 'home' })
  }

  function finish(character: Character) {
    if (!building.current) return
    building.current = false
    try {
      saveCharacter(character)
      setSaveFailed(false)
    } catch {
      setSaveFailed(true)
    }
    setCharacters(loadCharacters())
    setView({ kind: 'sheet', character })
  }

  function remove(character: Character) {
    if (!window.confirm(`Delete ${character.name}? This cannot be undone.`)) return
    deleteCharacter(character.id)
    setCharacters(loadCharacters())
  }

  return (
    <main className="page">
      <h1 className="app-title">Character Forge</h1>

      {view.kind === 'home' && (
        <Home
          characters={characters}
          onStart={startBuilding}
          onOpen={(character) => setView({ kind: 'sheet', character })}
          onDelete={remove}
        />
      )}

      {view.kind === 'build' && (
        <RemoteBoundary
          key={view.system.id}
          load={view.system.load}
          label={view.system.label}
          builderProps={{ onComplete: finish, onCancel: goHome }}
        />
      )}

      {view.kind === 'sheet' && (
        <>
          {saveFailed && (
            <p className="notice" role="alert">
              This character could not be saved in your browser, so it will be gone when you leave.
            </p>
          )}
          <Sheet character={view.character} />
          <div className="sheet-actions">
            <Button variant="ghost" onClick={goHome}>
              Back to characters
            </Button>
          </div>
        </>
      )}
    </main>
  )
}

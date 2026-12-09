import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import type { Character } from '@forge/contract'
import { Sheet } from '@forge/ui'
import Builder from './Builder'

function Harness() {
  const [character, setCharacter] = useState<Character | null>(null)
  const [attempt, setAttempt] = useState(0)

  function restart() {
    setCharacter(null)
    setAttempt((n) => n + 1)
  }

  return (
    <main className="page">
      <Builder key={attempt} onComplete={setCharacter} onCancel={restart} />
      {character && <Sheet character={character} />}
    </main>
  )
}

const root = document.getElementById('root')
if (root) {
  createRoot(root).render(
    <StrictMode>
      <Harness />
    </StrictMode>,
  )
}

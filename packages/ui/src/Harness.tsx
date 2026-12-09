import { useState, type ComponentType } from 'react'
import type { BuilderProps, Character } from '@forge/contract'
import { Sheet } from './Sheet'
import './base.css'

type HarnessProps = {
  title: string
  Builder: ComponentType<BuilderProps>
}

export function Harness({ title, Builder }: HarnessProps) {
  const [character, setCharacter] = useState<Character | null>(null)
  const [attempt, setAttempt] = useState(0)

  function restart() {
    setCharacter(null)
    setAttempt((n) => n + 1)
  }

  return (
    <main className="page">
      <h1 className="harness-title">{title}</h1>
      <Builder key={attempt} onComplete={setCharacter} onCancel={restart} />
      {character && <Sheet character={character} />}
    </main>
  )
}

import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Button, ChoiceGrid, Field, NumberStepper } from './kit'

const OPTIONS = [
  { id: 'a', label: 'First', hint: 'A hint line' },
  { id: 'b', label: 'Second', hint: 'Another hint' },
  { id: 'c', label: 'Third' },
]

function Preview() {
  const [picked, setPicked] = useState<string[]>([])
  const [amount, setAmount] = useState(1)

  return (
    <main className="page">
      <h1>UI kit</h1>
      <Field label="Name" hint="A plain input inside a field">
        <input type="text" />
      </Field>
      <Field label="Pick one">
        <ChoiceGrid options={OPTIONS} selected={picked} max={1} onChange={setPicked} />
      </Field>
      <NumberStepper label="Amount" value={amount} min={0} max={3} onChange={setAmount} />
      <p>
        <Button>Primary</Button> <Button variant="ghost">Ghost</Button>
      </p>
    </main>
  )
}

const root = document.getElementById('root')
if (root) {
  createRoot(root).render(
    <StrictMode>
      <Preview />
    </StrictMode>,
  )
}

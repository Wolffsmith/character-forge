import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SYSTEM_NAMES } from '@forge/contract'
import { Harness } from '@forge/ui'
import Builder from './Builder'

const root = document.getElementById('root')
if (root) {
  createRoot(root).render(
    <StrictMode>
      <Harness title={SYSTEM_NAMES.mausritter} Builder={Builder} />
    </StrictMode>,
  )
}

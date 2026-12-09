import type { State } from '../state'

// Intellect sets how many typed expertises count; the rest stay in the state in case it goes back up.
export function chosenExpertises(s: State): string[] {
  return s.expertises
    .slice(0, s.attrs.int)
    .map((e) => e.trim())
    .filter(Boolean)
}

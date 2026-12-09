type Band<T> = { upTo: number; value: T }

// The book's tables are banded (0, 1-2, 3-4, ...). Scores past 8 are out of reach at level 1.
function lookup<T>(bands: Band<T>[], score: number): T {
  const band = bands.find((b) => score <= b.upTo) ?? bands[bands.length - 1]
  return band.value
}

const LIFTING: Band<number>[] = [
  { upTo: 0, value: 50 },
  { upTo: 2, value: 100 },
  { upTo: 4, value: 250 },
  { upTo: 6, value: 500 },
  { upTo: 8, value: 2500 },
]

const MOVEMENT: Band<number>[] = [
  { upTo: 0, value: 6 },
  { upTo: 2, value: 7.5 },
  { upTo: 4, value: 9 },
  { upTo: 6, value: 12 },
  { upTo: 8, value: 18 },
]

const RECOVERY: Band<string>[] = [
  { upTo: 0, value: 'd4' },
  { upTo: 2, value: 'd6' },
  { upTo: 4, value: 'd8' },
  { upTo: 6, value: 'd10' },
  { upTo: 8, value: 'd12' },
]

const SENSES: Band<number>[] = [
  { upTo: 0, value: 1.5 },
  { upTo: 2, value: 3 },
  { upTo: 4, value: 6 },
  { upTo: 6, value: 15 },
  { upTo: 8, value: 30 },
]

export const liftingKg = (str: number) => lookup(LIFTING, str)
export const movementM = (spd: number) => lookup(MOVEMENT, spd)
export const recoveryDie = (wil: number) => lookup(RECOVERY, wil)
export const sensesM = (awa: number) => lookup(SENSES, awa)

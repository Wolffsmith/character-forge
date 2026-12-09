export type Rng = () => number

export function rollDie(sides: number, rng: Rng = Math.random): number {
  return Math.floor(rng() * sides) + 1
}

export function rollDice(count: number, sides: number, rng: Rng = Math.random): number[] {
  return Array.from({ length: count }, () => rollDie(sides, rng))
}

// Aims for the middle of each face's slice so float rounding cannot tip it over.
export function fixedRng(faces: number[], sides: number): Rng {
  let next = 0
  return () => {
    if (next >= faces.length) throw new Error('fixedRng has no faces left')
    return (faces[next++] - 0.5) / sides
  }
}

import type { Attrs } from '../data/attributes'

export const ATTRIBUTE_POINTS = 12
export const ATTRIBUTE_MAX = 3

export type Derived = {
  health: number
  focus: number
  physical: number
  cognitive: number
  spiritual: number
}

export function attributeError(a: Attrs): string | null {
  const values = Object.values(a)
  if (values.some((v) => !Number.isInteger(v) || v < 0 || v > ATTRIBUTE_MAX)) {
    return `Each attribute must be between 0 and ${ATTRIBUTE_MAX}`
  }
  const total = values.reduce((sum, v) => sum + v, 0)
  if (total !== ATTRIBUTE_POINTS) {
    return `Spend exactly ${ATTRIBUTE_POINTS} points (${total} spent)`
  }
  return null
}

export function attributePointsLeft(a: Attrs): number {
  return ATTRIBUTE_POINTS - Object.values(a).reduce((sum, v) => sum + v, 0)
}

export function expertiseSlots(a: Attrs): number {
  return a.int
}

export function derive(a: Attrs): Derived {
  return {
    health: 10 + a.str,
    focus: 2 + a.wil,
    physical: 10 + a.str + a.spd,
    cognitive: 10 + a.int + a.wil,
    spiritual: 10 + a.awa + a.pre,
  }
}

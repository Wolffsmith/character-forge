import { describe, expect, it } from 'vitest'
import { nameError, newId } from './character'

describe('nameError', () => {
  it('asks for a name when blank', () => {
    expect(nameError('  ')).toBe('Give your character a name')
  })

  it('accepts a real name', () => {
    expect(nameError('Pip')).toBeNull()
  })
})

describe('newId', () => {
  it('gives a different id each time', () => {
    expect(newId()).not.toBe(newId())
  })
})

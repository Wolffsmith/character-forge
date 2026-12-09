import { describe, expect, it } from 'vitest'
import { initialState, reducer, type State } from './state'

function from(overrides: Partial<State>): State {
  return { ...initialState, ...overrides }
}

describe('choosing a path', () => {
  it('grants the free rank in the path skill', () => {
    const next = reducer(initialState, { type: 'path', path: 'agent' })
    expect(next.ranks.insight).toBe(1)
  })

  it('moves the free rank to the new path skill', () => {
    const agent = from({ path: 'agent', ranks: { insight: 1, stealth: 2, lore: 2 } })
    const next = reducer(agent, { type: 'path', path: 'warrior' })

    expect(next.path).toBe('warrior')
    expect(next.ranks.insight).toBe(0)
    expect(next.ranks.athletics).toBe(1)
    expect(next.ranks.stealth).toBe(2)
    expect(next.ranks.lore).toBe(2)
  })

  it('keeps the ranks spent on top of the free one', () => {
    const agent = from({ path: 'agent', ranks: { insight: 2, stealth: 2 } })
    const next = reducer(agent, { type: 'path', path: 'hunter' })

    expect(next.ranks.insight).toBe(1)
    expect(next.ranks.perception).toBe(1)
  })

  it('clears a human bonus talent that is now the key talent', () => {
    const human = from({ ancestry: 'human', path: 'agent', talent: 'warrior' })
    const next = reducer(human, { type: 'path', path: 'warrior' })

    expect(next.talent).toBeNull()
  })

  it('keeps a human bonus talent that is still another path', () => {
    const human = from({ ancestry: 'human', path: 'agent', talent: 'envoy' })
    const next = reducer(human, { type: 'path', path: 'warrior' })

    expect(next.talent).toBe('envoy')
  })

  it('keeps a singer talent when the path changes', () => {
    const singer = from({ ancestry: 'singer', path: 'agent', talent: 'wisdom' })
    const next = reducer(singer, { type: 'path', path: 'warrior' })

    expect(next.talent).toBe('wisdom')
  })
})

describe('changing attributes', () => {
  it('keeps the typed expertises when intellect drops', () => {
    const start = from({
      attrs: { str: 0, spd: 2, int: 3, wil: 2, awa: 3, pre: 2 },
      expertises: ['Engineering', 'History', 'Religion'],
    })
    const next = reducer(start, { type: 'attribute', id: 'int', value: 1 })

    expect(next.attrs.int).toBe(1)
    expect(next.expertises).toEqual(['Engineering', 'History', 'Religion'])
  })

  it('keeps expertises when intellect rises', () => {
    const start = from({
      attrs: { str: 0, spd: 2, int: 1, wil: 2, awa: 3, pre: 2 },
      expertises: ['Engineering'],
    })
    const next = reducer(start, { type: 'attribute', id: 'int', value: 2 })

    expect(next.expertises).toEqual(['Engineering'])
  })
})

describe('changing ancestry', () => {
  it('drops the Listener culture and the talent when a singer becomes human', () => {
    const singer = from({ ancestry: 'singer', cultures: ['Listener', 'Alethi'], talent: 'resolve' })
    const next = reducer(singer, { type: 'ancestry', ancestry: 'human' })

    expect(next.cultures).toEqual(['Alethi'])
    expect(next.talent).toBeNull()
  })

  it('does nothing when the same ancestry is picked again', () => {
    const human = from({ ancestry: 'human', talent: 'envoy' })

    expect(reducer(human, { type: 'ancestry', ancestry: 'human' })).toBe(human)
  })
})

describe('changing the kit', () => {
  it('drops the weapons and the replacement expertise', () => {
    const academic = from({
      kit: 'academic',
      weapons: ['Knife'],
      kitExpertise: 'History',
    })
    const next = reducer(academic, { type: 'kit', kit: 'military' })

    expect(next.kit).toBe('military')
    expect(next.weapons).toEqual([])
    expect(next.kitExpertise).toBe('')
  })

  it('keeps the roll for a kit when switching away and back', () => {
    const rolled = reducer(from({ kit: 'underworld' }), { type: 'marks', marks: 11 })
    const away = reducer(rolled, { type: 'kit', kit: 'military' })
    const back = reducer(away, { type: 'kit', kit: 'underworld' })

    expect(away.marks).toEqual({ underworld: 11 })
    expect(back.marks.underworld).toBe(11)
  })

  it('rolls each kit separately', () => {
    const first = reducer(from({ kit: 'underworld' }), { type: 'marks', marks: 11 })
    const second = reducer({ ...first, kit: 'courtier' }, { type: 'marks', marks: 30 })

    expect(second.marks).toEqual({ underworld: 11, courtier: 30 })
  })
})

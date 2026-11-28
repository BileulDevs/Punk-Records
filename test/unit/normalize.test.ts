import { describe, expect, it } from 'vitest'
import {
  cleanList,
  cleanNumber,
  cleanText,
  normalizeCard,
  normalizeCards,
  titleCase,
} from '../../scripts/normalize'

// A real card (OP01-001) in the format produced by scripts/parse.ts.
const parsed = {
  code: 'OP01-001',
  artVariant: null,
  name: 'Roronoa Zoro',
  type: 'Leader',
  rarity: 'L',
  colors: ['Red'],
  cost: null,
  life: 5,
  power: 5000,
  counter: null,
  attribute: ['Slash'],
  traits: ['Supernovas', 'Straw Hat Crew'],
  keywords: [],
  effects: [
    {
      timing: 'passive',
      don: 1,
      turn: 'yours',
      text: 'All of your Characters gain +1000 power.',
    },
  ],
  trigger: null,
  effectText: '[DON!! x1] [Your Turn] All of your Characters gain +1000 power.',
  block: '1',
  imageUrl:
    'https://en.onepiece-cardgame.com/images/cardlist/card/OP01-001.png',
  set: 'OP-01',
  obtainedFrom: ['-ROMANCE DAWN- [OP01]'],
}

describe('case', () => {
  it.each([
    ['red', 'Red'],
    ['BLUE', 'Blue'],
    [' leader ', 'Leader'],
    ['rush: character', 'Rush: Character'],
    ['double attack', 'Double Attack'],
    ['?', '?'],
  ])('titleCase(%j) is %j', (input, expected) => {
    expect(titleCase(input)).toBe(expected)
  })

  it('fixes the case of types, colors, rarities and codes', () => {
    expect(
      normalizeCard({
        ...parsed,
        code: 'op01-001',
        type: 'LEADER',
        rarity: 'l',
        colors: ['RED', 'green'],
        attribute: ['slash'],
      }),
    ).toMatchObject({
      code: 'OP01-001',
      type: 'Leader',
      rarity: 'L',
      colors: ['Red', 'Green'],
      attribute: ['Slash'],
    })
  })

  it('keeps the case of traits, which are proper names', () => {
    expect(cleanList(['Straw Hat Crew', 'SMILE'])).toEqual([
      'Straw Hat Crew',
      'SMILE',
    ])
  })
})

describe('lists', () => {
  it('splits "/" strings, trims, and drops empty items, "-" and duplicates', () => {
    expect(cleanList(' Red / Green /Red', titleCase)).toEqual(['Red', 'Green'])
    expect(cleanList(['Slash', '', '-', 'Slash'])).toEqual(['Slash'])
    expect(cleanList('-')).toEqual([])
  })

  it('leaves a non-list value for the schema to reject', () => {
    expect(cleanList(42)).toBe(42)
  })
})

describe('numbers', () => {
  it.each([
    ['5000', 5000],
    [' 7 ', 7],
    ['-', null],
    ['', null],
    [3000, 3000],
    [null, null],
  ])('cleanNumber(%j) is %j', (input, expected) => {
    expect(cleanNumber(input)).toBe(expected)
  })

  it('leaves a non numeric string for the schema to reject', () => {
    expect(cleanNumber('5k')).toBe('5k')
  })
})

describe('text', () => {
  it('trims and maps empty or "-" to null', () => {
    expect(cleanText('  Zoro ')).toBe('Zoro')
    expect(cleanText('-')).toBeNull()
    expect(cleanText('   ')).toBeNull()
  })
})

describe('normalizeCards', () => {
  it('adds the SCRAPED source and validates a parsed card unchanged', () => {
    const { valid, rejects } = normalizeCards([parsed])
    expect(rejects).toEqual([])
    expect(valid).toEqual([{ ...parsed, source: 'SCRAPED' }])
  })

  it('keeps a MANUAL source', () => {
    const { valid } = normalizeCards([{ ...parsed, source: 'MANUAL' }])
    expect(valid[0]?.source).toBe('MANUAL')
  })

  it('normalizes numbers given as text before validating', () => {
    const { valid } = normalizeCards([{ ...parsed, power: '5000', life: '5' }])
    expect(valid[0]).toMatchObject({ power: 5000, life: 5 })
  })

  it('rejects an invalid card with the detailed issues and keeps the valid ones', () => {
    const { valid, rejects } = normalizeCards([
      parsed,
      { ...parsed, code: 'OP01-002', colors: ['Pink'], power: '5k' },
    ])
    expect(valid).toHaveLength(1)
    expect(rejects).toHaveLength(1)
    expect(rejects[0]?.card).toMatchObject({ code: 'OP01-002' })
    expect(rejects[0]?.issues.map((i) => i.path)).toEqual(['colors.0', 'power'])
  })
})

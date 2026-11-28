import { describe, expect, it } from 'vitest'
import type { CardInput } from '../../shared/schemas/card'
import {
  cardId,
  decideAction,
  setNames,
  toCardData,
} from '../../scripts/import'
import { parseSeries } from '../../scripts/scrape'

const zoro: CardInput = {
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
  sourceUrl: 'https://en.onepiece-cardgame.com/cardlist/?freewords=OP01-001',
  source: 'SCRAPED',
}
const row = toCardData(zoro, 7)
/** The same row as PostgreSQL returns it: jsonb reorders keys, timestamps added. */
const stored = {
  ...row,
  effects: [
    {
      don: 1,
      text: 'All of your Characters gain +1000 power.',
      turn: 'yours',
      timing: 'passive',
    },
  ],
  createdAt: new Date(),
  updatedAt: new Date(),
}

describe('cardId', () => {
  it('is the official print id', () => {
    expect(cardId(zoro)).toBe('OP01-001')
    expect(cardId({ code: 'OP01-001', artVariant: 'p1' })).toBe('OP01-001_p1')
  })
})

describe('toCardData', () => {
  it('replaces the set code with the set relation and adds the id', () => {
    expect(row).toMatchObject({ id: 'OP01-001', setId: 7, code: 'OP01-001' })
    expect(row).not.toHaveProperty('set')
  })
})

describe('decideAction', () => {
  it('creates a card that is not in the database', () => {
    expect(decideAction(undefined, row)).toBe('create')
  })

  it('leaves an identical card alone, even with jsonb key order', () => {
    expect(decideAction(stored, row)).toBe('unchanged')
  })

  it('updates a card whose data changed', () => {
    expect(decideAction({ ...stored, power: 1111 }, row)).toBe('update')
  })

  it('never overwrites a MANUAL card with a SCRAPED one', () => {
    expect(
      decideAction({ ...stored, power: 9999, source: 'MANUAL' }, row),
    ).toBe('keepManual')
  })

  it('lets a MANUAL correction update a MANUAL card', () => {
    const correction = { ...row, power: 6000, source: 'MANUAL' as const }
    expect(
      decideAction({ ...stored, power: 7777, source: 'MANUAL' }, correction),
    ).toBe('update')
  })
})

describe('setNames', () => {
  const series = parseSeries(`
    <select name="series">
      <option value="569115" >BOOSTER PACK &lt;br class=&quot;spInline&quot;&gt;-ADVENTURE ON KAMI’S ISLAND- [OP15-EB04]
      <option value="569101" >BOOSTER PACK &lt;br class=&quot;spInline&quot;&gt;-ROMANCE DAWN- [OP-01]
      <option value="569901" >Promotion card
      <option value="569801" >Other Product Card
    </select>`)

  it('names each set after its series, promos included', () => {
    expect(setNames(series)).toEqual(
      new Map([
        ['OP-01', 'BOOSTER PACK -ROMANCE DAWN- [OP-01]'],
        ['P', 'Promotion card'],
        ['OP-15', 'BOOSTER PACK -ADVENTURE ON KAMI’S ISLAND- [OP15-EB04]'],
        ['EB-04', 'BOOSTER PACK -ADVENTURE ON KAMI’S ISLAND- [OP15-EB04]'],
      ]),
    )
  })
})

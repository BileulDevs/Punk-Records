import { describe, expect, it } from 'vitest'
import { foreignPrints } from '../../scripts/foreign-prints'
import { type CardInput, CardInputSchema } from '../../shared/schemas/card'

const base = CardInputSchema.parse({
  code: 'OP06-118',
  artVariant: null,
  name: 'Roronoa Zoro',
  type: 'Character',
  rarity: 'SEC',
  colors: ['Green'],
  cost: 9,
  life: null,
  power: 10000,
  counter: null,
  attribute: ['Slash'],
  traits: ['Straw Hat Crew'],
  keywords: [],
  effects: [],
  trigger: null,
  effectText: null,
  block: null,
  imageUrl: null,
  set: 'OP-06',
  obtainedFrom: ['-WINGS OF THE CAPTAIN- [OP-06]'],
  sourceUrl: null,
  source: 'SCRAPED',
})
const alt: CardInput = { ...base, artVariant: 'p2' }
const bySet = new Map([['OP-06', [base, alt]]])

const entry = (fields: object = {}) => ({
  id: 'OP06-118_p2-FR',
  specialRarities: ['TR'],
  obtainedFrom: ['-A FIST OF DIVINE SPEED- [OP-11]'],
  imageUrl:
    'https://fr.onepiece-cardgame.com/images/cardlist/card/OP06-118_p2.webp',
  sourceUrl: 'https://fr.onepiece-cardgame.com/cardlist/?freewords=OP06-118',
  ...fields,
})

describe('foreignPrints', () => {
  it('builds the print on its base print, beside the English print of the same number', () => {
    const { cards, errors } = foreignPrints([entry()], bySet)
    expect(errors).toEqual([])
    expect(cards).toEqual([
      {
        ...base,
        artVariant: 'p2-FR',
        // The rarity of the card; TR is on top of it.
        specialRarities: ['TR'],
        language: 'FR',
        obtainedFrom: ['-A FIST OF DIVINE SPEED- [OP-11]'],
        imageUrl: entry().imageUrl,
        sourceUrl: entry().sourceUrl,
        source: 'MANUAL',
      },
    ])
  })

  it('rejects an id without language, a duplicate and a missing base print', () => {
    const { cards, errors } = foreignPrints(
      [
        entry({ id: 'OP06-118_p3' }),
        entry(),
        entry(),
        entry({ id: 'OP07-001_p1-JP' }),
      ],
      bySet,
    )
    expect(cards.map((c) => c.artVariant)).toEqual(['p2-FR'])
    expect(errors).toEqual([
      expect.stringMatching(/^entry 0: id /),
      'OP06-118_p2-FR: listed twice or already a print of the list',
      'OP07-001_p1-JP: no base print OP07-001',
    ])
  })
})

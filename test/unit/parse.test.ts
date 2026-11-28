import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  decodeHtml,
  parsePage,
  sameCard,
  setFromCode,
  sourceUrl,
  toNumber,
} from '../../scripts/parse'

const SAMPLE = readFileSync(
  new URL('../fixtures/cardlist-sample.html', import.meta.url),
  'utf8',
)
const { cards, errors } = parsePage(SAMPLE, 'cardlist-sample.html')
const card = (code: string, artVariant: string | null = null) => {
  const found = cards.find(
    (c) => c.code === code && c.artVariant === artVariant,
  )
  if (!found) throw new Error(`${code} ${artVariant} not parsed`)
  return found
}

describe('parsePage on real card blocks', () => {
  it('reads every block without error', () => {
    expect(errors).toEqual([])
    expect(cards).toHaveLength(6)
  })

  it('parses a Leader: life instead of cost, lists split, absolute image URL', () => {
    expect(card('OP01-001')).toEqual({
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
      effectText:
        '[DON!! x1] [Your Turn] All of your Characters gain +1000 power.',
      block: '1',
      imageUrl:
        'https://en.onepiece-cardgame.com/images/cardlist/card/OP01-001.png',
      set: 'OP-01',
      obtainedFrom: ['-ROMANCE DAWN- [OP01]'],
      sourceUrl:
        'https://en.onepiece-cardgame.com/cardlist/?freewords=OP01-001',
    })
  })

  it('keeps the variant suffix and its own image', () => {
    const variant = card('OP01-001', 'p1')
    expect(variant.imageUrl).toContain('/OP01-001_p1.png')
    expect(variant.name).toBe('Roronoa Zoro')
  })

  it('parses an Event with a trigger and no power or attribute', () => {
    const event = card('ST01-016')
    expect(event).toMatchObject({
      type: 'Event',
      cost: 1,
      power: null,
      attribute: [],
    })
    expect(event.trigger).toBe(
      "K.O. up to 1 of your opponent's [Blocker] Characters with a cost of 3 or less.",
    )
    expect(event.effects).toEqual([expect.objectContaining({ timing: 'main' })])
  })

  it('parses a Stage', () => {
    expect(card('ST01-017')).toMatchObject({
      type: 'Stage',
      name: 'Thousand Sunny',
      power: null,
    })
  })

  it('keeps the "X" block icon and splits abilities on line breaks', () => {
    const kuzan = card('OP16-063')
    expect(kuzan.block).toBe('X')
    expect(kuzan.effectText).toContain('\n[Activate: Main]')
    expect(kuzan.effects.map((e) => e.timing)).toEqual([
      'onPlay',
      'activateMain',
    ])
  })

  it('decodes HTML entities in names', () => {
    expect(card('ST02-001').name).toBe('Eustass"Captain"Kid')
  })

  it('reports a broken block instead of failing the page', () => {
    const broken = SAMPLE.replace(
      '<div class="power"><h3>Power</h3>5000',
      '<div class="power"><h3>Power</h3>5k',
    )
    const result = parsePage(broken, 'broken.html')
    expect(result.cards).toHaveLength(5)
    expect(result.errors).toEqual([
      {
        id: 'OP01-001',
        file: 'broken.html',
        error: 'power: not a number ("5k")',
      },
    ])
  })
})

describe('helpers', () => {
  it('decodeHtml turns <br> into new lines and decodes entities', () => {
    expect(decodeHtml('Kin&#039;emon<br>  &lt;Slash&gt; &amp; more ')).toBe(
      "Kin'emon\n<Slash> & more",
    )
  })

  it('toNumber maps "-" to null and rejects non numbers', () => {
    expect(toNumber('-', 'cost')).toBeNull()
    expect(toNumber(' 7000 ', 'power')).toBe(7000)
    expect(() => toNumber('X', 'cost')).toThrow('cost: not a number ("X")')
  })

  it('setFromCode reads the set from the card number', () => {
    expect(setFromCode('OP01-001')).toBe('OP-01')
    expect(setFromCode('PRB01-001')).toBe('PRB-01')
    expect(setFromCode('P-001')).toBe('P')
    expect(() => setFromCode('OP01')).toThrow(/unexpected card code/)
  })

  it('sameCard ignores the product a print was found in', () => {
    const zoro = card('OP01-001')
    expect(sameCard(zoro, { ...zoro, obtainedFrom: ['Promo pack'] })).toBe(true)
    expect(sameCard(zoro, { ...zoro, power: 6000 })).toBe(false)
  })
})

describe('sourceUrl', () => {
  it('links to a search by card number on the official list', () => {
    expect(sourceUrl('OP01-001')).toBe(
      'https://en.onepiece-cardgame.com/cardlist/?freewords=OP01-001',
    )
    expect(sourceUrl('P-001')).toBe(
      'https://en.onepiece-cardgame.com/cardlist/?freewords=P-001',
    )
  })
})

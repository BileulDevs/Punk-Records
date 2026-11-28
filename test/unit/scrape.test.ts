import { describe, expect, it } from 'vitest'
import {
  countCards,
  normalizeSetCode,
  parseSeriesOptions,
} from '../../scripts/scrape'

describe('normalizeSetCode', () => {
  it.each(['OP-01', 'op01', 'Op-1', ' OP01 '])(
    'normalizes %j to OP-01',
    (input) => {
      expect(normalizeSetCode(input)).toBe('OP-01')
    },
  )

  it('rejects anything that is not a set code', () => {
    expect(() => normalizeSetCode('OP-01-001')).toThrow(/Invalid set code/)
  })
})

describe('parseSeriesOptions', () => {
  it('maps set codes to series ids and skips options without a code', () => {
    const html = `
      <option value="569101" >BOOSTER PACK &lt;br class=&quot;spInline&quot;&gt;-ROMANCE DAWN- [OP-01]
      <option value="569001" selected>STARTER DECK -Straw Hat Crew- [ST-01]
      <option value="569901" >PROMOTION CARD
    `
    expect(parseSeriesOptions(html)).toEqual(
      new Map([
        ['OP-01', ['569101']],
        ['ST-01', ['569001']],
      ]),
    )
  })

  it('splits combined boosters and gathers a set spread over several pages', () => {
    const html = `
      <option value="569115" >BOOSTER PACK -ADVENTURE ON KAMI’S ISLAND- &lt;br class=&quot;spInline&quot;&gt;[OP15-EB04]
      <option value="569114" >BOOSTER PACK -THE AZURE SEA’S SEVEN- [OP14-EB04]
    `
    expect(parseSeriesOptions(html)).toEqual(
      new Map([
        ['OP-15', ['569115']],
        ['EB-04', ['569115', '569114']],
        ['OP-14', ['569114']],
      ]),
    )
  })
})

describe('countCards', () => {
  it('counts only the cards of the requested set, variants included', () => {
    const html = `
      <dl class="modalCol" id="OP14-001">
      <dl class="modalCol" id="OP14-001_p1">
      <dl class="modalCol" id="EB04-001">
      <dl class="modalCol" id="OP140-001">
    `
    expect(countCards(html, 'OP-14')).toBe(2)
    expect(countCards(html, 'EB-04')).toBe(1)
  })
})

import { describe, expect, it } from 'vitest'
import {
  countCards,
  normalizeSetCode,
  parseSeries,
  resolveTargets,
} from '../../scripts/scrape'

const INDEX = `
  <select name="series" class="searchSelectBox" id="series">
    <option value="569115" >BOOSTER PACK &lt;br class=&quot;spInline&quot;&gt;-ADVENTURE ON KAMI’S ISLAND- &lt;br class=&quot;spInline&quot;&gt;[OP15-EB04]
    <option value="569114" >BOOSTER PACK &lt;br class=&quot;spInline&quot;&gt;-THE AZURE SEA’S SEVEN- [OP14-EB04]
    <option value="569101" >BOOSTER PACK &lt;br class=&quot;spInline&quot;&gt;-ROMANCE DAWN- [OP-01]
    <option value="569901" >Promotion card
  </select>
  <select name="cost[min]"><option value="0" >0</select>
`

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

describe('parseSeries', () => {
  it('reads only the series select, with decoded labels and set codes', () => {
    expect(parseSeries(INDEX)).toEqual([
      {
        id: '569115',
        label: 'BOOSTER PACK -ADVENTURE ON KAMI’S ISLAND- [OP15-EB04]',
        codes: ['OP-15', 'EB-04'],
      },
      {
        id: '569114',
        label: 'BOOSTER PACK -THE AZURE SEA’S SEVEN- [OP14-EB04]',
        codes: ['OP-14', 'EB-04'],
      },
      {
        id: '569101',
        label: 'BOOSTER PACK -ROMANCE DAWN- [OP-01]',
        codes: ['OP-01'],
      },
      { id: '569901', label: 'Promotion card', codes: [] },
    ])
  })
})

describe('resolveTargets', () => {
  const series = parseSeries(INDEX)

  it('targets every page with --all, promos included', () => {
    expect(resolveTargets(series, ['--all'])).toEqual([
      { name: 'OP-15/EB-04', seriesIds: ['569115'] },
      { name: 'OP-14/EB-04', seriesIds: ['569114'] },
      { name: 'OP-01', seriesIds: ['569101'] },
      { name: 'Promotion card', seriesIds: ['569901'] },
    ])
  })

  it('gathers every page of each chosen set', () => {
    expect(resolveTargets(series, ['op01', 'EB-04'])).toEqual([
      { name: 'OP-01', seriesIds: ['569101'], code: 'OP-01' },
      { name: 'EB-04', seriesIds: ['569115', '569114'], code: 'EB-04' },
    ])
  })

  it('rejects an unknown set and a missing argument', () => {
    expect(() => resolveTargets(series, ['XX-99'])).toThrow(/Unknown set XX-99/)
    expect(() => resolveTargets(series, [])).toThrow(/Usage/)
  })
})

describe('countCards', () => {
  const html = `
    <dl class="modalCol" id="OP14-001">
    <dl class="modalCol" id="OP14-001_p1">
    <dl class="modalCol" id="EB04-001">
    <dl class="modalCol" id="OP140-001">
  `

  it('counts only the cards of the requested set, variants included', () => {
    expect(countCards(html, 'OP-14')).toBe(2)
    expect(countCards(html, 'EB-04')).toBe(1)
  })

  it('counts every card without a set code', () => {
    expect(countCards(html)).toBe(4)
  })
})

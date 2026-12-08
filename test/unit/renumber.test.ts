import { describe, expect, it } from 'vitest'
import { cardId } from '../../shared/card-data'
import type { CardInput } from '../../shared/schemas/card'
import { renumberPrints } from '../../scripts/renumber'

const card = (id: string) => {
  const [code, artVariant = null] = id.split('_')
  return { code, artVariant } as CardInput
}
const ids = (bySet: Map<string, CardInput[]>) =>
  [...bySet.values()].flat().map(cardId)

describe('renumberPrints', () => {
  it('closes the gaps, alternate arts and reprints apart', () => {
    const bySet = new Map([
      [
        'OP-01',
        ['OP01-001', 'OP01-001_p1', 'OP01-001_p3', 'OP01-001_r2'].map(card),
      ],
    ])
    const { bySet: out, renamed } = renumberPrints(bySet, new Set())
    expect(ids(out)).toEqual([
      'OP01-001',
      'OP01-001_p1',
      'OP01-001_p2',
      'OP01-001_r1',
    ])
    expect([...renamed]).toEqual([
      ['OP01-001_p3', 'OP01-001_p2'],
      ['OP01-001_r2', 'OP01-001_r1'],
    ])
  })

  it('puts the prints out of the list after those of the list', () => {
    const bySet = new Map([['OP-01', ['OP01-001_p5', 'OP01-001_p9'].map(card)]])
    // A print of the list numbered after ours still comes first.
    const { bySet: out } = renumberPrints(bySet, new Set(['OP01-001_p5']))
    expect(ids(out)).toEqual(['OP01-001_p2', 'OP01-001_p1'])
  })

  it('counts each other language apart, across the sets of a number', () => {
    const bySet = new Map([
      ['OP-06', ['OP06-118_p2', 'OP06-118_p3-FR'].map(card)],
      ['EB-01', ['OP06-118_p4', 'OP06-118_p1-JP'].map(card)],
    ])
    const { bySet: out } = renumberPrints(bySet, new Set())
    expect(ids(out)).toEqual([
      'OP06-118_p1',
      'OP06-118_p1-FR',
      'OP06-118_p2',
      'OP06-118_p1-JP',
    ])
  })

  it('keeps the base prints and the numbering already right', () => {
    const bySet = new Map([['OP-01', ['OP01-001', 'OP01-001_p1'].map(card)]])
    const { bySet: out, renamed } = renumberPrints(bySet, new Set())
    expect(out.get('OP-01')).toEqual(bySet.get('OP-01'))
    expect(renamed.size).toBe(0)
  })
})

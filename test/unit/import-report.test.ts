import { describe, expect, it } from 'vitest'
import {
  findDiscrepancies,
  formatReport,
  type ImportReport,
  type PrintRow,
} from '../../scripts/import-report'

const print = (id: string, fields: Partial<PrintRow> = {}): PrintRow => {
  const [code, artVariant = null] = id.split('_') as [string, string?]
  return {
    id,
    code,
    artVariant,
    type: 'Character',
    colors: ['Red'],
    cost: 7,
    life: null,
    power: 6000,
    counter: null,
    ...fields,
  }
}

describe('findDiscrepancies', () => {
  it('finds nothing when every print of a number agrees', () => {
    expect(
      findDiscrepancies([
        print('EB01-023'),
        print('EB01-023_p1'),
        print('OP01-001'),
      ]),
    ).toEqual([])
  })

  it('reports each disagreeing field with the value of every print (EB01-023 before correction)', () => {
    expect(
      findDiscrepancies([
        print('EB01-023_p2'),
        print('EB01-023'),
        print('EB01-023_p1', { power: 8000, counter: 1000 }),
      ]),
    ).toEqual([
      {
        code: 'EB01-023',
        field: 'power',
        values: { 'EB01-023': 6000, 'EB01-023_p1': 8000, 'EB01-023_p2': 6000 },
      },
      {
        code: 'EB01-023',
        field: 'counter',
        values: { 'EB01-023': null, 'EB01-023_p1': 1000, 'EB01-023_p2': null },
      },
    ])
  })

  it('compares lists such as colors by value', () => {
    expect(
      findDiscrepancies([
        print('OP01-001', { colors: ['Red', 'Green'] }),
        print('OP01-001_p1', { colors: ['Red', 'Green'] }),
        print('OP01-002', { colors: ['Red'] }),
        print('OP01-002_r1', { colors: ['Green'] }),
      ]).map((d) => `${d.code} ${d.field}`),
    ).toEqual(['OP01-002 colors'])
  })
})

describe('formatReport', () => {
  it('summarizes counts, MANUAL cards and discrepancies', () => {
    const report: ImportReport = {
      finishedAt: '2026-11-28T17:00:00.000Z',
      counts: {
        create: 0,
        update: 1,
        unchanged: 5117,
        keepManual: 1,
        rejected: 0,
      },
      manualCards: [
        {
          id: 'ST11-005',
          name: "I'm invincible",
          reason: 'Untranslated trait',
        },
        { id: 'OP01-001_p1', name: 'Roronoa Zoro', reason: null },
      ],
      discrepancies: [
        {
          code: 'OP01-001',
          field: 'power',
          values: { 'OP01-001': 5000, 'OP01-001_p1': 9999 },
        },
      ],
    }
    expect(formatReport(report, 'report.json')).toBe(
      [
        '0 created, 1 updated, 5117 unchanged, 1 kept MANUAL, 0 rejected by normalization',
        '2 MANUAL cards:',
        "  ST11-005 I'm invincible: Untranslated trait",
        '  OP01-001_p1 Roronoa Zoro: edited in the database',
        '1 discrepancies between prints of the same number:',
        '  OP01-001 power: OP01-001=5000, OP01-001_p1=9999',
        'Report: report.json',
      ].join('\n'),
    )
  })
})

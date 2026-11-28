// Build the report printed and saved after each import (data/reports/import-<date>.json).
import { isDeepStrictEqual } from 'node:util'
import type { Action } from './import.ts'

/** Game fields that must match between prints of the same card number. */
export const GAME_FIELDS = [
  'type',
  'colors',
  'cost',
  'life',
  'power',
  'counter',
] as const
type GameField = (typeof GAME_FIELDS)[number]

export type PrintRow = {
  id: string
  code: string
  artVariant: string | null
} & Record<GameField, unknown>

export interface Discrepancy {
  code: string
  field: GameField
  /** Value per print id, e.g. { "EB01-023": 6000, "EB01-023_p1": 8000 }. */
  values: Record<string, unknown>
}

export interface ManualCard {
  id: string
  name: string
  /** Reason from data/corrections.json; null for a card edited in the database. */
  reason: string | null
}

export interface ImportReport {
  finishedAt: string
  counts: Record<Action, number> & { rejected: number }
  manualCards: ManualCard[]
  discrepancies: Discrepancy[]
}

/** Prints of one card number that disagree on a game field, one entry per field. */
export function findDiscrepancies(rows: PrintRow[]): Discrepancy[] {
  const byCode = Map.groupBy(rows, (row) => row.code)
  const discrepancies: Discrepancy[] = []
  for (const [code, prints] of [...byCode].sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    if (prints.length < 2) continue
    for (const field of GAME_FIELDS) {
      const first = prints[0]![field]
      if (prints.every((p) => isDeepStrictEqual(p[field], first))) continue
      const values = Object.fromEntries(
        [...prints]
          .sort((a, b) => a.id.localeCompare(b.id))
          .map((p) => [p.id, p[field]]),
      )
      discrepancies.push({ code, field, values })
    }
  }
  return discrepancies
}

/** One-screen summary for the console. */
export function formatReport(report: ImportReport, file: string): string {
  const c = report.counts
  const lines = [
    `${c.create} created, ${c.update} updated, ${c.unchanged} unchanged, ${c.keepManual} kept MANUAL, ${c.rejected} rejected by normalization`,
    `${report.manualCards.length} MANUAL cards:`,
    ...report.manualCards.map(
      (m) => `  ${m.id} ${m.name}: ${m.reason ?? 'edited in the database'}`,
    ),
    `${report.discrepancies.length} discrepancies between prints of the same number:`,
    ...report.discrepancies.map(
      (d) =>
        `  ${d.code} ${d.field}: ${Object.entries(d.values)
          .map(([id, value]) => `${id}=${JSON.stringify(value)}`)
          .join(', ')}`,
    ),
    `Report: ${file}`,
  ]
  return lines.join('\n')
}

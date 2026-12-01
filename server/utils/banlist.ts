import type {
  RestrictionCard,
  RestrictionResponse,
} from '#shared/schemas/banlist'

const day = (date: Date) => date.toISOString().slice(0, 10)

/**
 * Every restriction: those in force first, newest first, then the lifted ones, newest
 * first. Each card is described by its base print (a restriction applies to every print).
 */
export async function listRestrictions(): Promise<RestrictionResponse[]> {
  const rows = await prisma.restriction.findMany({
    orderBy: [{ effectiveFrom: 'desc' }, { id: 'asc' }],
  })
  const codes = [...new Set(rows.flatMap((r) => r.cardCodes))]
  const prints = await prisma.card.findMany({
    where: { code: { in: codes }, artVariant: null },
    select: { code: true, name: true, type: true, colors: true },
  })
  const byCode = new Map(prints.map((p) => [p.code, p]))
  const card = (code: string): RestrictionCard =>
    byCode.get(code) ?? { code, name: null, type: null, colors: [] }

  return rows
    .toSorted(
      (a, b) => Number(a.liftedAt !== null) - Number(b.liftedAt !== null),
    )
    .map((row) => ({
      kind: row.kind,
      cards: row.cardCodes.map(card),
      maxCopies: row.maxCopies,
      effectiveFrom: day(row.effectiveFrom),
      liftedAt: row.liftedAt && day(row.liftedAt),
      sourceUrl: row.sourceUrl,
    }))
}

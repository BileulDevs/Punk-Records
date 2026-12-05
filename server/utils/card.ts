import type { Prisma } from '../generated/prisma/client.ts'
import type { CardListQuery, CardListResponse } from '#shared/schemas/card-list'
import { type CardItem, CardInputSchema } from '#shared/schemas/card'

/** Relation to load with a card: its set code, which the API returns instead of setId. */
export const CARD_INCLUDE = {
  set: { select: { code: true } },
} satisfies Prisma.CardInclude

type CardRow = Prisma.CardGetPayload<{ include: typeof CARD_INCLUDE }>

/** A database row as the API returns it: the shared card shape plus the print id. */
export function toCardItem(row: CardRow): CardItem {
  const {
    id,
    set,
    setId: _setId,
    createdAt: _c,
    updatedAt: _u,
    searchName: _s,
    releasedIn: _r,
    ...fields
  } = row
  // Parsed with the shared schema so the response always has the documented shape.
  return { ...CardInputSchema.parse({ ...fields, set: set.code }), id }
}

/** Prisma filter for the list query; every filter is optional and they combine with AND. */
export async function cardWhere(
  query: CardListQuery,
): Promise<Prisma.CardWhereInput> {
  const range = (min?: number, max?: number) =>
    min === undefined && max === undefined ? undefined : { gte: min, lte: max }
  // A set alone is the set of the card number; with includeReleased, also the prints that
  // came out in it (releasedIn).
  const set =
    query.set &&
    (query.includeReleased
      ? {
          OR: [
            { set: { code: { in: query.set } } },
            { releasedIn: { hasSome: query.set } },
          ],
        }
      : { set: { code: { in: query.set } } })
  // Any of the timings. The [Trigger] of a card is its own column, not an effect.
  const timing = query.timing && {
    OR: query.timing.flatMap((timing) => [
      { effects: { array_contains: [{ timing }] } },
      ...(timing === 'trigger' ? [{ trigger: { not: null } }] : []),
    ]),
  }
  return {
    // Each alternative (set, timing) is its own OR, so they combine with AND.
    AND: [set, timing].filter((c) => c !== undefined),
    searchName: query.q && { contains: query.q },
    type: query.type && { in: query.type },
    rarity: query.rarity && { in: query.rarity },
    colors: query.color && { hasSome: query.color },
    // Every attribute asked for: Slash and Strike means cards with both.
    attribute: query.attribute && { hasEvery: query.attribute },
    traits: query.trait && {
      hasSome: await canonicalValues('traits', query.trait),
    },
    keywords: query.keyword && { hasSome: query.keyword },
    artists: query.artist && {
      hasSome: await canonicalValues('artists', query.artist),
    },
    cost: range(query.costMin, query.costMax),
    power: range(query.powerMin, query.powerMax),
    artVariant:
      query.variant === undefined
        ? undefined
        : query.variant === 'none'
          ? null
          : query.variant,
  }
}

/** Every distinct value of a text-array column, one query per column (no raw identifier). */
const DISTINCT_VALUES = {
  traits: () =>
    prisma.$queryRaw<{ value: string }[]>`
      SELECT DISTINCT unnest(traits) AS value FROM "Card"`,
  artists: () =>
    prisma.$queryRaw<{ value: string }[]>`
      SELECT DISTINCT unnest(artists) AS value FROM "Card"`,
}

/**
 * Stored values of a text-array column containing one of the inputs, ignoring case
 * ("wano" → "Land of Wano", "oda" → "Eiichiro Oda"): Prisma array filters are exact and
 * case-sensitive.
 */
async function canonicalValues(
  column: keyof typeof DISTINCT_VALUES,
  inputs: string[],
): Promise<string[]> {
  const wanted = inputs.map((i) => i.toLowerCase())
  const rows = await DISTINCT_VALUES[column]()
  const found = rows
    .map((r) => r.value)
    .filter((v) => wanted.some((w) => v.toLowerCase().includes(w)))
  // No known value: keep the input so the filter matches nothing.
  return found.length > 0 ? found : inputs
}

/**
 * Sort of the list, then by id so pages stay stable; cards without the value go last.
 * "release" orders by the release date of the set (promos, undated, last), then by id:
 * OP-01 and its starter decks of the same day come first, OP01 before ST01.
 */
export function cardOrderBy(
  query: CardListQuery,
): Prisma.CardOrderByWithRelationInput[] {
  const { sort, order } = query
  const first: Prisma.CardOrderByWithRelationInput =
    sort === 'cost' || sort === 'power'
      ? { [sort]: { sort: order, nulls: 'last' } }
      : sort === 'set'
        ? { set: { code: order } }
        : sort === 'release'
          ? { set: { releasedAt: { sort: order, nulls: 'last' } } }
          : { [sort]: order }
  return sort === 'id' ? [first] : [first, { id: 'asc' }]
}

/** One page of prints matching the list query: GET /api/cards and /api/sets/:code/cards. */
export async function listCards(
  query: CardListQuery,
): Promise<CardListResponse> {
  const where = await cardWhere(query)
  const [rows, total] = await prisma.$transaction([
    prisma.card.findMany({
      where,
      include: CARD_INCLUDE,
      orderBy: cardOrderBy(query),
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    }),
    prisma.card.count({ where }),
  ])
  return {
    data: rows.map(toCardItem),
    meta: { page: query.page, limit: query.limit, total },
  }
}

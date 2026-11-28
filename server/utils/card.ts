import type { Prisma } from '../generated/prisma/client.ts'
import type { CardListQuery } from '#shared/schemas/card-list'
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
  return {
    searchName: query.q && { contains: query.q },
    set: query.set && { code: { in: query.set } },
    type: query.type && { in: query.type },
    rarity: query.rarity && { in: query.rarity },
    colors: query.color && { hasSome: query.color },
    attribute: query.attribute && { hasSome: query.attribute },
    traits: query.trait && { hasSome: await canonicalTraits(query.trait) },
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

/**
 * Traits as stored, matched case-insensitively ("straw hat crew" → "Straw Hat Crew"):
 * Prisma array filters are case-sensitive.
 */
async function canonicalTraits(traits: string[]): Promise<string[]> {
  const wanted = new Set(traits.map((t) => t.toLowerCase()))
  const rows = await prisma.$queryRaw<{ trait: string }[]>`
    SELECT DISTINCT unnest(traits) AS trait FROM "Card"`
  const found = rows
    .map((r) => r.trait)
    .filter((t) => wanted.has(t.toLowerCase()))
  // No known trait: keep the input so the filter matches nothing.
  return found.length > 0 ? found : traits
}

/** Sort of the list, then by id so pages stay stable; cards without the value go last. */
export function cardOrderBy(
  query: CardListQuery,
): Prisma.CardOrderByWithRelationInput[] {
  const { sort, order } = query
  const first: Prisma.CardOrderByWithRelationInput =
    sort === 'cost' || sort === 'power'
      ? { [sort]: { sort: order, nulls: 'last' } }
      : sort === 'set'
        ? { set: { code: order } }
        : { [sort]: order }
  return sort === 'id' ? [first] : [first, { id: 'asc' }]
}

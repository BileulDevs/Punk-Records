import type { Prisma } from '../generated/prisma/client.ts'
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
    ...fields
  } = row
  // Parsed with the shared schema so the response always has the documented shape.
  return { ...CardInputSchema.parse({ ...fields, set: set.code }), id }
}

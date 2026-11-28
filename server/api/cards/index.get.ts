// GET /api/cards: every print, filtered, sorted and paginated (see docs/api.md).
import {
  type CardListResponse,
  CardListQuerySchema,
} from '#shared/schemas/card-list'

export default defineEventHandler(async (event): Promise<CardListResponse> => {
  const query = await getValidatedQuery(event, CardListQuerySchema.parse)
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
})

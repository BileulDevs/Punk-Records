// GET /api/cards?page=1&limit=20: every print, base prints followed by their variants.
import { type CardListResponse, PaginationSchema } from '#shared/schemas/card'

export default defineEventHandler(async (event): Promise<CardListResponse> => {
  const { page, limit } = await getValidatedQuery(event, PaginationSchema.parse)

  const [rows, total] = await prisma.$transaction([
    prisma.card.findMany({
      include: CARD_INCLUDE,
      orderBy: { id: 'asc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.card.count(),
  ])
  return { data: rows.map(toCardItem), meta: { page, limit, total } }
})

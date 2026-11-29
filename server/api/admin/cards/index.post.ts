// POST /api/admin/cards: create a print (admin token required, see 2.admin-auth.ts).
import type { CardItem } from '#shared/schemas/card'
import { cardId, toCardData } from '#shared/card-data'

export default defineEventHandler(async (event): Promise<CardItem> => {
  const card = await readCardBody(event)
  const id = cardId(card)
  if (await prisma.card.findUnique({ where: { id }, select: { id: true } })) {
    throw createError({
      statusCode: 409,
      message: `Card ${id} already exists: update it with PUT /api/admin/cards/${id}`,
    })
  }
  const row = await prisma.card.create({
    data: toCardData(card, await setIdOf(card)),
    include: CARD_INCLUDE,
  })
  await clearApiCache()
  setResponseStatus(event, 201)
  setResponseHeader(
    event,
    'Location',
    `/api/cards/${row.code}${row.artVariant ? `?variant=${row.artVariant}` : ''}`,
  )
  return toCardItem(row)
})

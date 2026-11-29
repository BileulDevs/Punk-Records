// PUT /api/admin/cards/:id: replace a print with the body (admin token required).
import type { CardItem } from '#shared/schemas/card'
import { cardId, toCardData } from '#shared/card-data'

export default defineEventHandler(async (event): Promise<CardItem> => {
  const id = await readCardId(event)
  const card = await readCardBody(event)
  // The id is the card number and variant: changing them is a new print (POST).
  if (cardId(card) !== id) {
    throw invalidField(
      'code',
      `code and artVariant give ${cardId(card)}, not the ${id} of the URL`,
    )
  }
  if (
    !(await prisma.card.findUnique({ where: { id }, select: { id: true } }))
  ) {
    throw cardNotFound(id)
  }
  const row = await prisma.card.update({
    where: { id },
    data: toCardData(card, await setIdOf(card)),
    include: CARD_INCLUDE,
  })
  await clearApiCache()
  return toCardItem(row)
})

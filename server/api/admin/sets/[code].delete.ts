// DELETE /api/admin/sets/:code: delete an empty set (admin token required); a set that
// still has cards answers 409, delete or move its cards first.
import { z } from 'zod'
import { SetCodeSchema } from '#shared/schemas/card'

export default defineEventHandler(async (event): Promise<null> => {
  const { code } = await getValidatedRouterParams(
    event,
    z.object({ code: SetCodeSchema }).parse,
  )
  const set = await prisma.cardSet.findUnique({
    where: { code },
    select: { id: true, _count: { select: { cards: true } } },
  })
  if (!set)
    throw createError({ statusCode: 404, message: `Set ${code} not found` })
  if (set._count.cards > 0) {
    throw createError({
      statusCode: 409,
      message: `Set ${code} still has ${set._count.cards} cards: delete them first`,
    })
  }
  await prisma.cardSet.delete({ where: { id: set.id } })
  await clearApiCache()
  setResponseStatus(event, 204)
  return null
})

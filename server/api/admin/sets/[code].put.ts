// PUT /api/admin/sets/:code: rename a set (admin token required). The code stays: a card
// belongs to the set of its number.
import { z } from 'zod'
import {
  SetCodeSchema,
  type SetResponse,
  SetUpdateSchema,
} from '#shared/schemas/card'

export default defineEventHandler(async (event): Promise<SetResponse> => {
  const { code } = await getValidatedRouterParams(
    event,
    z.object({ code: SetCodeSchema }).parse,
  )
  const { name } = await readValidatedBody(event, SetUpdateSchema.parse)
  const { count } = await prisma.cardSet.updateMany({
    where: { code },
    data: { name },
  })
  if (count === 0) {
    throw createError({ statusCode: 404, message: `Set ${code} not found` })
  }
  await clearApiCache()
  return toSetResponse(
    await prisma.cardSet.findUniqueOrThrow({
      where: { code },
      select: SET_SELECT,
    }),
  )
})

// PUT /api/admin/sets/:code: rename a set (admin token required). The code stays: a card
// belongs to the set of its number.
import { type SetResponse, SetUpdateSchema } from '#shared/schemas/card'

export default defineEventHandler(async (event): Promise<SetResponse> => {
  const code = await readSetCode(event)
  const { name } = await readValidatedBody(event, SetUpdateSchema.parse)
  const { count } = await prisma.cardSet.updateMany({
    where: { code },
    data: { name },
  })
  if (count === 0) {
    throw setNotFound(code)
  }
  await clearApiCache()
  return toSetResponse(
    await prisma.cardSet.findUniqueOrThrow({
      where: { code },
      select: SET_SELECT,
    }),
  )
})

// PUT /api/admin/sets/:code: rename a set (admin token required). The code stays: a card
// belongs to the set of its number.
import { type SetResponse, SetUpdateSchema } from '#shared/schemas/card'

export default defineEventHandler(async (event): Promise<SetResponse> => {
  const code = await readSetCode(event)
  const { name } = await readValidatedBody(event, SetUpdateSchema.parse)
  const row = await onPrismaError(
    prisma.cardSet.update({
      where: { code },
      data: { name },
      select: SET_SELECT,
    }),
    { P2025: () => setNotFound(code) },
  )
  await clearApiCache()
  return describeSet(row)
})

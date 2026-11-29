// POST /api/admin/sets: create a set (admin token required, see 2.admin-auth.ts).
import { SetInputSchema, type SetResponse } from '#shared/schemas/card'

export default defineEventHandler(async (event): Promise<SetResponse> => {
  const { code, name } = await readValidatedBody(event, SetInputSchema.parse)
  if (
    await prisma.cardSet.findUnique({ where: { code }, select: { id: true } })
  ) {
    throw createError({
      statusCode: 409,
      message: `Set ${code} already exists: rename it with PUT /api/admin/sets/${code}`,
    })
  }
  const row = await prisma.cardSet.create({
    data: { code, name },
    select: SET_SELECT,
  })
  await clearApiCache()
  setResponseStatus(event, 201)
  setResponseHeader(event, 'Location', `/api/sets/${code}`)
  return toSetResponse(row)
})

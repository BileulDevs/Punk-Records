// DELETE /api/admin/sets/:code: delete an empty set (admin token required); a set that
// still has cards answers 409, delete or move its cards first.

export default defineEventHandler(async (event): Promise<null> => {
  const code = await readSetCode(event)
  const set = await prisma.cardSet.findUnique({
    where: { code },
    select: { id: true, _count: { select: { cards: true } } },
  })
  if (!set) throw setNotFound(code)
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

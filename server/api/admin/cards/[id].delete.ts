// DELETE /api/admin/cards/:id: delete a print (admin token required). An import puts back
// a print the official list still has: correct it with PUT instead to keep it out.
export default defineEventHandler(async (event): Promise<null> => {
  const id = await readCardId(event)
  const { count } = await prisma.card.deleteMany({ where: { id } })
  if (count === 0) throw cardNotFound(id)
  await clearApiCache()
  setResponseStatus(event, 204)
  return null
})

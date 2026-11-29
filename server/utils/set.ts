import { z } from 'zod'
import { SetCodeSchema, type SetResponse } from '#shared/schemas/card'
import type { H3Event } from 'h3'

export const SET_SELECT = {
  code: true,
  name: true,
  _count: { select: { cards: true } },
} as const

export function toSetResponse(row: {
  code: string
  name: string | null
  _count: { cards: number }
}): SetResponse {
  return { code: row.code, name: row.name, cardCount: row._count.cards }
}

/** Every set, by code. */
export async function listSets(): Promise<SetResponse[]> {
  const rows = await prisma.cardSet.findMany({
    select: SET_SELECT,
    orderBy: { code: 'asc' },
  })
  return rows.map(toSetResponse)
}

/** The set named by the :code route parameter, or a 404. */
export async function getSetOr404(event: H3Event): Promise<SetResponse> {
  const { code } = await getValidatedRouterParams(
    event,
    z.object({ code: SetCodeSchema }).parse,
  )
  const row = await prisma.cardSet.findUnique({
    where: { code },
    select: SET_SELECT,
  })
  if (!row) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: `Set ${code} not found`,
    })
  }
  return toSetResponse(row)
}

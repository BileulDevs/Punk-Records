import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { z } from 'zod'
import { SetCodeSchema, type SetResponse } from '#shared/schemas/card'
import type { H3Event } from 'h3'

export const SET_SELECT = {
  code: true,
  name: true,
  releasedAt: true,
  _count: { select: { cards: true, products: true } },
} as const

/** Sets without a product image, shown with one of their cards instead. */
const SET_IMAGE_CARDS: Record<string, string> = { P: 'P-033' }

/**
 * Address of the image of a set: its product image (npm run set-images), or the card
 * chosen in SET_IMAGE_CARDS, or null. Checked on disk, so the site never asks for a
 * missing image.
 */
function setImage(code: string): string | null {
  const config = useRuntimeConfig()
  const card = SET_IMAGE_CARDS[code]
  if (card) {
    return existsSync(join(resolve(config.imagesDir), `${card}.png`))
      ? `/images/cards/${card}.png`
      : null
  }
  return existsSync(join(resolve(config.setImagesDir), `${code}.webp`))
    ? `/images/sets/${code}.webp`
    : null
}

export function toSetResponse(row: {
  code: string
  name: string | null
  releasedAt: Date | null
  _count: { cards: number; products: number }
}): SetResponse {
  return {
    code: row.code,
    name: row.name,
    cardCount: row._count.cards,
    productCount: row._count.products,
    releasedAt: row.releasedAt?.toISOString().slice(0, 10) ?? null,
    image: setImage(row.code),
  }
}

/** Every set, by code. */
export async function listSets(): Promise<SetResponse[]> {
  const rows = await prisma.cardSet.findMany({
    select: SET_SELECT,
    orderBy: { code: 'asc' },
  })
  return rows.map(toSetResponse)
}

/** The :code route parameter, validated as a set code (400 otherwise). */
export async function readSetCode(event: H3Event): Promise<string> {
  const { code } = await getValidatedRouterParams(
    event,
    z.object({ code: SetCodeSchema }).parse,
  )
  return code
}

/** The set named by the :code route parameter, or a 404. */
export async function getSetOr404(event: H3Event): Promise<SetResponse> {
  const code = await readSetCode(event)
  const row = await prisma.cardSet.findUnique({
    where: { code },
    select: SET_SELECT,
  })
  if (!row) throw setNotFound(code)
  return toSetResponse(row)
}

export function setNotFound(code: string): Error {
  return createError({ statusCode: 404, message: `Set ${code} not found` })
}

// GET /api/cards/:code[?variant=p1]: a print by card number, the base print by default.
import { z } from 'zod'
import {
  ArtVariantSchema,
  CardCodeSchema,
  CardInputSchema,
  type CardResponse,
} from '#shared/schemas/card'

const ParamsSchema = z.object({ code: CardCodeSchema })
const QuerySchema = z.object({ variant: ArtVariantSchema.optional() })

export default defineEventHandler(async (event): Promise<CardResponse> => {
  const { code } = await getValidatedRouterParams(event, ParamsSchema.parse)
  const { variant } = await getValidatedQuery(event, QuerySchema.parse)

  const prints = await prisma.card.findMany({
    where: { code },
    include: { set: { select: { code: true } } },
  })
  const print = prints.find((p) => p.artVariant === (variant ?? null))
  if (!print) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Not Found',
      message: variant
        ? `Card ${code} has no variant ${variant}`
        : `Card ${code} not found`,
    })
  }

  const {
    id,
    set,
    setId: _setId,
    createdAt: _c,
    updatedAt: _u,
    ...fields
  } = print
  return {
    // Parsed with the shared schema so the response always has the documented shape.
    ...CardInputSchema.parse({ ...fields, set: set.code }),
    id,
    variants: prints
      .flatMap((p) => (p.artVariant ? [p.artVariant] : []))
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true })),
  }
})

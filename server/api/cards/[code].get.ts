// GET /api/cards/:code[?variant=p1]: a print by card number, the base print by default.
import { z } from 'zod'
import {
  ArtVariantSchema,
  CardCodeSchema,
  type CardResponse,
} from '#shared/schemas/card'

const ParamsSchema = z.object({ code: CardCodeSchema })
const QuerySchema = z.object({ variant: ArtVariantSchema.optional() })

export default defineEventHandler(async (event): Promise<CardResponse> => {
  const { code } = await getValidatedRouterParams(event, ParamsSchema.parse)
  const { variant } = await getValidatedQuery(event, QuerySchema.parse)

  const prints = await prisma.card.findMany({
    where: { code },
    include: CARD_INCLUDE,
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

  // Base print first, then the variants in their natural order (p2 before p10).
  const ordered = [...prints].sort((a, b) =>
    (a.artVariant ?? '').localeCompare(b.artVariant ?? '', 'en', {
      numeric: true,
    }),
  )
  return {
    ...toCardItem(print),
    variants: ordered.flatMap((p) => (p.artVariant ? [p.artVariant] : [])),
    prints: ordered.map((p) => ({
      id: p.id,
      artVariant: p.artVariant,
      rarity: p.rarity as CardResponse['rarity'],
      specialRarities: p.specialRarities as CardResponse['specialRarities'],
      language: p.language as CardResponse['language'],
    })),
  }
})

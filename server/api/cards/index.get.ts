// GET /api/cards: every print, filtered, sorted and paginated (see docs/api.md).
import {
  type CardListResponse,
  CardListQuerySchema,
} from '#shared/schemas/card-list'

export default defineEventHandler(async (event): Promise<CardListResponse> =>
  listCards(await getValidatedQuery(event, CardListQuerySchema.parse)),
)

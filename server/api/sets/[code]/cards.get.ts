// GET /api/sets/:code/cards: the prints of a set, with the filters, sort and pagination of
// GET /api/cards; the set parameter is replaced by the route's.
import {
  type CardListResponse,
  CardListQuerySchema,
} from '#shared/schemas/card-list'

export default defineEventHandler(async (event): Promise<CardListResponse> => {
  const set = await getSetOr404(event)
  const query = await getValidatedQuery(event, CardListQuerySchema.parse)
  return listCards({ ...query, set: [set.code] })
})

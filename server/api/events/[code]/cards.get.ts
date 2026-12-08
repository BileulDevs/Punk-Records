// GET /api/events/:code/cards: the prints of an event, with the filters, sort and pagination
// of GET /api/cards; the event parameter is replaced by the route's.
import {
  type CardListResponse,
  CardListQuerySchema,
} from '#shared/schemas/card-list'

export default defineEventHandler(async (event): Promise<CardListResponse> => {
  const found = await getEventOr404(event)
  const query = await getValidatedQuery(event, CardListQuerySchema.parse)
  return listCards({ ...query, event: [found.code] })
})

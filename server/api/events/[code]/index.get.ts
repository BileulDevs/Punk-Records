// GET /api/events/:code: one event, or a 404.
import type { EventResponse } from '#shared/schemas/card'

export default defineEventHandler((event): Promise<EventResponse> =>
  getEventOr404(event),
)

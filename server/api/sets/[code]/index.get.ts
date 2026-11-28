// GET /api/sets/:code: one set, or a 404.
import type { SetResponse } from '#shared/schemas/card'

export default defineEventHandler((event): Promise<SetResponse> =>
  getSetOr404(event),
)

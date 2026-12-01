// GET /api/sleeves/:slug: one sleeve, such as sleeve-15-enel (404 if there is none).
import type { SleeveResponse } from '#shared/schemas/sleeve'

export default defineEventHandler((event): Promise<SleeveResponse> =>
  getSleeveOr404(event),
)

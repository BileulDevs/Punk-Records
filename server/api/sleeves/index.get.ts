// GET /api/sleeves: every card sleeve (a few dozen at most, so no pagination).
import type { SleeveResponse } from '#shared/schemas/sleeve'

export default defineEventHandler((): Promise<SleeveResponse[]> =>
  listSleeves(),
)

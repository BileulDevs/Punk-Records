// GET /api/sets: every set with its number of prints (62, so no pagination).
import type { SetResponse } from '#shared/schemas/card'

export default defineEventHandler((): Promise<SetResponse[]> => listSets())

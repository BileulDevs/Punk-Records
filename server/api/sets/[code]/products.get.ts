// GET /api/sets/:code/products: the products holding booster packs of a set (404 for an
// unknown set; an empty list when it has none).
import type { ProductResponse } from '#shared/schemas/product'

export default defineEventHandler(async (event): Promise<ProductResponse[]> => {
  const set = await getSetOr404(event)
  return listSetProducts(set.code)
})

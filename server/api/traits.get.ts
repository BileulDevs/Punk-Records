// GET /api/traits: every trait printed on a card, sorted, for the catalogue's suggestions
// (a few hundred names, so no pagination).
export default defineEventHandler((): Promise<string[]> =>
  distinctValues('traits'),
)

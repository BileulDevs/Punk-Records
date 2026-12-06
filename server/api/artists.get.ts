// GET /api/artists: every illustrator credited on a card, sorted, for the catalogue's
// suggestions (a few hundred names, so no pagination).
export default defineEventHandler((): Promise<string[]> =>
  distinctValues('artists'),
)

// GET /api/openapi.json: OpenAPI 3.1 description of the public API (server/utils/openapi.ts).
export default defineEventHandler((event) =>
  openApiDocument(getRequestURL(event).origin),
)

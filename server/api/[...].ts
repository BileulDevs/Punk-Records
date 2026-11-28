// Any /api request no route matched: a JSON error instead of the Nuxt page.
// The public API is read-only, so another method than GET on it is a 405.
export default defineEventHandler((event) => {
  const readOnly = event.method === 'GET' || event.method === 'HEAD'
  throw createError(
    readOnly
      ? {
          statusCode: 404,
          message: `No API route matches ${event.path.split('?')[0]}`,
        }
      : {
          statusCode: 405,
          message: `${event.method} is not allowed: the API is read-only`,
        },
  )
})

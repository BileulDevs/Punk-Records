// GET /api/health: 200 when the app and the database answer, 503 otherwise.
// For monitoring and restarts: never cached, and nothing about the setup in the body.

/** Longest wait for the database before reporting it unreachable. */
const DB_TIMEOUT_MS = 2000

export interface HealthResponse {
  status: 'ok' | 'error'
  database: 'ok' | 'unreachable'
}

export default defineEventHandler(async (event): Promise<HealthResponse> => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    await Promise.race([
      prisma.$queryRaw`SELECT 1`,
      new Promise((_, reject) => {
        timer = setTimeout(
          () => reject(new Error(`no answer in ${DB_TIMEOUT_MS} ms`)),
          DB_TIMEOUT_MS,
        )
      }),
    ])
    return { status: 'ok', database: 'ok' }
  } catch (error) {
    // The cause goes to the server log only.
    console.error('Health check: database unreachable', error)
    setResponseStatus(event, 503)
    return { status: 'error', database: 'unreachable' }
  } finally {
    // A quick answer must not leave a timer pending for every health check.
    clearTimeout(timer)
  }
})

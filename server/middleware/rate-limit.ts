// Limit /api requests per client IP; /api/admin has its own, stricter counter.
// Runs before the route cache, so cached responses count too.
const limiter = createRateLimiter()

export default defineEventHandler((event) => {
  if (!/^\/api(\/|\?|$)/.test(event.path)) return
  const config = useRuntimeConfig(event).rateLimit
  const admin = /^\/api\/admin(\/|\?|$)/.test(event.path)
  // X-Forwarded-For is only trusted behind a proxy that sets it (NUXT_RATE_LIMIT_TRUST_PROXY).
  const ip = getRequestIP(event, { xForwardedFor: config.trustProxy })
  // No address: a call the server makes to itself while rendering a page (useFetch during
  // SSR), which must not use up a shared quota. Every request from outside has one in
  // production; behind `nuxt dev`'s proxy none do, so the limit only applies to builds.
  if (!ip) return
  const result = limiter.hit(
    `${admin ? 'admin' : 'api'}:${ip}`,
    admin ? config.adminMax : config.max,
    config.windowSeconds * 1000,
  )
  setResponseHeaders(event, {
    'RateLimit-Limit': String(result.limit),
    'RateLimit-Remaining': String(result.remaining),
    'RateLimit-Reset': String(result.resetSeconds),
  })
  if (!result.allowed) {
    setResponseHeader(event, 'Retry-After', result.resetSeconds)
    throw createError({
      statusCode: 429,
      message: `Too many requests: at most ${result.limit} per ${config.windowSeconds} s, retry in ${result.resetSeconds} s`,
    })
  }
})

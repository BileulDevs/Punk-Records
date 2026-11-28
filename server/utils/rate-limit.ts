// Fixed-window request counter per key (client IP), kept in memory.
// shortcut: one process only; with several server instances, move the counts to a shared
// store (Redis via unstorage) or rely on the CDN limits (US-44).

export interface RateLimitResult {
  allowed: boolean
  limit: number
  remaining: number
  /** Seconds until the window resets. */
  resetSeconds: number
}

export interface RateLimiter {
  hit(key: string, limit: number, windowMs: number): RateLimitResult
  /** Number of keys tracked, for tests. */
  size(): number
}

export function createRateLimiter(now: () => number = Date.now): RateLimiter {
  const windows = new Map<string, { count: number; resetAt: number }>()
  let nextPrune = 0

  return {
    hit(key, limit, windowMs) {
      const time = now()
      // Drop finished windows from time to time so the map does not grow forever.
      if (time >= nextPrune) {
        for (const [k, w] of windows) if (w.resetAt <= time) windows.delete(k)
        nextPrune = time + windowMs
      }
      let window = windows.get(key)
      if (!window || window.resetAt <= time) {
        window = { count: 0, resetAt: time + windowMs }
        windows.set(key, window)
      }
      window.count++
      return {
        allowed: window.count <= limit,
        limit,
        remaining: Math.max(0, limit - window.count),
        resetSeconds: Math.ceil((window.resetAt - time) / 1000),
      }
    },
    size: () => windows.size,
  }
}

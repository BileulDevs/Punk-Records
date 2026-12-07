import { fileURLToPath } from 'node:url'
import { fetch, setup } from '@nuxt/test-utils/e2e'
import { describe, expect, it } from 'vitest'
import { serverEnv } from '../db/helpers'

// A database URL nothing listens on: the health check must report it.
await setup({
  rootDir: fileURLToPath(new URL('../..', import.meta.url)),
  env: serverEnv({
    DATABASE_URL: 'postgresql://punk:punk@127.0.0.1:1/unreachable',
  }),
})

describe('GET /api/health without a database', () => {
  it('answers 503 without the cause', async () => {
    const response = await fetch('/api/health')
    expect(response.status).toBe(503)
    const text = await response.text()
    expect(JSON.parse(text)).toEqual({
      status: 'error',
      database: 'unreachable',
    })
    expect(text).not.toMatch(/127\.0\.0\.1|punk|ECONNREFUSED/)
  })
})

describe('pages without a database', () => {
  // A failed fetch is not a missing card: a 404 would make search engines drop the page.
  it.each(['/cards/OP01-001', '/sets/OP-01'])(
    '%s answers 5xx, not the not-found page',
    async (path) => {
      const response = await fetch(path)
      expect(response.status).toBeGreaterThanOrEqual(500)
      expect(await response.text()).not.toMatch(/Card not found|Set not found/)
    },
  )
})

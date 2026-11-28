import { fileURLToPath } from 'node:url'
import { $fetch, fetch, setup } from '@nuxt/test-utils/e2e'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import type { CardResponse } from '../../shared/schemas/card'
import { createTestClient, loadFixtures, testDatabaseUrl } from '../db/helpers'

await setup({
  rootDir: fileURLToPath(new URL('../..', import.meta.url)),
  env: { DATABASE_URL: testDatabaseUrl() },
})

const prisma = createTestClient()
beforeAll(() => loadFixtures(prisma))
afterAll(() => prisma.$disconnect())

describe('GET /api/cards/:code', () => {
  it('returns the base print with the variants of its number', async () => {
    const card = await $fetch<CardResponse>('/api/cards/EB01-023')
    expect(card).toMatchObject({
      id: 'EB01-023',
      code: 'EB01-023',
      artVariant: null,
      name: 'Edward Weevil',
      type: 'Character',
      set: 'EB-01',
      variants: ['p1', 'p2'],
    })
    expect(card).not.toHaveProperty('setId')
    expect(card).not.toHaveProperty('createdAt')
  })

  it('returns a variant with ?variant=', async () => {
    const card = await $fetch<CardResponse>('/api/cards/OP01-006?variant=r1')
    expect(card).toMatchObject({ id: 'OP01-006_r1', artVariant: 'r1' })
  })

  it('answers 404 for an unknown card or variant', async () => {
    for (const path of [
      '/api/cards/OP01-999',
      '/api/cards/OP01-001?variant=p9',
    ]) {
      const response = await fetch(path)
      expect(response.status).toBe(404)
      expect(await response.json()).toMatchObject({ statusCode: 404 })
    }
  })

  it('answers 400 for a malformed code or variant', async () => {
    for (const path of ['/api/cards/op01-1', '/api/cards/OP01-001?variant=x']) {
      expect((await fetch(path)).status).toBe(400)
    }
  })
})

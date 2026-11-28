import { fileURLToPath } from 'node:url'
import { $fetch, fetch, setup } from '@nuxt/test-utils/e2e'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import type { SetResponse } from '../../shared/schemas/card'
import type { CardListResponse } from '../../shared/schemas/card-list'
import { createTestClient, loadFixtures, serverEnv } from '../db/helpers'

await setup({
  rootDir: fileURLToPath(new URL('../..', import.meta.url)),
  env: serverEnv(),
})

const prisma = createTestClient()
beforeAll(() => loadFixtures(prisma))
afterAll(() => prisma.$disconnect())

describe('GET /api/sets', () => {
  it('lists every set by code with its number of prints', async () => {
    expect(await $fetch<SetResponse[]>('/api/sets')).toEqual([
      { code: 'EB-01', name: null, cardCount: 3 },
      { code: 'OP-01', name: null, cardCount: 5 },
      { code: 'OP-02', name: null, cardCount: 2 },
      { code: 'P', name: null, cardCount: 1 },
      { code: 'ST-11', name: null, cardCount: 1 },
    ])
  })
})

describe('GET /api/sets/:code', () => {
  it('returns one set', async () => {
    expect(await $fetch<SetResponse>('/api/sets/OP-01')).toEqual({
      code: 'OP-01',
      name: null,
      cardCount: 5,
    })
  })

  it('answers 404 for an unknown set and 400 for a malformed code', async () => {
    expect((await fetch('/api/sets/OP-99')).status).toBe(404)
    expect((await fetch('/api/sets/op01')).status).toBe(400)
  })
})

describe('GET /api/sets/:code/cards', () => {
  it('pages the prints of the set', async () => {
    const { data, meta } = await $fetch<CardListResponse>(
      '/api/sets/OP-01/cards?limit=2&page=2',
    )
    expect(meta).toEqual({ page: 2, limit: 2, total: 5 })
    expect(data.map((c) => c.id)).toEqual(['OP01-006', 'OP01-006_r1'])
  })

  it('applies the card filters, but not a set parameter', async () => {
    const { data } = await $fetch<CardListResponse>(
      '/api/sets/OP-01/cards?type=Character&variant=none&set=ST-11',
    )
    expect(data.map((c) => c.id)).toEqual(['OP01-006', 'OP01-037'])
  })

  it('answers 404 for an unknown set', async () => {
    expect((await fetch('/api/sets/OP-99/cards')).status).toBe(404)
  })

  it('answers 400 for a malformed code or an invalid filter', async () => {
    for (const path of [
      '/api/sets/op01/cards',
      '/api/sets/OP-01/cards?limit=0',
      '/api/sets/OP-01/cards?color=Pink',
    ]) {
      const response = await fetch(path)
      expect(response.status).toBe(400)
      expect((await response.json()).error.code).toBe('BAD_REQUEST')
    }
  })
})

describe('GET /api/health', () => {
  it('answers 200 with no setup detail when the database is reachable', async () => {
    const response = await fetch('/api/health')
    expect(response.status).toBe(200)
    expect(response.headers.get('cache-control')).toBe('no-store')
    expect(await response.json()).toEqual({ status: 'ok', database: 'ok' })
  })
})

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { fetch, setup } from '@nuxt/test-utils/e2e'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import type { CardInput } from '../../shared/schemas/card'
import {
  createTestClient,
  loadFixtures,
  serverEnv,
  TEST_ADMIN_TOKEN,
} from '../db/helpers'

await setup({
  rootDir: fileURLToPath(new URL('../..', import.meta.url)),
  env: serverEnv(),
})

const prisma = createTestClient()
beforeAll(() => loadFixtures(prisma))
afterAll(() => prisma.$disconnect())

const fixtures: CardInput[] = JSON.parse(
  readFileSync(
    fileURLToPath(
      new URL('../fixtures/normalized/OP-01.json', import.meta.url),
    ),
    'utf8',
  ),
)
const otama = fixtures.find((c) => c.code === 'OP01-006' && !c.artVariant)!
/** A print the fixtures lack: Otama's second reprint. */
const newPrint: CardInput = { ...otama, artVariant: 'r2', sourceUrl: null }

const admin = (method: string, path: string, body?: unknown) =>
  fetch(`/api/admin/cards${path}`, {
    method,
    headers: {
      authorization: `Bearer ${TEST_ADMIN_TOKEN}`,
      'content-type': 'application/json',
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  })

describe('admin card routes', () => {
  it('refuse every write without the token', async () => {
    for (const [method, path] of [
      ['POST', ''],
      ['PUT', '/OP01-006'],
      ['DELETE', '/OP01-006'],
    ] as const) {
      const response = await fetch(`/api/admin/cards${path}`, {
        method,
        headers: { 'content-type': 'application/json' },
        body: method === 'DELETE' ? undefined : JSON.stringify(otama),
      })
      expect(response.status, method).toBe(401)
    }
    expect(await prisma.card.count()).toBe(12)
  })

  it('creates a print as MANUAL, then refuses it a second time', async () => {
    const response = await admin('POST', '', newPrint)
    expect(response.status).toBe(201)
    expect(response.headers.get('location')).toBe(
      '/api/cards/OP01-006?variant=r2',
    )
    expect(await response.json()).toMatchObject({
      id: 'OP01-006_r2',
      set: 'OP-01',
      source: 'MANUAL',
    })
    const row = await prisma.card.findUniqueOrThrow({
      where: { id: 'OP01-006_r2' },
    })
    expect(row).toMatchObject({ source: 'MANUAL', searchName: 'otama' })

    const again = await admin('POST', '', newPrint)
    expect(again.status).toBe(409)
    expect((await again.json()).error.code).toBe('CONFLICT')
  })

  it('validates the body with the card schema, set included', async () => {
    const { name: _name, ...nameless } = otama
    const invalid = await admin('POST', '', { ...nameless, cost: -1 })
    expect(invalid.status).toBe(400)
    const paths = (await invalid.json()).error.details.map(
      (d: { path: string }) => d.path,
    )
    expect(paths).toEqual(expect.arrayContaining(['name', 'cost']))

    const unknownSet = await admin('POST', '', {
      ...newPrint,
      artVariant: 'r3',
      set: 'OP-99',
    })
    expect(unknownSet.status).toBe(400)
    expect((await unknownSet.json()).error.details).toEqual([
      { path: 'set', message: 'Unknown set OP-99' },
    ])
  })

  it('replaces a print, which becomes MANUAL', async () => {
    const response = await admin('PUT', '/OP01-006', { ...otama, power: 1000 })
    expect(response.status).toBe(200)
    expect(await response.json()).toMatchObject({
      id: 'OP01-006',
      power: 1000,
      source: 'MANUAL',
    })
    expect(
      await prisma.card.findUniqueOrThrow({ where: { id: 'OP01-006' } }),
    ).toMatchObject({ power: 1000, source: 'MANUAL' })
  })

  it('refuses a PUT whose body is another print, or an unknown print', async () => {
    const mismatch = await admin('PUT', '/OP01-006', newPrint)
    expect(mismatch.status).toBe(400)
    expect((await mismatch.json()).error.details[0].path).toBe('code')

    const missing = await admin('PUT', '/OP01-006_r9', {
      ...otama,
      artVariant: 'r9',
    })
    expect(missing.status).toBe(404)
    expect((await admin('PUT', '/bad', otama)).status).toBe(400)
  })

  it('deletes a print once', async () => {
    const response = await admin('DELETE', '/OP01-006_r2')
    expect(response.status).toBe(204)
    expect(
      await prisma.card.findUnique({ where: { id: 'OP01-006_r2' } }),
    ).toBeNull()
    expect((await admin('DELETE', '/OP01-006_r2')).status).toBe(404)
  })
})

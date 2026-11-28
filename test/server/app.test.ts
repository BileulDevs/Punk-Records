import { fileURLToPath } from 'node:url'
import { $fetch, setup } from '@nuxt/test-utils/e2e'
import { describe, expect, it } from 'vitest'

await setup({ rootDir: fileURLToPath(new URL('../..', import.meta.url)) })

describe('server setup', () => {
  it('serves the app over HTTP', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('<!DOCTYPE html>')
  })
})

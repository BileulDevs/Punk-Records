import { fileURLToPath } from 'node:url'
import { $fetch, setup } from '@nuxt/test-utils/e2e'
import { describe, expect, it } from 'vitest'

await setup({ rootDir: fileURLToPath(new URL('../..', import.meta.url)) })

describe('server setup', () => {
  it('serves the app over HTTP', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('<!DOCTYPE html>')
  })

  it('renders the home page with a search form sent to /cards', async () => {
    const html = await $fetch<string>('/')
    expect(html).toMatch(/<html\s+lang="fr"/)
    expect(html).toMatch(/<form[^>]*action="\/cards"[^>]*method="get"/)
    expect(html).toMatch(/<input[^>]*name="q"/)
  })
})

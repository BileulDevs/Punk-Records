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

describe('accessibility basics', () => {
  it('offers a skip link to the main content and labels the navigation', async () => {
    const html = await $fetch<string>('/')
    expect(html).toContain('href="#main"')
    expect(html).toContain('id="main"')
    expect(html).toContain('aria-label="Navigation principale"')
  })

  it('names the generic 404 page in French', async () => {
    const html = await $fetch<string>('/nope', {
      headers: { accept: 'text/html' },
      ignoreResponseError: true,
    })
    // Nuxt's English message stays in the serialized error payload, not in the page.
    expect(html).toContain('<title>Page introuvable · Punk-Records</title>')
    expect(html).toMatch(/<h1[^>]*>Page introuvable<\/h1>/)
  })
})

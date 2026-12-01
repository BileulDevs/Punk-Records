import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { readSetReleases } from '../../scripts/import'

const file = fileURLToPath(
  new URL('../../data/set-releases.json', import.meta.url),
)

describe('set release dates', () => {
  it('reads a valid date for every set but the promos', async () => {
    const releases = await readSetReleases(file)
    expect(releases.size).toBe(61)
    expect(releases.has('P')).toBe(false)
    expect(releases.get('OP-01')?.toISOString().slice(0, 10)).toBe('2022-12-02')
    for (const date of releases.values())
      expect(Number.isNaN(date.getTime())).toBe(false)
  })

  it('reads nothing without the file', async () => {
    expect((await readSetReleases(undefined)).size).toBe(0)
  })
})

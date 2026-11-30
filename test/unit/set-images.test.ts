import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { SetImagesSchema, setImageTargets } from '../../scripts/set-images'

const read = (file: string) =>
  JSON.parse(
    readFileSync(
      fileURLToPath(new URL(`../../data/${file}`, import.meta.url)),
      'utf8',
    ),
  )

describe('set images', () => {
  it('lists an official image for every dated set', () => {
    const images = SetImagesSchema.parse(read('set-images.json'))
    expect(Object.keys(images).sort()).toEqual(
      Object.keys(read('set-releases.json')).sort(),
    )
    for (const url of Object.values(images))
      expect(url).toMatch(/^https:\/\/en\.onepiece-cardgame\.com\/.+\.webp$/)
  })

  it('only downloads the images not on disk yet', () => {
    expect(
      setImageTargets(
        { 'OP-01': 'https://a.test/1.webp', 'OP-02': 'https://a.test/2.webp' },
        new Set(['OP-01.webp']),
      ),
    ).toEqual([{ code: 'OP-02', url: 'https://a.test/2.webp' }])
  })
})

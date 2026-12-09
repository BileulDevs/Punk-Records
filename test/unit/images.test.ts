import { describe, expect, it } from 'vitest'
import { sep } from 'node:path'
import {
  donImagesDir,
  imagesDir,
  imageTargets,
  webpOptionsFor,
} from '../../scripts/images'
import { CARD_WEBP, TCG_CARD_WEBP } from '../../scripts/webp'

const card = (code: string, artVariant: string | null, set: string) => ({
  code,
  artVariant,
  set,
  imageUrl: `https://en.onepiece-cardgame.com/images/cardlist/card/${artVariant ? `${code}_${artVariant}` : code}.png`,
})

describe('imageTargets', () => {
  const cards = [
    card('OP01-001', null, 'OP-01'),
    card('OP01-001', 'p1', 'OP-01'),
    card('ST11-005', null, 'ST-11'),
    { ...card('P-001', null, 'P'), imageUrl: null },
  ]

  it('lists the images not on disk yet as WebP, named by print id', () => {
    // A PNG left from before the WebP switch does not count: the site serves the WebP.
    expect(
      imageTargets(cards, new Set(['OP01-001.webp', 'OP01-001_p1.png'])),
    ).toEqual([
      {
        id: 'OP01-001_p1',
        url: 'https://en.onepiece-cardgame.com/images/cardlist/card/OP01-001_p1.png',
      },
      {
        id: 'ST11-005',
        url: 'https://en.onepiece-cardgame.com/images/cardlist/card/ST11-005.png',
      },
    ])
  })

  it('keeps only the chosen sets', () => {
    expect(imageTargets(cards, new Set(), ['ST-11']).map((t) => t.id)).toEqual([
      'ST11-005',
    ])
  })

  it('fetches again an image on disk from another URL than its print', () => {
    const [base, p1] = cards
    const existing = new Set(['OP01-001.webp', 'OP01-001_p1.webp'])
    const sources = {
      'OP01-001': base!.imageUrl!,
      'OP01-001_p1': 'https://example.com/old.png',
    }
    expect(
      imageTargets([base!, p1!], existing, [], sources).map((t) => t.id),
    ).toEqual(['OP01-001_p1'])
  })
})

describe('donImagesDir', () => {
  it('defaults to data/images/don and follows NUXT_DON_IMAGES_DIR', () => {
    const slash = (path: string) => path.split(sep).join('/')
    expect(slash(donImagesDir({}))).toMatch(/\/data\/images\/don$/)
    expect(slash(donImagesDir({ NUXT_DON_IMAGES_DIR: '/srv/don' }))).toMatch(
      /\/srv\/don$/,
    )
  })
})

describe('imagesDir', () => {
  it('defaults to data/images/cards and follows NUXT_IMAGES_DIR', () => {
    const slash = (path: string) => path.split(sep).join('/')
    expect(slash(imagesDir({}))).toMatch(/\/data\/images\/cards$/)
    expect(slash(imagesDir({ NUXT_IMAGES_DIR: '/srv/images' }))).toMatch(
      /\/srv\/images$/,
    )
  })
})

describe('webpOptionsFor', () => {
  it('rounds the corners of the TCGplayer images only', () => {
    expect(
      webpOptionsFor(
        'https://tcgplayer-cdn.tcgplayer.com/product/686406_in_1000x1000.jpg',
      ),
    ).toBe(TCG_CARD_WEBP)
    expect(
      webpOptionsFor(
        'https://en.onepiece-cardgame.com/images/cardlist/card/OP01-001.png',
      ),
    ).toBe(CARD_WEBP)
  })
})

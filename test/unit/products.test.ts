import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { imageTargets, readProducts } from '../../scripts/products'
import { ProductsSchema } from '../../shared/schemas/product'

const file = fileURLToPath(new URL('../../data/products.json', import.meta.url))
const fixtures = fileURLToPath(
  new URL('../fixtures/images-products', import.meta.url),
)

describe('data/products.json', () => {
  it('holds the booster packagings of the official product list', async () => {
    const products = await readProducts(file)
    const count = (kind: string) =>
      products.filter((p) => p.kind === kind).length
    expect(count('DOUBLE_PACK')).toBe(13)
    expect(count('ILLUSTRATION_BOX')).toBe(11)
    expect(count('TIN')).toBe(3)
    expect(count('BOOSTER_SET')).toBe(1)
    expect(
      products.filter((p) => p.sets.includes('OP-01')).map((p) => p.slug),
    ).toEqual(['treasure-boosters-set'])
  })
})

describe('ProductsSchema', () => {
  const product = {
    slug: 'dp01',
    name: 'Double Pack Set Vol.1 [DP-01]',
    kind: 'DOUBLE_PACK',
    contents: '2 boosters OP-04',
    sets: ['OP-04'],
    sourceUrl: 'https://en.onepiece-cardgame.com/products/other/dp01.php',
  }

  it('rejects a duplicate slug, a product without set and a bad slug', () => {
    expect(ProductsSchema.safeParse([product]).success).toBe(true)
    expect(ProductsSchema.safeParse([product, product]).success).toBe(false)
    expect(ProductsSchema.safeParse([{ ...product, sets: [] }]).success).toBe(
      false,
    )
    expect(
      ProductsSchema.safeParse([{ ...product, slug: '../dp01' }]).success,
    ).toBe(false)
  })
})

describe('imageTargets', () => {
  it('skips products without an image URL or with an image on disk', () => {
    const image = { imageUrl: 'https://example.com/a.webp' }
    const products = ProductsSchema.parse([
      {
        slug: 'dp01',
        name: 'On disk',
        kind: 'DOUBLE_PACK',
        contents: '-',
        sets: ['OP-04'],
        sourceUrl: 'https://example.com/dp01',
        ...image,
      },
      {
        slug: 'dp02',
        name: 'To download',
        kind: 'DOUBLE_PACK',
        contents: '-',
        sets: ['OP-05'],
        sourceUrl: 'https://example.com/dp02',
        ...image,
      },
      {
        slug: 'dp03',
        name: 'No image',
        kind: 'DOUBLE_PACK',
        contents: '-',
        sets: ['OP-06'],
        sourceUrl: 'https://example.com/dp03',
      },
    ])
    expect(imageTargets(products, fixtures)).toEqual([
      { slug: 'dp02', url: 'https://example.com/a.webp' },
    ])
  })
})

import { describe, expect, it } from 'vitest'
import {
  isoDate,
  parseSleevePage,
  SleeveArtSchema,
} from '../../scripts/scrape-sleeves'

const OLD_PAGE = `<title>GOODS Official Sleeves 1 − PRODUCTS｜ONE PIECE CARD GAME</title>
<dl><dt>Product Name</dt><dd><ul>
<li>・Official Sleeves 1 Monkey.D.Luffy</li>
<li>・Official Sleeves 1 Eustass&quot;Captain&quot;Kid</li></ul></dd>
<dt>Release Date</dt><dd>December 2, 2022</dd>
<dt>Contents</dt><dd>Total 2 types</dd></dl>
<img src="../../images/products/other/sleeve001/mv_01.jpg?v6">
<h2>RELATED PAGE</h2>`

const NEW_PAGE = `<title>OFFICIAL CARD SLEEVES 17 | ONE PIECE CARD GAME</title>
<dl><dt>Release Date</dt><dd>December 18, 2026</dd>
<dt>Number of Types</dt><dd>Total 2 types<ul><li>・Saint Gunko</li><li>・Loki</li></ul></dd>
<dt>Contents</dt><dd>1 set: 70 sleeves</dd>
<dt>Available at</dt><dd><ul><li>・</li><li>UK Games Expo</li></ul></dd></dl>
<img data-src="/onepiececg/bccard/jp/products/a/img_item01.webp">
<img data-src="/onepiececg/bccard/jp/products/c/img_item03.webp">
<img data-src="/onepiececg/bccard/jp/products/b/img_item02.webp">
<img data-src="/onepiececg/bccard/en/products/other/img_item01.webp">
<h2>RELATED PRODUCTS</h2>`

describe('parseSleevePage', () => {
  it('reads an old page: designs named after the product, no art of their own', () => {
    const sleeves = parseSleevePage(
      OLD_PAGE,
      'https://en.onepiece-cardgame.com/products/other/sleeve001.php',
      '001',
    )
    expect(sleeves).toEqual([
      expect.objectContaining({
        slug: 'sleeve001-monkey-d-luffy',
        name: 'Official Sleeves 1 – Monkey.D.Luffy',
        character: 'Monkey.D.Luffy',
        releasedAt: '2022-12-02',
        obtainedFrom: ['Official Sleeves 1'],
        imageUrl: null,
      }),
      expect.objectContaining({
        slug: 'sleeve001-eustass-captain-kid',
        character: 'Eustass"Captain"Kid',
      }),
    ])
  })

  it('reads a new page: each design gets its own art in order, shops are not designs', () => {
    const sleeves = parseSleevePage(
      NEW_PAGE,
      'https://en.onepiece-cardgame.com/products/sleeve047.html',
      '047',
    )
    expect(sleeves.map((s) => [s.character, s.imageUrl])).toEqual([
      [
        'Saint Gunko',
        'https://en.onepiece-cardgame.com/onepiececg/bccard/jp/products/b/img_item02.webp',
      ],
      [
        'Loki',
        'https://en.onepiece-cardgame.com/onepiececg/bccard/jp/products/c/img_item03.webp',
      ],
    ])
    expect(sleeves[0]!.name).toBe('OFFICIAL CARD SLEEVES 17 – Saint Gunko')
  })

  it('numbers the designs of a page that only gives their count', () => {
    const html = OLD_PAGE.replace(/<li>・[^<]*<\/li>/g, '')
    expect(
      parseSleevePage(html, 'https://x.test/sleeve015.php', '015').map((s) => [
        s.slug,
        s.character,
      ]),
    ).toEqual([
      ['sleeve015-1', undefined],
      ['sleeve015-2', undefined],
    ])
  })
})

describe('parseSleevePage, a sleeve sold alone', () => {
  it('makes the product the design, with its main picture and not a related one', () => {
    const html = `<title>Limited Card Sleeve - Coliseum Edition | ONE PIECE CARD GAME</title>
<dl><dt>Release Date</dt><dd>September 4, 2026</dd><dt>Contents</dt><dd>1 set</dd></dl>
<img data-src="/onepiececg/bccard/jp/product/x/img.webp">
<h2>RELATED</h2><img data-src="/onepiececg/bccard/en/product/y/img_item01.webp">`
    expect(
      parseSleevePage(html, 'https://x.test/products/sleeve043.html', '043'),
    ).toEqual([
      {
        slug: 'sleeve043',
        name: 'Limited Card Sleeve - Coliseum Edition',
        releasedAt: '2026-09-04',
        obtainedFrom: ['Limited Card Sleeve - Coliseum Edition'],
        sourceUrl: 'https://x.test/products/sleeve043.html',
        imageUrl: 'https://x.test/onepiececg/bccard/jp/product/x/img.webp',
      },
    ])
  })

  it('takes img_item01 when the page has no img.webp', () => {
    const html = `<title>Limited Card Sleeve - Luffy | ONE PIECE CARD GAME</title>
<dl><dt>Release Date</dt><dd>September 4, 2026</dd><dt>Contents</dt><dd>1 set</dd></dl>
<img data-src="/a/img_item01.webp"><h2>RELATED</h2><img data-src="/b/img_item01.webp">`
    const [sleeve] = parseSleevePage(
      html,
      'https://x.test/products/sleeve045.html',
      '045',
    )
    expect(sleeve!.imageUrl).toBe('https://x.test/a/img_item01.webp')
  })
})

describe('SleeveArtSchema', () => {
  it('accepts a sleeve slug with an https picture, and nothing else', () => {
    const url =
      'https://tcgplayer-cdn.tcgplayer.com/product/454688_in_1000x1000.jpg'
    expect(SleeveArtSchema.safeParse({ 'sleeve001-kaido': url }).success).toBe(
      true,
    )
    expect(SleeveArtSchema.safeParse({ kaido: url }).success).toBe(false)
    expect(
      SleeveArtSchema.safeParse({ 'sleeve001-kaido': 'http://x.test/a.jpg' })
        .success,
    ).toBe(false)
  })
})

describe('isoDate', () => {
  it('reads an English date, and nothing else', () => {
    expect(isoDate('November 8, 2024')).toBe('2024-11-08')
    expect(isoDate('TBA')).toBeUndefined()
  })
})

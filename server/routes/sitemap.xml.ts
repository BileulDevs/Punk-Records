// GET /sitemap.xml: the site pages, every set and every print (about 5,200 URLs, well under
// the 50,000 a sitemap may hold). Built from the database on each request (a few ms).
const PAGES = [
  '/',
  '/cards',
  '/sets',
  '/banlist',
  '/api-docs',
  '/api-docs/swagger',
  '/about',
]

const escape = (text: string) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

export default defineEventHandler(async (event) => {
  const site = siteUrl(event)
  const [sets, cards] = await Promise.all([
    prisma.cardSet.findMany({
      select: { code: true, updatedAt: true },
      orderBy: { code: 'asc' },
    }),
    prisma.card.findMany({
      select: { code: true, artVariant: true, updatedAt: true },
      orderBy: { id: 'asc' },
    }),
  ])
  const entries = [
    ...PAGES.map((path) => ({ path, updatedAt: null })),
    ...sets.map((s) => ({ path: `/sets/${s.code}`, updatedAt: s.updatedAt })),
    ...cards.map((c) => ({
      path: `/cards/${c.code}${c.artVariant ? `?variant=${c.artVariant}` : ''}`,
      updatedAt: c.updatedAt,
    })),
  ]
  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      ({ path, updatedAt }) =>
        `<url><loc>${escape(site + path)}</loc>${
          updatedAt
            ? `<lastmod>${updatedAt.toISOString().slice(0, 10)}</lastmod>`
            : ''
        }</url>`,
    ),
    '</urlset>',
    '',
  ].join('\n')
})

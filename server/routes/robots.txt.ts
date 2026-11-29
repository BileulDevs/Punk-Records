// GET /robots.txt: crawl the site, not the JSON API, and find every page in the sitemap.
export default defineEventHandler((event) => {
  setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return [
    'User-agent: *',
    'Disallow: /api/',
    `Sitemap: ${siteUrl(event)}/sitemap.xml`,
    '',
  ].join('\n')
})

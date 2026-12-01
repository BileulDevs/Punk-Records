// The API route cache (routeRules swr) sends "s-maxage=…, stale-while-revalidate": a
// lifetime for shared caches only. Browsers then guess their own from Last-Modified and
// keep serving stale data after a change, on client-side navigation. Its 304 even says
// "public, max-age=3600", which would make a revalidated copy fresh for an hour.
// Every API cache-control gets max-age=0 instead: browsers revalidate each time, with the
// ETag, a cheap 304 when nothing changed. Rewritten where it is set, as the 304 is sent
// without going through beforeResponse.
const sharedOnly = (value: string) =>
  [
    'max-age=0',
    ...value
      .split(',')
      .map((d) => d.trim())
      .filter((d) => d.startsWith('s-maxage') || d.startsWith('stale-')),
  ].join(', ')

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('request', (event) => {
    if (!event.path.startsWith('/api/')) return
    const res = event.node.res
    const setHeader = res.setHeader.bind(res)
    res.setHeader = (name, value) =>
      setHeader(
        name,
        name.toLowerCase() === 'cache-control' &&
          String(value).includes('s-maxage')
          ? sharedOnly(String(value))
          : value,
      )
  })
})

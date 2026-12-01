import type { LocationQuery } from 'vue-router'

/** Values of a query parameter, whether repeated (?a=1&a=2) or comma-separated (?a=1,2). */
export function queryValues(query: LocationQuery, key: string): string[] {
  return [query[key] ?? []]
    .flat()
    .flatMap((v) => (v ?? '').split(','))
    .filter(Boolean)
}

/** First value of a query parameter, or ''. */
export function queryValue(query: LocationQuery, key: string): string {
  return queryValues(query, key)[0] ?? ''
}

/** Query from a filter form: empty fields dropped, repeated names kept as lists. */
export function formQuery(form: HTMLFormElement): Record<string, string[]> {
  const query: Record<string, string[]> = {}
  for (const [key, value] of new FormData(form)) {
    if (typeof value === 'string' && value.trim() !== '') {
      ;(query[key] ??= []).push(value.trim())
    }
  }
  return query
}

/** A URL without its empty query parameters: "?rarity=&sort=id" → "?sort=id". */
export function withoutEmptyParams(url: string): string {
  const parsed = new URL(url, 'http://relative.invalid')
  const kept = [...parsed.searchParams].filter(([, value]) => value !== '')
  parsed.search = new URLSearchParams(kept).toString()
  return url.startsWith('/') && parsed.origin === 'http://relative.invalid'
    ? `${parsed.pathname}${parsed.search}${parsed.hash}`
    : parsed.toString()
}

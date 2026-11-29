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

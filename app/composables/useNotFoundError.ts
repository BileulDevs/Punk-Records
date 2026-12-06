import type { Ref } from 'vue'

/** Status codes that mean the code in the URL matches nothing (400: malformed code). */
const NOT_FOUND_STATUSES = new Set([400, 404])

/**
 * Shows the site's error page when a page's main fetch fails. An unknown or malformed code
 * in the URL gets the 404 page with `message`; any other failure (database down…) keeps its
 * own 5xx status, so search engines retry the page instead of dropping it. On the first
 * render it throws, so the server answers with that status; on a later navigation in the
 * browser it watches the fetch error and switches to the error page. Call it in setup,
 * right after the `await useFetch()` it guards.
 */
export function useNotFoundError(
  error: Ref<{ statusCode?: number } | null | undefined>,
  message: string,
): void {
  const toError = (value: { statusCode?: number }) => {
    const statusCode = value.statusCode ?? 500
    return NOT_FOUND_STATUSES.has(statusCode)
      ? { statusCode: 404, statusMessage: message }
      : { statusCode }
  }
  if (error.value) throw createError({ ...toError(error.value), fatal: true })
  watch(error, (value) => {
    if (value) showError(toError(value))
  })
}

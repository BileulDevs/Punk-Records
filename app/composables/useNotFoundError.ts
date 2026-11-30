import type { Ref } from 'vue'

/**
 * Shows the site's 404 page when a page's main fetch fails (unknown or malformed code in
 * the URL). On the first render it throws, so the server answers with status 404; on a
 * later navigation in the browser it watches the fetch error and switches to the error
 * page. Call it in setup, right after the `await useFetch()` it guards.
 */
export function useNotFoundError(error: Ref<unknown>, message: string): void {
  const notFound = { statusCode: 404, statusMessage: message }
  if (error.value) throw createError({ ...notFound, fatal: true })
  watch(error, (value) => {
    if (value) showError(notFound)
  })
}

import type { Ref } from 'vue'

export interface MediaSize {
  /** Media query, widest first; the last one should be "all". */
  media: string
  size: number
}

/**
 * The size of the first media query that matches, kept up to date while the window is
 * resized. Used to page a grid by its column count, so a page always ends on a full row.
 * The server cannot know the screen: it renders the first (widest) size, and the browser
 * corrects it on mount.
 */
export function useMediaSize(sizes: MediaSize[]): Ref<number> {
  const size = ref(sizes[0]!.size)
  let queries: (MediaSize & { list: MediaQueryList })[] = []
  const update = () => {
    size.value = queries.find((q) => q.list.matches)?.size ?? sizes[0]!.size
  }
  onMounted(() => {
    queries = sizes.map((s) => ({ ...s, list: matchMedia(s.media) }))
    update()
    for (const q of queries) q.list.addEventListener('change', update)
  })
  onBeforeUnmount(() => {
    for (const q of queries) q.list.removeEventListener('change', update)
  })
  return size
}

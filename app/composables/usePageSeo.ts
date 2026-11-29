import type { MaybeRefOrGetter } from 'vue'

export interface PageSeo {
  /** Page title, without the site name (added by the title template). */
  title: string
  /** Search result snippet, cut to about 160 characters. */
  description: string
  /** Absolute or site-relative image for link previews. */
  image?: string | null
}

const DESCRIPTION_LENGTH = 160

/** Public address of the site: NUXT_PUBLIC_SITE_URL, else the address of the request. */
export function useSiteUrl(): string {
  const configured = useRuntimeConfig().public.siteUrl
  return (configured || useRequestURL().origin).replace(/\/$/, '')
}

/** Text shortened on a word boundary to fit a meta description. */
export function shorten(text: string, max = DESCRIPTION_LENGTH): string {
  const flat = text.replace(/\s+/g, ' ').trim()
  if (flat.length <= max) return flat
  return `${flat.slice(0, max - 1).replace(/\s+\S*$/, '')}…`
}

/**
 * Title, description, canonical URL and Open Graph / Twitter tags of a page. The canonical
 * URL keeps only the query parameters that change the content (page, variant).
 */
export function usePageSeo(seo: MaybeRefOrGetter<PageSeo>): void {
  const site = useSiteUrl()
  const route = useRoute()
  const meta = computed(() => toValue(seo))
  const url = computed(() => {
    const kept = new URLSearchParams()
    for (const key of ['variant', 'page']) {
      const value = queryValue(route.query, key)
      if (value && !(key === 'page' && value === '1')) kept.set(key, value)
    }
    const query = kept.toString()
    return `${site}${route.path}${query ? `?${query}` : ''}`
  })
  const image = computed(() => {
    const src = meta.value.image
    return src ? (src.startsWith('/') ? `${site}${src}` : src) : undefined
  })

  useSeoMeta({
    title: () => meta.value.title,
    description: () => shorten(meta.value.description),
    ogTitle: () => meta.value.title,
    ogDescription: () => shorten(meta.value.description),
    ogUrl: () => url.value,
    ogImage: () => image.value,
    twitterCard: () => (image.value ? 'summary_large_image' : 'summary'),
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}

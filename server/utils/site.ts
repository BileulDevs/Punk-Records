import type { H3Event } from 'h3'

/** Public address of the site: NUXT_PUBLIC_SITE_URL, else the address of the request. */
export function siteUrl(event: H3Event): string {
  const configured = useRuntimeConfig(event).public.siteUrl
  return (configured || getRequestURL(event).origin).replace(/\/$/, '')
}

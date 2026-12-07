import type { MaybeRefOrGetter } from 'vue'

/**
 * A schema.org JSON-LD block in the page head, for search engines. "<" is escaped so no
 * value (a card name, say) can close the script element.
 */
export function useJsonLd(
  data: MaybeRefOrGetter<Record<string, unknown>>,
): void {
  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: () =>
          JSON.stringify({
            '@context': 'https://schema.org',
            ...toValue(data),
          }).replace(/</g, '\\u003c'),
      },
    ],
  })
}

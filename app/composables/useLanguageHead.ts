/**
 * lang and og:locale following the interface language ("fr-FR" → lang="fr-FR", og fr_FR).
 * Called by app.vue and error.vue: the error page is rendered instead of app.vue.
 */
export function useLanguageHead(): void {
  const { locale, locales } = useI18n()
  const language = computed(
    () =>
      locales.value.find((l) => l.code === locale.value)?.language ?? 'en-US',
  )
  useHead({
    htmlAttrs: { lang: language },
    meta: [
      {
        property: 'og:locale',
        content: computed(() => language.value.replace('-', '_')),
      },
    ],
  })
}

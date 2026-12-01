<script setup lang="ts">
// "Cartes" becomes "Cartes · Punk-Records"; a page without a title is just the site name.
useHead({
  titleTemplate: (title) =>
    title && title !== 'Punk-Records'
      ? `${title} · Punk-Records`
      : 'Punk-Records',
  meta: [{ name: 'theme-color', content: '#0b0c10' }],
})

// lang and og:locale follow the interface language ("fr-FR" → lang="fr-FR", og fr_FR).
const { locale, locales } = useI18n()
const language = computed(
  () => locales.value.find((l) => l.code === locale.value)?.language ?? 'en-US',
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
</script>

<template>
  <NuxtLoadingIndicator color="var(--color-yolk)" :height="2" />
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

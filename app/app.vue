<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
// "Cartes" becomes "Cartes · Punk-Records"; a page without a title is just the site name.
useHead({
  titleTemplate: (title) =>
    title && title !== 'Punk-Records'
      ? `${title} · Punk-Records`
      : 'Punk-Records',
})
</script>

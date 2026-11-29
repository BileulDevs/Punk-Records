<template>
  <NuxtLayout>
    <div class="space-y-4 py-10 text-center">
      <p class="font-mono text-5xl font-bold text-cyan-300">
        {{ error.statusCode }}
      </p>
      <h1 class="text-2xl font-bold">{{ title }}</h1>
      <p class="text-slate-400">{{ message }}</p>
      <p class="flex justify-center gap-4">
        <button
          type="button"
          class="rounded-md bg-cyan-300 px-4 py-2 font-semibold text-ink hover:bg-cyan-200"
          @click="clearError({ redirect: '/cards' })"
        >
          Parcourir les cartes
        </button>
        <button
          type="button"
          class="rounded-md px-4 py-2 text-slate-300 hover:text-cyan-300"
          @click="clearError({ redirect: '/' })"
        >
          Accueil
        </button>
      </p>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const notFound = computed(() => props.error.statusCode === 404)
// A page's own 404 message (e.g. "Carte introuvable"), else a generic one: Nuxt's own
// "Page not found: /path" is in English.
const title = computed(() =>
  notFound.value
    ? props.error.statusMessage?.startsWith('Page not found')
      ? 'Page introuvable'
      : props.error.statusMessage || 'Page introuvable'
    : 'Une erreur est survenue',
)
const message = computed(() =>
  notFound.value
    ? 'Cette page n’existe pas, ou plus.'
    : 'Réessayez dans quelques instants.',
)

// Rendered instead of app.vue, so without its title template.
useHead({
  title: computed(() => `${title.value} · Punk-Records`),
  meta: [{ name: 'robots', content: 'noindex' }],
})
</script>

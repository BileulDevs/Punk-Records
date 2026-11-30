<template>
  <NuxtLayout>
    <div
      class="shell flex min-h-[70vh] flex-col items-start justify-center gap-6 py-20"
    >
      <p class="eyebrow flex items-center gap-3">
        <EggMark class="h-5 w-4 text-shell" />
        Erreur {{ error.statusCode }}
      </p>
      <p
        class="display text-[clamp(6rem,22vw,16rem)] leading-[0.8] text-transparent [-webkit-text-stroke:1.5px_var(--color-line-strong)]"
        aria-hidden="true"
      >
        {{ error.statusCode }}
      </p>
      <h1 class="display text-3xl sm:text-5xl">{{ title }}</h1>
      <p class="max-w-md text-muted">{{ message }}</p>
      <p class="flex flex-wrap gap-3 pt-2">
        <button
          type="button"
          class="btn btn-primary"
          @click="clearError({ redirect: '/cards' })"
        >
          Parcourir les cartes
        </button>
        <button
          type="button"
          class="btn btn-ghost"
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

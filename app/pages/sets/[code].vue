<template>
  <div v-if="set" class="space-y-6">
    <NuxtLink to="/sets" class="text-sm text-slate-400 hover:text-cyan-300">
      ← Tous les sets
    </NuxtLink>

    <header class="space-y-2">
      <p class="font-mono text-sm text-cyan-300">{{ set.code }}</p>
      <h1 class="text-2xl font-bold tracking-tight">
        {{ set.name ?? set.code }}
      </h1>
      <p class="text-sm text-slate-400">
        {{ set.cardCount.toLocaleString('fr-FR') }} impressions, variantes
        comprises ·
        <NuxtLink
          :to="{ path: '/cards', query: { set: set.code } }"
          class="text-cyan-300 hover:underline"
        >
          Filtrer ces cartes
        </NuxtLink>
      </p>
    </header>

    <p v-if="cardsError" role="alert" class="text-slate-400">
      Les cartes de ce set ne peuvent pas être chargées pour le moment.
    </p>
    <template v-else-if="cards">
      <CardGrid
        :cards="cards.data"
        :class="{ 'opacity-60': status === 'pending' }"
      />
      <PaginationNav v-bind="cards.meta" />
    </template>
  </div>
</template>

<script setup lang="ts">
import type { SetResponse } from '#shared/schemas/card'
import type { CardListResponse } from '#shared/schemas/card-list'

const route = useRoute()
const path = computed(
  () => `/api/sets/${encodeURIComponent(String(route.params.code))}`,
)
const page = computed(() => queryValue(route.query, 'page') || '1')

const [{ data: set, error }, { data: cards, error: cardsError, status }] =
  await Promise.all([
    useFetch<SetResponse>(path),
    useFetch<CardListResponse>(() => `${path.value}/cards`, {
      query: computed(() => ({ page: page.value })),
    }),
  ])

// Unknown or malformed set: the site's 404 page (see pages/cards/[code].vue).
const notFound = { statusCode: 404, statusMessage: 'Set introuvable' }
if (error.value) throw createError({ ...notFound, fatal: true })
watch(error, (value) => {
  if (value) showError(notFound)
})

usePageSeo(() => ({
  title: set.value ? `${set.value.code} · ${set.value.name ?? 'Set'}` : 'Set',
  description: set.value
    ? `Les ${set.value.cardCount} impressions du set ${set.value.name ?? set.value.code} du ONE PIECE Card Game, variantes comprises.`
    : '',
}))
</script>

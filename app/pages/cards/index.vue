<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-baseline justify-between gap-2">
      <h1 class="text-2xl font-bold tracking-tight">Cartes</h1>
      <p v-if="data" class="text-sm text-slate-400" aria-live="polite">
        {{ data.meta.total.toLocaleString('fr-FR') }}
        {{ data.meta.total > 1 ? 'impressions' : 'impression' }}
      </p>
    </div>

    <div class="grid gap-8 md:grid-cols-[16rem_1fr]">
      <aside>
        <button
          type="button"
          class="mb-3 w-full rounded-md border border-slate-700 px-4 py-2 text-left text-sm md:hidden"
          :aria-expanded="showFilters"
          aria-controls="card-filters"
          @click="showFilters = !showFilters"
        >
          {{ showFilters ? 'Masquer les filtres' : 'Afficher les filtres' }}
        </button>
        <div
          id="card-filters"
          :class="showFilters ? 'block' : 'hidden'"
          class="md:block"
        >
          <CardFilters :query="route.query" :sets="sets" />
        </div>
      </aside>

      <section aria-label="Résultats" class="min-w-0 space-y-6">
        <p v-if="status === 'pending' && !data" class="text-slate-400">
          Chargement des cartes…
        </p>

        <div
          v-else-if="error"
          role="alert"
          class="rounded-lg border border-red-400/50 bg-red-950/40 p-4 text-sm"
        >
          <p class="font-semibold">{{ errorMessage }}</p>
          <ul
            v-if="errorDetails.length"
            class="mt-2 list-inside list-disc text-slate-300"
          >
            <li v-for="detail in errorDetails" :key="detail.path">
              <code>{{ detail.path }}</code> : {{ detail.message }}
            </li>
          </ul>
          <NuxtLink
            to="/cards"
            class="mt-3 inline-block text-cyan-300 underline"
          >
            Réinitialiser les filtres
          </NuxtLink>
        </div>

        <div v-else-if="data && data.data.length === 0" class="text-slate-400">
          <p>Aucune carte ne correspond à ces filtres.</p>
          <NuxtLink to="/cards" class="text-cyan-300 underline">
            Réinitialiser les filtres
          </NuxtLink>
        </div>

        <template v-else-if="data">
          <CardGrid
            :cards="data.data"
            :class="{ 'opacity-60': status === 'pending' }"
          />
          <PaginationNav v-bind="data.meta" />
        </template>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SetResponse } from '#shared/schemas/card'
import type { CardListResponse } from '#shared/schemas/card-list'
import type { ApiErrorBody } from '#shared/schemas/error'
import type { FetchError } from 'ofetch'

const route = useRoute()
// The URL is the filter state: its query goes to the API as is, and the API validates it.
const { data, status, error } = await useFetch<
  CardListResponse,
  FetchError<ApiErrorBody>
>('/api/cards', { query: computed(() => route.query) })
const { data: sets } = await useFetch<SetResponse[]>('/api/sets')

const showFilters = ref(false)

const errorMessage = computed(() =>
  error.value?.statusCode === 400
    ? 'Certains filtres ne sont pas valides :'
    : 'Les cartes ne peuvent pas être chargées pour le moment.',
)
const errorDetails = computed(() => error.value?.data?.error.details ?? [])

usePageSeo(() => ({
  title: 'Cartes',
  description: `${data.value ? `${data.value.meta.total.toLocaleString('fr-FR')} impressions` : 'Toutes les cartes'} du ONE PIECE Card Game, à filtrer par nom, couleur, type, coût, puissance, set ou rareté.`,
}))
</script>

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

const filters = computed(() => activeFilters(route.query))

usePageSeo(() => ({
  title: 'Cartes',
  description: `${data.value ? `${data.value.meta.total.toLocaleString('fr-FR')} cartes` : 'Toutes les cartes'} du ONE PIECE Card Game, à filtrer par nom, couleur, type, coût, puissance, set ou rareté.`,
}))
</script>

<template>
  <div class="shell pt-12 sm:pt-16">
    <PageHeader eyebrow="01 — Catalogue" title="Cartes">
      <template #aside>
        <p class="font-mono text-sm text-muted" aria-live="polite">
          <template v-if="data">
            <span class="text-shell">{{
              data.meta.total.toLocaleString('fr-FR')
            }}</span>
            {{ data.meta.total > 1 ? 'cartes' : 'carte' }}
          </template>
        </p>
      </template>
    </PageHeader>

    <div class="grid gap-10 pt-8 lg:grid-cols-[17rem_1fr] xl:gap-14">
      <CardFilterPanel
        :query="route.query"
        :sets="sets"
        :active-count="filters.length"
      />
      <div class="min-w-0 space-y-8">
        <CardActiveFilters :filters="filters" />
        <CardResults
          :list="data"
          :pending="status === 'pending'"
          :error="error"
          reset-to="/cards"
        />
      </div>
    </div>
  </div>
</template>

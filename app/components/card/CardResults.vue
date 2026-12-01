<script setup lang="ts">
import type { CardListResponse } from '#shared/schemas/card-list'
import type { ApiErrorBody } from '#shared/schemas/error'
import type { FetchError } from 'ofetch'
import type { RouteLocationRaw } from 'vue-router'

/**
 * One page of a card list with its states: the API error (a 400 lists each invalid
 * parameter), an empty result, skeletons on the first load, the cards dimmed while the
 * next page loads, and the pagination. `resetTo` adds a link that clears the filters.
 */
const props = defineProps<{
  list: CardListResponse | null | undefined
  pending: boolean
  error: FetchError<ApiErrorBody> | null | undefined
  resetTo?: RouteLocationRaw
}>()

const invalid = computed(() => props.error?.statusCode === 400)
const details = computed(() => props.error?.data?.error.details ?? [])
</script>

<template>
  <section aria-label="Résultats" class="min-w-0">
    <StatePanel
      v-if="error"
      tone="error"
      :title="
        invalid
          ? 'Certains filtres ne sont pas valides'
          : 'Les cartes ne peuvent pas être chargées pour le moment'
      "
    >
      <ul v-if="details.length" class="space-y-1 text-left">
        <li v-for="detail in details" :key="detail.path">
          <code class="font-mono text-shell">{{ detail.path }}</code> :
          {{ detail.message }}
        </li>
      </ul>
      <p v-else>Réessayez dans quelques instants.</p>
      <template v-if="resetTo" #action>
        <NuxtLink :to="resetTo" class="btn btn-ghost"
          >Réinitialiser les filtres</NuxtLink
        >
      </template>
    </StatePanel>

    <StatePanel
      v-else-if="list && list.data.length === 0"
      title="Aucune carte ne correspond"
    >
      <p>Retirez un filtre ou essayez une autre orthographe du nom.</p>
      <template v-if="resetTo" #action>
        <NuxtLink :to="resetTo" class="btn btn-ghost"
          >Réinitialiser les filtres</NuxtLink
        >
      </template>
    </StatePanel>

    <div v-else class="space-y-12">
      <CardGrid
        :cards="list?.data"
        class="transition-opacity duration-300"
        :class="{ 'opacity-40': pending && list }"
        :aria-busy="pending"
      />
      <PaginationNav v-if="list" v-bind="list.meta" />
    </div>
  </section>
</template>

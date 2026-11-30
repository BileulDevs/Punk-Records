<template>
  <div class="shell pt-12 sm:pt-16">
    <header
      class="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-line pb-8"
    >
      <div>
        <p class="eyebrow">01 — Catalogue</p>
        <h1 class="display mt-3 text-5xl sm:text-7xl">Cartes</h1>
      </div>
      <p class="font-mono text-sm text-muted" aria-live="polite">
        <template v-if="data">
          <span class="text-shell">{{
            data.meta.total.toLocaleString('fr-FR')
          }}</span>
          {{ data.meta.total > 1 ? 'impressions' : 'impression' }}
        </template>
        <template v-else>&nbsp;</template>
      </p>
    </header>

    <div class="grid gap-10 pt-8 lg:grid-cols-[17rem_1fr] xl:gap-14">
      <aside>
        <button
          type="button"
          class="btn btn-ghost w-full justify-between lg:hidden"
          :aria-expanded="showFilters"
          aria-controls="card-filters"
          @click="showFilters = true"
        >
          Filtres et tri
          <span
            v-if="chips.length"
            class="rounded-full bg-yolk px-2 py-0.5 font-mono text-[0.6875rem] text-on-yolk"
            >{{ chips.length }}</span
          >
        </button>
        <!-- A full-screen sheet on small screens, a sticky column from lg up. -->
        <div
          id="card-filters"
          :class="
            showFilters
              ? 'fixed inset-0 z-[55] overflow-y-auto bg-page px-5 pb-10'
              : 'hidden'
          "
          class="lg:sticky lg:top-24 lg:block lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:pr-3 lg:[scrollbar-width:thin]"
          @keydown.esc="showFilters = false"
        >
          <div
            v-if="showFilters"
            class="sticky top-0 z-10 -mx-5 mb-4 flex h-16 items-center justify-between border-b border-line bg-page px-5 lg:hidden"
          >
            <p class="display">Filtres</p>
            <button
              ref="close"
              type="button"
              class="btn btn-ghost px-4"
              @click="showFilters = false"
            >
              Fermer
            </button>
          </div>
          <CardFilters
            :query="route.query"
            :sets="sets"
            @applied="showFilters = false"
          />
        </div>
      </aside>

      <section aria-label="Résultats" class="min-w-0 space-y-8">
        <ul v-if="chips.length" class="flex flex-wrap items-center gap-2">
          <li v-for="chip in chips" :key="chip.key">
            <NuxtLink
              :to="{ path: '/cards', query: chip.query }"
              class="group inline-flex items-center gap-2 rounded-full border border-line-strong py-1 pr-2 pl-3 text-xs text-shell transition-colors hover:border-yolk"
            >
              {{ chip.label }}
              <span
                class="flex size-4 items-center justify-center rounded-full bg-raised-2 text-muted transition-colors group-hover:bg-yolk group-hover:text-on-yolk"
                aria-hidden="true"
                >×</span
              >
              <span class="sr-only">(retirer ce filtre)</span>
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/cards" class="link ml-1 text-xs text-muted"
              >Tout effacer</NuxtLink
            >
          </li>
        </ul>

        <StatePanel
          v-if="error"
          tone="error"
          :title="
            error.statusCode === 400
              ? 'Certains filtres ne sont pas valides'
              : 'Les cartes ne peuvent pas être chargées pour le moment'
          "
        >
          <ul v-if="errorDetails.length" class="space-y-1 text-left">
            <li v-for="detail in errorDetails" :key="detail.path">
              <code class="font-mono text-shell">{{ detail.path }}</code> :
              {{ detail.message }}
            </li>
          </ul>
          <p v-else>Réessayez dans quelques instants.</p>
          <template #action>
            <NuxtLink to="/cards" class="btn btn-ghost"
              >Réinitialiser les filtres</NuxtLink
            >
          </template>
        </StatePanel>

        <StatePanel
          v-else-if="data && data.data.length === 0"
          title="Aucune carte ne correspond"
        >
          <p>Retirez un filtre ou essayez une autre orthographe du nom.</p>
          <template #action>
            <NuxtLink to="/cards" class="btn btn-ghost"
              >Réinitialiser les filtres</NuxtLink
            >
          </template>
        </StatePanel>

        <template v-else>
          <CardGrid
            :cards="data?.data"
            class="transition-opacity duration-300"
            :class="{ 'opacity-40': status === 'pending' && data }"
            :aria-busy="status === 'pending'"
          />
          <PaginationNav v-if="data" v-bind="data.meta" />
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

const chips = computed(() => activeFilters(route.query))
const errorDetails = computed(() => error.value?.data?.error.details ?? [])

// The filter sheet (small screens): focus its close button on open, lock the page behind.
const showFilters = ref(false)
const close = useTemplateRef('close')
watch(showFilters, async (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
  if (open) {
    await nextTick()
    close.value?.focus()
  }
})
onBeforeUnmount(() => (document.documentElement.style.overflow = ''))

usePageSeo(() => ({
  title: 'Cartes',
  description: `${data.value ? `${data.value.meta.total.toLocaleString('fr-FR')} impressions` : 'Toutes les cartes'} du ONE PIECE Card Game, à filtrer par nom, couleur, type, coût, puissance, set ou rareté.`,
}))
</script>

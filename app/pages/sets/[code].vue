<template>
  <div>
    <!-- Wrapped: the page transition needs a root element, not a v-if comment. -->
    <div v-if="set" class="shell pt-8 sm:pt-12">
      <nav aria-label="Fil d'Ariane">
        <ol
          class="flex flex-wrap items-center gap-2 font-mono text-xs text-muted"
        >
          <li><NuxtLink to="/sets" class="link">Sets</NuxtLink></li>
          <li aria-hidden="true">/</li>
          <li class="text-shell" aria-current="page">{{ set.code }}</li>
        </ol>
      </nav>

      <header
        class="relative mt-8 grid gap-8 overflow-hidden border-b border-line pb-10 lg:grid-cols-12 lg:items-end"
      >
        <!-- The code as a large outlined backdrop: the set's identity at a glance. -->
        <p
          class="display pointer-events-none absolute -top-4 right-0 text-[clamp(5rem,18vw,15rem)] leading-none text-transparent opacity-40 [-webkit-text-stroke:1px_var(--color-line-strong)] select-none"
          aria-hidden="true"
        >
          {{ set.code }}
        </p>
        <div class="relative lg:col-span-8">
          <p class="eyebrow">
            <span class="text-yolk">{{ set.code }}</span>
            <template v-if="name.kind"> · {{ name.kind }}</template>
          </p>
          <h1
            class="display mt-4 text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98]"
          >
            {{ name.title ?? set.code }}
          </h1>
        </div>
        <div
          class="relative flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-span-4 lg:justify-self-end"
        >
          <p class="font-mono text-sm text-muted">
            <span class="text-shell">{{
              set.cardCount.toLocaleString('fr-FR')
            }}</span>
            impressions, variantes comprises
          </p>
          <NuxtLink
            :to="{ path: '/cards', query: { set: set.code } }"
            class="btn btn-ghost"
          >
            Filtrer ces cartes <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </header>

      <div class="pt-10">
        <StatePanel
          v-if="cardsError"
          tone="error"
          title="Les cartes de ce set ne peuvent pas être chargées pour le moment"
        >
          <p>Réessayez dans quelques instants.</p>
        </StatePanel>
        <div v-else class="space-y-12">
          <CardGrid
            :cards="cards?.data"
            class="transition-opacity duration-300"
            :class="{ 'opacity-40': status === 'pending' && cards }"
            :aria-busy="status === 'pending'"
          />
          <PaginationNav v-if="cards" v-bind="cards.meta" />
        </div>
      </div>
    </div>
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

const name = computed(() => splitSetName(set.value?.name ?? null))

usePageSeo(() => ({
  title: set.value ? `${set.value.code} · ${name.value.title ?? 'Set'}` : 'Set',
  description: set.value
    ? `Les ${set.value.cardCount} impressions du set ${set.value.name ?? set.value.code} du ONE PIECE Card Game, variantes comprises.`
    : '',
}))
</script>

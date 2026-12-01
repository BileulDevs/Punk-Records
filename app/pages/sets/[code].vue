<script setup lang="ts">
import type { SetResponse } from '#shared/schemas/card'
import type { CardListResponse } from '#shared/schemas/card-list'
import type { ApiErrorBody } from '#shared/schemas/error'
import type { FetchError } from 'ofetch'

// The template keeps a root <div> even without a set: the page transition needs an
// element, not the comment a lone v-if leaves.

const route = useRoute()
const path = computed(
  () => `/api/sets/${encodeURIComponent(String(route.params.code))}`,
)
const page = computed(() => queryValue(route.query, 'page') || '1')

const [{ data: set, error }, { data: cards, error: cardsError, status }] =
  await Promise.all([
    useFetch<SetResponse>(path),
    useFetch<CardListResponse, FetchError<ApiErrorBody>>(
      () => `${path.value}/cards`,
      { query: computed(() => ({ page: page.value })) },
    ),
  ])
useNotFoundError(error, 'Set introuvable')

const name = computed(() => splitSetName(set.value?.name ?? null))

// In UTC: a date alone ("2022-12-02") must read the same day on the server and in the browser.
const releaseDate = computed(() =>
  set.value?.releasedAt
    ? new Date(set.value.releasedAt).toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : null,
)

usePageSeo(() => ({
  title: set.value ? `${set.value.code} · ${name.value.title ?? 'Set'}` : 'Set',
  description: set.value
    ? `Les ${set.value.cardCount} cartes du set ${set.value.name ?? set.value.code} du ONE PIECE Card Game, variantes comprises.`
    : '',
}))
</script>

<template>
  <div>
    <div v-if="set" class="shell pt-8 sm:pt-12">
      <BreadcrumbTrail
        :items="[{ label: 'Sets', to: '/sets' }, { label: set.code }]"
      />

      <header
        class="relative mt-8 grid gap-8 overflow-hidden border-b border-line pb-10 lg:grid-cols-12 lg:items-end"
      >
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
            cartes, variantes comprises
            <template v-if="releaseDate">
              <br />Sorti le <span class="text-shell">{{ releaseDate }}</span>
            </template>
          </p>
          <NuxtLink
            :to="{ path: '/cards', query: { set: set.code } }"
            class="btn btn-ghost"
          >
            Filtrer ces cartes <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </header>

      <CardResults
        :list="cards"
        :pending="status === 'pending'"
        :error="cardsError"
        class="pt-10"
      />
    </div>
  </div>
</template>

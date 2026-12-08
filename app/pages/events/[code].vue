<script setup lang="ts">
import type { EventResponse } from '#shared/schemas/card'
import type { CardListResponse } from '#shared/schemas/card-list'
import type { ApiErrorBody } from '#shared/schemas/error'
import type { FetchError } from 'ofetch'

// An event (a championship season): its header over its poster, then its cards, as a set page.
// The template keeps a root <div> even without an event: the page transition needs an
// element, not the comment a lone v-if leaves.

const route = useRoute()
const code = computed(() => String(route.params.code))
const page = computed(() => queryValue(route.query, 'page') || '1')
const path = computed(() => `/api/events/${encodeURIComponent(code.value)}`)

const [{ data: found, error }, { data: cards, error: cardsError, status }] =
  await Promise.all([
    useFetch<EventResponse>(path),
    useFetch<CardListResponse, FetchError<ApiErrorBody>>(
      () => `${path.value}/cards`,
      { query: computed(() => ({ page: page.value })) },
    ),
  ])
const { t } = useI18n()
const { number, date } = useFormat()
useNotFoundError(error, t('error.eventNotFound'))

/** Badge of each state: ongoing stands out in yellow, upcoming in blue, ended in red. */
const STATE_CLASSES = {
  ongoing: 'border-yolk/40 bg-yolk/10 text-yolk',
  upcoming: 'border-op-blue/40 bg-op-blue/10 text-op-blue',
  ended: 'border-op-red/40 bg-op-red/10 text-op-red',
} as const

const name = computed(() => splitSetName(found.value?.name ?? null))
// Shown as years and season ("2025-2026", "Season 1") or by its name, not as its code.
const label = computed(() =>
  eventLabel(code.value, found.value?.name ?? code.value),
)
const kind = computed(() =>
  label.value.championship ? name.value.kind : t('event.tournament'),
)
const season = computed(() =>
  label.value.season ? t('event.season', { n: label.value.season }) : null,
)
const fullLabel = computed(() =>
  [label.value.title, season.value].filter(Boolean).join(' · '),
)

usePageSeo(() => ({
  title: label.value.championship
    ? [kind.value, fullLabel.value].filter(Boolean).join(' ')
    : fullLabel.value,
  description: t('event.seo.description', {
    count: found.value?.cardCount ?? 0,
    name: found.value?.name ?? code.value,
  }),
}))
</script>

<template>
  <div>
    <div v-if="found" class="shell pt-8 sm:pt-12">
      <BreadcrumbTrail
        :items="[{ label: $t('nav.sets'), to: '/sets' }, { label: fullLabel }]"
      />

      <header
        class="relative isolate mt-8 grid gap-8 overflow-hidden border-b border-line pb-10 lg:grid-cols-12 lg:items-end"
      >
        <!-- The official poster, faded behind the title. -->
        <img
          v-if="found.image"
          :src="found.image"
          alt=""
          width="600"
          height="364"
          class="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-auto max-w-[60%] object-cover opacity-25 [mask-image:linear-gradient(to_left,black,transparent)]"
        />
        <div class="relative lg:col-span-8">
          <p class="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2">
            <span v-if="kind" class="text-yolk">{{ kind }}</span>
            <!-- Computed by the API from the dates: an ongoing event stands out. -->
            <span
              v-if="found.state"
              class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5"
              :class="STATE_CLASSES[found.state]"
            >
              <span
                v-if="found.state === 'ongoing'"
                class="size-1.5 rounded-full bg-yolk motion-safe:animate-pulse"
                aria-hidden="true"
              />
              {{ $t(`event.state.${found.state}`) }}
            </span>
          </p>
          <h1
            class="display mt-4 text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98]"
          >
            {{ label.title }}
          </h1>
          <p v-if="season" class="display mt-2 text-2xl text-muted sm:text-3xl">
            {{ season }}
          </p>
        </div>
        <div
          class="relative flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-span-4 lg:justify-self-end"
        >
          <p class="font-mono text-sm text-muted">
            <span class="text-shell">{{ number(found.cardCount) }}</span>
            {{ $t('set.cardsWithVariants') }}
            <template v-if="found.startDate && found.endDate">
              <br />
              <i18n-t keypath="event.dates" scope="global">
                <template #start>
                  <span class="text-shell">{{ date(found.startDate) }}</span>
                </template>
                <template #end>
                  <span class="text-shell">{{ date(found.endDate) }}</span>
                </template>
              </i18n-t>
            </template>
            <template v-if="found.location">
              <br />
              <span class="text-shell">{{ found.location }}</span>
            </template>
          </p>
          <NuxtLink
            :to="{ path: '/cards', query: { event: found.code } }"
            class="btn btn-ghost"
          >
            {{ $t('set.filterCards') }} <span aria-hidden="true">→</span>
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

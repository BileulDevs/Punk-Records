<script setup lang="ts">
import type { CardResponse } from '#shared/schemas/card'
import type { CardListResponse } from '#shared/schemas/card-list'
import type { SleeveResponse } from '#shared/schemas/sleeve'
import { searchKey } from '#shared/search'

/** Card shown when the URL names none. */
const DEFAULT_CARD = 'OP01-001'
/** Versions per page of the card search. */
const PAGE_SIZE = 16
/**
 * Sleeves per page, by the columns of the sleeve grid (3, 4 then 5, see its classes), so
 * a page always ends on a full row: 3 rows of 3 on a phone, 2 rows of 4, then 2 rows of 5.
 * Widest first; the server renders the wide case, the browser corrects it on mount.
 */
const SLEEVE_PAGE_SIZES = [
  { media: '(min-width: 1280px)', size: 10 },
  { media: '(min-width: 640px)', size: 8 },
  { media: 'all', size: 9 },
]
const SEARCH_DELAY_MS = 250

// The URL holds the choice and the card search (?sleeve=…&card=OP01-001_p1&q=nami&page=2),
// so a sleeved card can be shared and the pagination works as in the catalogue.
const route = useRoute()
const router = useRouter()

const { data: sleeves, error: sleevesError } =
  await useFetch<SleeveResponse[]>('/api/sleeves')
// Sleeves by name or character, filtered here: the whole list is already loaded.
const sleeveSearch = ref('')
// Only the sleeves with art can dress a card: the oldest have none on the official site.
const dressable = computed(() => (sleeves.value ?? []).filter((s) => s.image))
const shownSleeves = computed(() => {
  const key = searchKey(sleeveSearch.value)
  return dressable.value.filter((s) =>
    searchKey(`${s.name} ${s.character ?? ''}`).includes(key),
  )
})
const sleevesPerPage = ref(SLEEVE_PAGE_SIZES[0]!.size)
onMounted(() => {
  const queries = SLEEVE_PAGE_SIZES.map((s) => ({
    ...s,
    list: matchMedia(s.media),
  }))
  const update = () =>
    (sleevesPerPage.value = queries.find((q) => q.list.matches)!.size)
  update()
  for (const q of queries) q.list.addEventListener('change', update)
  onBeforeUnmount(() => {
    for (const q of queries) q.list.removeEventListener('change', update)
  })
})

// The list is paged here (?sleevePage=2); a new search starts back on its first page.
const sleevePage = computed(() => {
  const pages = Math.max(
    Math.ceil(shownSleeves.value.length / sleevesPerPage.value),
    1,
  )
  return Math.min(Number(queryValue(route.query, 'sleevePage')) || 1, pages)
})
const pagedSleeves = computed(() =>
  shownSleeves.value.slice(
    (sleevePage.value - 1) * sleevesPerPage.value,
    sleevePage.value * sleevesPerPage.value,
  ),
)
watch(sleeveSearch, () =>
  router.replace({ query: { ...route.query, sleevePage: undefined } }),
)
const sleeve = computed(
  () =>
    dressable.value.find((s) => s.slug === queryValue(route.query, 'sleeve')) ??
    dressable.value[0] ??
    null,
)

// A print id is "<code>" or "<code>_<variant>".
const cardId = computed(() => queryValue(route.query, 'card') || DEFAULT_CARD)
const { data: card } = await useFetch<CardResponse>(
  () => `/api/cards/${encodeURIComponent(cardId.value.split('_')[0]!)}`,
  {
    query: computed(() => {
      const variant = cardId.value.split('_')[1]
      return variant ? { variant } : {}
    }),
  },
)

// The sleeve is what the page is about: show its art first, the card a click away.
const showBack = ref(true)

// Card search by name: the API looks in names only and lists every version of each card.
// What is typed goes to the URL a moment after the last key, back on page 1.
const search = ref(queryValue(route.query, 'q'))
let timer: ReturnType<typeof setTimeout> | undefined
watch(search, (value) => {
  clearTimeout(timer)
  timer = setTimeout(
    () =>
      router.replace({
        query: {
          ...route.query,
          q: value.trim() || undefined,
          page: undefined,
        },
      }),
    SEARCH_DELAY_MS,
  )
})
onBeforeUnmount(() => clearTimeout(timer))
const page = computed(() => Number(queryValue(route.query, 'page')) || 1)
const { data: results, status: resultsStatus } =
  await useFetch<CardListResponse>('/api/cards', {
    query: computed(() => ({
      q: queryValue(route.query, 'q') || undefined,
      page: page.value,
      limit: PAGE_SIZE,
    })),
  })

function choose(key: 'sleeve' | 'card', value: string) {
  router.replace({ query: { ...route.query, [key]: value } })
}

const { t } = useI18n()
const { number, date } = useFormat()

const viewerAlt = computed(() => {
  if (!card.value) return ''
  const name = `${card.value.name} (${card.value.id})`
  return sleeve.value
    ? t('sleeves.inSleeve', { card: name, sleeve: sleeve.value.name })
    : name
})

usePageSeo(() => ({
  title: t('sleeves.title'),
  description: t('sleeves.seo.description'),
}))
</script>

<template>
  <div class="shell pt-12 sm:pt-16">
    <PageHeader :eyebrow="$t('sleeves.eyebrow')" :title="$t('sleeves.title')">
      <template #lead>
        <p>{{ $t('sleeves.lead') }}</p>
      </template>
    </PageHeader>

    <StatePanel
      v-if="sleevesError"
      tone="error"
      :title="$t('sleeves.loadError')"
      class="mt-10"
    >
      <p>{{ $t('common.retryLater') }}</p>
    </StatePanel>

    <div v-else class="grid gap-12 pt-10 lg:grid-cols-2 lg:gap-16">
      <!-- Viewer -->
      <div>
        <div class="mx-auto max-w-sm lg:sticky lg:top-24">
          <CardViewer3D
            v-if="card"
            :key="card.id"
            :src="cardImageUrl(card)"
            :back="cardBackUrl(card.type)"
            :sleeve="sleeve?.image ?? undefined"
            :show-back="showBack"
            :alt="viewerAlt"
          />
          <div class="mt-2 flex justify-center gap-2">
            <button
              type="button"
              class="chip"
              :aria-pressed="!showBack"
              :class="!showBack && 'border-yolk text-yolk'"
              @click="showBack = false"
            >
              {{ $t('sleeves.front') }}
            </button>
            <button
              type="button"
              class="chip"
              :aria-pressed="showBack"
              :class="showBack && 'border-yolk text-yolk'"
              @click="showBack = true"
            >
              {{ $t('sleeves.back') }}
            </button>
          </div>
          <dl v-if="sleeve" class="mt-6 space-y-1 text-center text-sm">
            <dt class="sr-only">{{ $t('sleeves.character') }}</dt>
            <!-- A plain sleeve has no character: its name stands in. -->
            <dd class="text-shell">{{ sleeve.character ?? sleeve.name }}</dd>
            <dt class="sr-only">{{ $t('sleeves.obtainedFrom') }}</dt>
            <dd v-if="sleeve.obtainedFrom.length" class="text-muted">
              {{ sleeve.obtainedFrom.join(' · ') }}
            </dd>
            <dt class="sr-only">{{ $t('sleeves.release') }}</dt>
            <dd v-if="sleeve.releasedAt" class="font-mono text-xs text-faint">
              {{ date(sleeve.releasedAt) }}
            </dd>
          </dl>
        </div>
      </div>

      <!-- Choices -->
      <div class="min-w-0 space-y-12">
        <section aria-labelledby="sleeve-title">
          <h2 id="sleeve-title" class="flex items-baseline gap-4">
            <span class="display text-2xl sm:text-3xl">{{
              $t('sleeves.sleeve')
            }}</span>
            <span class="font-mono text-xs text-muted">{{
              dressable.length
            }}</span>
          </h2>
          <div class="mt-6">
            <label for="sleeve-search" class="eyebrow mb-2 block">{{
              $t('sleeves.name')
            }}</label>
            <input
              id="sleeve-search"
              v-model="sleeveSearch"
              type="search"
              maxlength="100"
              placeholder="Enel, Luffy…"
              class="field"
            />
          </div>
          <p
            v-if="dressable.length && !shownSleeves.length"
            class="mt-4 text-sm text-muted"
          >
            {{ $t('sleeves.noMatch') }}
          </p>
          <ul class="mt-6 grid grid-cols-3 gap-4 sm:grid-cols-4 xl:grid-cols-5">
            <li
              v-for="(s, index) in pagedSleeves"
              :key="s.slug"
              class="animate-rise"
              :style="{ animationDelay: `${Math.min(index, 12) * 35}ms` }"
            >
              <button
                type="button"
                class="group w-full cursor-pointer text-left"
                :aria-pressed="s.slug === sleeve?.slug"
                @click="choose('sleeve', s.slug)"
              >
                <span
                  class="block aspect-[600/838] overflow-hidden bg-raised-2 ring-2 transition-shadow"
                  :class="
                    s.slug === sleeve?.slug
                      ? 'ring-yolk'
                      : 'ring-transparent group-hover:ring-line-strong'
                  "
                >
                  <!-- Not CardImage: a sleeve has square corners. -->
                  <img
                    v-if="s.image"
                    :src="s.image"
                    alt=""
                    width="600"
                    height="838"
                    loading="lazy"
                    decoding="async"
                    class="h-full w-full object-cover"
                  />
                </span>
                <span class="mt-2 block truncate text-xs text-muted">{{
                  s.name
                }}</span>
              </button>
            </li>
          </ul>
          <PaginationNav
            :page="sleevePage"
            :limit="sleevesPerPage"
            :total="shownSleeves.length"
            param="sleevePage"
            class="mt-6"
          />
        </section>

        <section aria-labelledby="card-title">
          <h2 id="card-title" class="display text-2xl sm:text-3xl">
            {{ $t('sleeves.card') }}
          </h2>
          <div class="mt-6">
            <label for="sleeve-card-search" class="eyebrow mb-2 block">{{
              $t('sleeves.name')
            }}</label>
            <input
              id="sleeve-card-search"
              v-model="search"
              type="search"
              maxlength="100"
              placeholder="Luffy, Nami…"
              class="field"
            />
          </div>
          <p class="mt-3 font-mono text-xs text-muted" aria-live="polite">
            <template v-if="results">
              {{
                $t(
                  'common.versionCount',
                  { count: number(results.meta.total) },
                  results.meta.total,
                )
              }}
            </template>
          </p>
          <ul
            class="mt-4 grid grid-cols-3 gap-3 transition-opacity sm:grid-cols-4 xl:grid-cols-6"
            :class="resultsStatus === 'pending' && 'opacity-50'"
          >
            <li
              v-for="(item, index) in results?.data"
              :key="item.id"
              class="animate-rise"
              :style="{ animationDelay: `${Math.min(index, 12) * 35}ms` }"
            >
              <button
                type="button"
                class="group w-full cursor-pointer"
                :aria-pressed="item.id === card?.id"
                :aria-label="`${item.name} (${item.id})`"
                @click="choose('card', item.id)"
              >
                <span
                  class="card-corners block overflow-hidden ring-2 transition-shadow"
                  :class="
                    item.id === card?.id
                      ? 'ring-yolk'
                      : 'ring-transparent group-hover:ring-line-strong'
                  "
                >
                  <CardImage :src="cardImageUrl(item)" alt="" />
                </span>
                <span
                  class="mt-1 block truncate font-mono text-[0.625rem] text-faint"
                  >{{ item.id }}</span
                >
              </button>
            </li>
          </ul>
          <PaginationNav
            v-if="results"
            :page="results.meta.page"
            :limit="results.meta.limit"
            :total="results.meta.total"
            class="mt-6"
          />
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// A GET form, so filters work without JavaScript; with it, each change updates the URL.
import type { LocationQuery } from 'vue-router'
import {
  ATTRIBUTES,
  CARD_TYPES,
  DEFAULT_SORT,
  DON_RARITIES,
  COLORS,
  KEYWORDS,
  RARITIES,
  TIMINGS,
  TYPE_LABELS,
  type SORT_FIELDS,
} from '#shared/card-values'
import type { SetResponse } from '#shared/schemas/card'

const props = defineProps<{
  query: LocationQuery
  sets: SetResponse[] | null | undefined
}>()

const emit = defineEmits<{ applied: [] }>()
const { t } = useI18n()

const setTitle = (set: SetResponse) => splitSetName(set.name).title

// Card values (types, rarities, effect tags…) stay as printed on the cards, in English;
// only the color names are interface words.
const colorLabels = computed(() =>
  Object.fromEntries(COLORS.map((c) => [c, t(`colors.${c}`)])),
)
const checkboxGroups = computed(() => [
  {
    name: 'color',
    label: t('filters.color'),
    values: COLORS,
    labels: colorLabels.value,
  },
  {
    name: 'type',
    label: t('filters.type'),
    values: CARD_TYPES,
    labels: TYPE_LABELS,
  },
  {
    name: 'rarity',
    label: t('filters.rarity'),
    // DON!! versions (STANDARD, GOLD…) are the rarities of DON!! cards.
    subgroups: [
      { label: t('filters.rarityCards'), values: RARITIES },
      { label: 'DON!!', values: DON_RARITIES },
    ],
  },
  { name: 'attribute', label: t('filters.attribute'), values: ATTRIBUTES },
  {
    name: 'timing',
    label: t('filters.timing'),
    // "passive" has no printed tag: it is no moment to look for.
    values: TIMINGS.filter((timing) => TIMING_TAGS[timing]),
    labels: TIMING_TAGS as Record<string, string>,
  },
  { name: 'keyword', label: t('filters.keyword'), values: KEYWORDS },
])
/** A value as shown on its chip: "Rouge" for Red, "DON!!" for the DON type. */
function labelOf(
  group: { labels?: Record<string, string> },
  value: string,
): string {
  return group.labels?.[value] ?? value
}

const ranges = [
  { field: 'cost', min: 'costMin', max: 'costMax', step: 1 },
  { field: 'power', min: 'powerMin', max: 'powerMax', step: 1000 },
] as const
const SORT_ORDER: (typeof SORT_FIELDS)[number][] = [
  'release',
  'id',
  'name',
  'cost',
  'power',
  'set',
]

const form = useTemplateRef('form')
const router = useRouter()

// A filter change starts again from page 1; sort and order keep their defaults out of the URL.
function apply(event?: Event) {
  if (!form.value) return
  const query = formQuery(form.value)
  // Picking a set also lists the prints released in it (alternate arts, reprints of other
  // numbers); the visitor can still untick it. No set, no such option.
  if (!query.set) delete query.includeReleased
  else if ((event?.target as HTMLSelectElement | null)?.name === 'set')
    query.includeReleased = ['true']
  if (query.sort?.[0] === DEFAULT_SORT) delete query.sort
  if (query.order?.[0] === 'asc') delete query.order
  router.push({ path: '/cards', query })
}

// "Appliquer" also closes the filter sheet on small screens; a single change does not.
function submit() {
  apply()
  emit('applied')
}

// Suggestions for the trait and illustrator fields, loaded in the browser only: the
// fields work without them (free text, matched loosely by the API).
const { data: traitOptions } = useFetch<string[]>('/api/traits', {
  server: false,
  lazy: true,
  default: () => [],
})
const { data: artistOptions } = useFetch<string[]>('/api/artists', {
  server: false,
  lazy: true,
  default: () => [],
})

// Traits picked so far, one hidden "trait" input each: a card must have them all. The
// field itself has no name, so what is being typed is not a filter yet.
const traits = ref<string[]>([])
watch(
  () => queryValues(props.query, 'trait'),
  (values) => (traits.value = values),
  { immediate: true },
)
const traitInput = useTemplateRef('traitInput')

async function setTraits(next: string[]) {
  traits.value = next
  await nextTick()
  apply()
}

/** Adds what the field holds: a suggestion picked, or free text confirmed with Enter. */
function addTrait() {
  const input = traitInput.value
  const value = input?.value.trim()
  if (!input || !value) return
  input.value = ''
  if (!traits.value.includes(value)) setTraits([...traits.value, value])
}

// A suggestion picked from the list fills the field with one of the known values.
function onTraitInput() {
  if (traitOptions.value.includes(traitInput.value?.value ?? '')) addTrait()
}

function onArtistInput(event: Event) {
  const value = (event.target as HTMLInputElement).value
  if (artistOptions.value.includes(value)) apply()
}
</script>

<template>
  <form
    ref="form"
    action="/cards"
    method="get"
    class="divide-y divide-line text-sm"
    :aria-label="$t('filters.title')"
    @change="apply"
    @submit.prevent="submit"
  >
    <div class="space-y-3 pb-6">
      <div class="relative">
        <label for="filter-q" class="eyebrow mb-2 block">{{
          $t('filters.name')
        }}</label>
        <input
          id="filter-q"
          name="q"
          type="search"
          maxlength="100"
          placeholder="Luffy, Nami…"
          :value="queryValue(query, 'q')"
          class="field"
        />
      </div>
      <div>
        <label for="filter-set" class="eyebrow mb-2 block">{{
          $t('filters.set')
        }}</label>
        <select
          id="filter-set"
          name="set"
          :value="queryValue(query, 'set')"
          class="field"
        >
          <option value="">{{ $t('filters.allSets') }}</option>
          <option v-for="set in sets ?? []" :key="set.code" :value="set.code">
            {{ set.code }}{{ setTitle(set) ? ` · ${setTitle(set)}` : '' }}
          </option>
        </select>
        <!-- A set alone is the set of the card number: this adds the alternate arts and
             reprints of other numbers that came out in it. -->
        <label v-if="queryValue(query, 'set')" class="chip mt-3">
          <input
            type="checkbox"
            name="includeReleased"
            value="true"
            :checked="queryValue(query, 'includeReleased') === 'true'"
            class="sr-only"
          />
          {{ $t('filters.includeReleased') }}
        </label>
      </div>
    </div>

    <fieldset v-for="group in checkboxGroups" :key="group.name" class="py-6">
      <legend class="eyebrow float-left mb-3 w-full">{{ group.label }}</legend>
      <div
        v-for="sub in group.subgroups ?? [
          { label: '', values: group.values ?? [] },
        ]"
        :key="sub.label"
        class="clear-both flex flex-wrap gap-1.5 not-first-of-type:mt-4"
      >
        <p
          v-if="sub.label"
          class="w-full font-mono text-[0.625rem] tracking-wider text-muted uppercase"
        >
          {{ sub.label }}
        </p>
        <label v-for="value in sub.values" :key="value" class="chip">
          <input
            type="checkbox"
            :name="group.name"
            :value="value"
            :checked="queryValues(query, group.name).includes(value)"
            class="sr-only"
          />
          <span
            v-if="group.name === 'color'"
            class="size-2 rounded-full ring-1 ring-white/15"
            :class="COLOR_CLASSES[value as keyof typeof COLOR_CLASSES]"
            aria-hidden="true"
          />
          <!-- The printed icon; its name follows as text, so no alt. -->
          <img
            v-else-if="group.name === 'attribute'"
            :src="attributeIcon(value as (typeof ATTRIBUTES)[number])"
            alt=""
            width="16"
            height="16"
            class="-ml-1 size-4 rounded-full"
          />
          {{ labelOf(group, value) }}
        </label>
      </div>
    </fieldset>

    <fieldset class="py-6">
      <legend class="eyebrow float-left mb-3 w-full">
        {{ $t('filters.variants') }}
      </legend>
      <div class="clear-both">
        <label class="chip">
          <input
            type="checkbox"
            name="variant"
            value="none"
            :checked="queryValue(query, 'variant') === 'none'"
            class="sr-only"
          />
          {{ $t('filters.baseOnly') }}
        </label>
      </div>
    </fieldset>

    <fieldset v-for="range in ranges" :key="range.field" class="py-6">
      <legend class="eyebrow float-left mb-3 w-full">
        {{ $t(`filters.${range.field}`) }}
      </legend>
      <div class="clear-both flex items-center gap-2">
        <label class="sr-only" :for="`filter-${range.min}`">
          {{ $t(`filters.${range.min}`) }}
        </label>
        <input
          :id="`filter-${range.min}`"
          :name="range.min"
          type="number"
          min="0"
          :step="range.step"
          :placeholder="$t('filters.min')"
          :value="queryValue(query, range.min)"
          class="field tabular-nums"
        />
        <span class="text-faint" aria-hidden="true">—</span>
        <label class="sr-only" :for="`filter-${range.max}`">
          {{ $t(`filters.${range.max}`) }}
        </label>
        <input
          :id="`filter-${range.max}`"
          :name="range.max"
          type="number"
          min="0"
          :step="range.step"
          :placeholder="$t('filters.max')"
          :value="queryValue(query, range.max)"
          class="field tabular-nums"
        />
      </div>
    </fieldset>

    <div class="py-6">
      <label for="filter-trait" class="eyebrow mb-2 block">{{
        $t('filters.trait')
      }}</label>
      <ul v-if="traits.length" class="mb-2 flex flex-wrap gap-1.5">
        <li v-for="trait in traits" :key="trait">
          <input type="hidden" name="trait" :value="trait" />
          <button
            type="button"
            class="chip border-yolk bg-yolk/10 text-yolk"
            :aria-label="$t('filters.removeTrait', { value: trait })"
            @click="setTraits(traits.filter((t) => t !== trait))"
          >
            {{ trait }} <span aria-hidden="true">×</span>
          </button>
        </li>
      </ul>
      <!-- No name: the trait becomes a filter once picked or confirmed with Enter. -->
      <input
        id="filter-trait"
        ref="traitInput"
        type="text"
        list="trait-options"
        maxlength="100"
        autocomplete="off"
        :placeholder="$t('filters.traitPlaceholder')"
        class="field"
        @input="onTraitInput"
        @change.stop
        @keydown.enter.prevent="addTrait"
      />
      <datalist id="trait-options">
        <option v-for="option in traitOptions" :key="option" :value="option" />
      </datalist>
    </div>

    <div class="py-6">
      <label for="filter-artist" class="eyebrow mb-2 block">{{
        $t('filters.artist')
      }}</label>
      <input
        id="filter-artist"
        name="artist"
        type="text"
        maxlength="100"
        list="artist-options"
        autocomplete="off"
        :placeholder="$t('filters.artistPlaceholder')"
        :value="queryValue(query, 'artist')"
        class="field"
        @input="onArtistInput"
      />
      <datalist id="artist-options">
        <option v-for="option in artistOptions" :key="option" :value="option" />
      </datalist>
    </div>

    <div class="grid grid-cols-2 gap-2 py-6">
      <div>
        <label for="filter-sort" class="eyebrow mb-2 block">{{
          $t('filters.sortBy')
        }}</label>
        <select
          id="filter-sort"
          name="sort"
          :value="queryValue(query, 'sort') || DEFAULT_SORT"
          class="field"
        >
          <option v-for="field in SORT_ORDER" :key="field" :value="field">
            {{ $t(`filters.sort.${field}`) }}
          </option>
        </select>
      </div>
      <div>
        <label for="filter-order" class="eyebrow mb-2 block">{{
          $t('filters.order')
        }}</label>
        <select
          id="filter-order"
          name="order"
          :value="queryValue(query, 'order') || 'asc'"
          class="field"
        >
          <option value="asc">{{ $t('filters.asc') }}</option>
          <option value="desc">{{ $t('filters.desc') }}</option>
        </select>
      </div>
    </div>

    <div class="flex items-center gap-3 pt-6">
      <button type="submit" class="btn btn-primary flex-1">
        {{ $t('filters.apply') }}
      </button>
      <NuxtLink to="/cards" class="btn btn-ghost">{{
        $t('filters.reset')
      }}</NuxtLink>
    </div>
  </form>
</template>

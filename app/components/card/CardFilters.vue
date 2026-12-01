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

defineProps<{
  query: LocationQuery
  sets: SetResponse[] | null | undefined
}>()

const emit = defineEmits<{ applied: [] }>()

const setTitle = (set: SetResponse) => splitSetName(set.name).title

const checkboxGroups = [
  { name: 'color', label: 'Couleur', values: COLORS, labels: COLOR_LABELS },
  { name: 'type', label: 'Type', values: CARD_TYPES, labels: TYPE_LABELS },
  {
    name: 'rarity',
    label: 'Rareté',
    // DON!! versions (STANDARD, GOLD…) are the rarities of DON!! cards.
    subgroups: [
      { label: 'Cartes', values: RARITIES },
      { label: 'DON!!', values: DON_RARITIES },
    ],
  },
  { name: 'attribute', label: 'Attribut', values: ATTRIBUTES },
  {
    name: 'timing',
    label: 'Effet',
    // "passive" has no printed tag: it is no moment to look for.
    values: TIMINGS.filter((t) => TIMING_TAGS[t]),
    labels: TIMING_TAGS as Record<string, string>,
  },
  { name: 'keyword', label: 'Mot-clé', values: KEYWORDS },
]
/** A value as shown on its chip: "Rouge" for Red, "DON!!" for the DON type. */
function labelOf(
  group: { labels?: Record<string, string> },
  value: string,
): string {
  return group.labels?.[value] ?? value
}

const ranges = [
  { label: 'Coût', min: 'costMin', max: 'costMax', step: 1 },
  { label: 'Puissance', min: 'powerMin', max: 'powerMax', step: 1000 },
]
const sortLabels: Record<(typeof SORT_FIELDS)[number], string> = {
  release: 'Date de sortie',
  id: 'Numéro',
  name: 'Nom',
  cost: 'Coût',
  power: 'Puissance',
  set: 'Set',
}

const form = useTemplateRef('form')
const router = useRouter()

// A filter change starts again from page 1; sort and order keep their defaults out of the URL.
function apply() {
  if (!form.value) return
  const query = formQuery(form.value)
  if (query.sort?.[0] === DEFAULT_SORT) delete query.sort
  if (query.order?.[0] === 'asc') delete query.order
  router.push({ path: '/cards', query })
}

// "Appliquer" also closes the filter sheet on small screens; a single change does not.
function submit() {
  apply()
  emit('applied')
}
</script>

<template>
  <form
    ref="form"
    action="/cards"
    method="get"
    class="divide-y divide-line text-sm"
    aria-label="Filtres"
    @change="apply"
    @submit.prevent="submit"
  >
    <div class="space-y-3 pb-6">
      <div class="relative">
        <label for="filter-q" class="eyebrow mb-2 block">Nom</label>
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
        <label for="filter-set" class="eyebrow mb-2 block">Set</label>
        <select
          id="filter-set"
          name="set"
          :value="queryValue(query, 'set')"
          class="field"
        >
          <option value="">Tous les sets</option>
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
          Avec les cartes sorties dans ce set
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
          {{ labelOf(group, value) }}
        </label>
      </div>
    </fieldset>

    <fieldset class="py-6">
      <legend class="eyebrow float-left mb-3 w-full">Variantes</legend>
      <div class="clear-both">
        <label class="chip">
          <input
            type="checkbox"
            name="variant"
            value="none"
            :checked="queryValue(query, 'variant') === 'none'"
            class="sr-only"
          />
          Cartes de base seulement
        </label>
      </div>
    </fieldset>

    <fieldset v-for="range in ranges" :key="range.label" class="py-6">
      <legend class="eyebrow float-left mb-3 w-full">{{ range.label }}</legend>
      <div class="clear-both flex items-center gap-2">
        <label class="sr-only" :for="`filter-${range.min}`">
          {{ range.label }} minimum
        </label>
        <input
          :id="`filter-${range.min}`"
          :name="range.min"
          type="number"
          min="0"
          :step="range.step"
          placeholder="min"
          :value="queryValue(query, range.min)"
          class="field tabular-nums"
        />
        <span class="text-faint" aria-hidden="true">—</span>
        <label class="sr-only" :for="`filter-${range.max}`">
          {{ range.label }} maximum
        </label>
        <input
          :id="`filter-${range.max}`"
          :name="range.max"
          type="number"
          min="0"
          :step="range.step"
          placeholder="max"
          :value="queryValue(query, range.max)"
          class="field tabular-nums"
        />
      </div>
    </fieldset>

    <div class="py-6">
      <label for="filter-trait" class="eyebrow mb-2 block">Trait</label>
      <input
        id="filter-trait"
        name="trait"
        type="text"
        placeholder="Straw Hat Crew"
        :value="queryValue(query, 'trait')"
        class="field"
      />
    </div>

    <div class="py-6">
      <label for="filter-artist" class="eyebrow mb-2 block">Illustrateur</label>
      <input
        id="filter-artist"
        name="artist"
        type="text"
        maxlength="100"
        placeholder="Nom de l'illustrateur"
        :value="queryValue(query, 'artist')"
        class="field"
      />
    </div>

    <div class="grid grid-cols-2 gap-2 py-6">
      <div>
        <label for="filter-sort" class="eyebrow mb-2 block">Trier par</label>
        <select
          id="filter-sort"
          name="sort"
          :value="queryValue(query, 'sort') || DEFAULT_SORT"
          class="field"
        >
          <option
            v-for="(label, value) in sortLabels"
            :key="value"
            :value="value"
          >
            {{ label }}
          </option>
        </select>
      </div>
      <div>
        <label for="filter-order" class="eyebrow mb-2 block">Ordre</label>
        <select
          id="filter-order"
          name="order"
          :value="queryValue(query, 'order') || 'asc'"
          class="field"
        >
          <option value="asc">Croissant</option>
          <option value="desc">Décroissant</option>
        </select>
      </div>
    </div>

    <div class="flex items-center gap-3 pt-6">
      <button type="submit" class="btn btn-primary flex-1">Appliquer</button>
      <NuxtLink to="/cards" class="btn btn-ghost">Réinitialiser</NuxtLink>
    </div>
  </form>
</template>

<template>
  <!-- A GET form so filters work without JavaScript; with it, each change updates the URL. -->
  <form
    ref="form"
    action="/cards"
    method="get"
    class="space-y-5 text-sm"
    aria-label="Filtres"
    @change="apply"
    @submit.prevent="apply"
  >
    <div>
      <label for="filter-q" class="mb-1 block font-medium">Nom</label>
      <input
        id="filter-q"
        name="q"
        type="search"
        maxlength="100"
        :value="queryValue(query, 'q')"
        :class="field"
      />
    </div>

    <div>
      <label for="filter-set" class="mb-1 block font-medium">Set</label>
      <select
        id="filter-set"
        name="set"
        :value="queryValue(query, 'set')"
        :class="field"
      >
        <option value="">Tous les sets</option>
        <option v-for="set in sets ?? []" :key="set.code" :value="set.code">
          {{ set.code }}{{ set.name ? ` · ${set.name}` : '' }}
        </option>
      </select>
    </div>

    <fieldset v-for="group in checkboxGroups" :key="group.name">
      <legend class="mb-1 font-medium">{{ group.label }}</legend>
      <div class="flex flex-wrap gap-x-4 gap-y-1">
        <label
          v-for="value in group.values"
          :key="value"
          class="flex items-center gap-1.5"
        >
          <input
            type="checkbox"
            :name="group.name"
            :value="value"
            :checked="queryValues(query, group.name).includes(value)"
            class="accent-cyan-300"
          />
          {{ labelOf(group, value) }}
        </label>
      </div>
    </fieldset>

    <fieldset v-for="range in ranges" :key="range.label">
      <legend class="mb-1 font-medium">{{ range.label }}</legend>
      <div class="flex items-center gap-2">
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
          :class="field"
        />
        <span aria-hidden="true">–</span>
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
          :class="field"
        />
      </div>
    </fieldset>

    <div>
      <label for="filter-trait" class="mb-1 block font-medium">Trait</label>
      <input
        id="filter-trait"
        name="trait"
        type="text"
        placeholder="ex. Straw Hat Crew"
        :value="queryValue(query, 'trait')"
        :class="field"
      />
    </div>

    <label class="flex items-center gap-1.5">
      <input
        type="checkbox"
        name="variant"
        value="none"
        :checked="queryValue(query, 'variant') === 'none'"
        class="accent-cyan-300"
      />
      Impressions de base seulement
    </label>

    <div class="grid grid-cols-2 gap-2">
      <div>
        <label for="filter-sort" class="mb-1 block font-medium"
          >Trier par</label
        >
        <select
          id="filter-sort"
          name="sort"
          :value="queryValue(query, 'sort') || 'id'"
          :class="field"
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
        <label for="filter-order" class="mb-1 block font-medium">Ordre</label>
        <select
          id="filter-order"
          name="order"
          :value="queryValue(query, 'order') || 'asc'"
          :class="field"
        >
          <option value="asc">Croissant</option>
          <option value="desc">Décroissant</option>
        </select>
      </div>
    </div>

    <div class="flex gap-3">
      <button
        type="submit"
        class="rounded-md bg-cyan-300 px-4 py-2 font-semibold text-ink hover:bg-cyan-200"
      >
        Appliquer
      </button>
      <NuxtLink
        to="/cards"
        class="rounded-md px-4 py-2 text-slate-300 hover:text-cyan-300"
      >
        Réinitialiser
      </NuxtLink>
    </div>
  </form>
</template>

<script setup lang="ts">
import type { LocationQuery } from 'vue-router'
import {
  ATTRIBUTES,
  CARD_TYPES,
  DON_RARITIES,
  COLORS,
  RARITIES,
  TYPE_LABELS,
  type SORT_FIELDS,
} from '#shared/card-values'
import type { SetResponse } from '#shared/schemas/card'

defineProps<{
  query: LocationQuery
  sets: SetResponse[] | null | undefined
}>()

const field =
  'w-full rounded-md border border-slate-700 bg-ink-raised px-3 py-2 text-slate-100 focus:border-cyan-300 focus:outline-none'

const checkboxGroups = [
  { name: 'color', label: 'Couleur', values: COLORS },
  { name: 'type', label: 'Type', values: CARD_TYPES, labels: TYPE_LABELS },
  // DON!! versions (STANDARD, GOLD…) are the rarities of DON!! cards.
  { name: 'rarity', label: 'Rareté', values: [...RARITIES, ...DON_RARITIES] },
  { name: 'attribute', label: 'Attribut', values: ATTRIBUTES },
]
/** A value as shown next to its checkbox: "DON!!" for the DON type. */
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
  if (query.sort?.[0] === 'id') delete query.sort
  if (query.order?.[0] === 'asc') delete query.order
  router.push({ path: '/cards', query })
}
</script>

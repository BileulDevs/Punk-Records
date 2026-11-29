<template>
  <div class="space-y-10">
    <div class="space-y-2">
      <h1 class="text-2xl font-bold tracking-tight">Sets</h1>
      <p class="text-slate-400">
        Chaque carte appartient au set de son numéro, réimpressions comprises.
      </p>
    </div>

    <p v-if="error" role="alert" class="text-slate-400">
      Les sets ne peuvent pas être chargés pour le moment.
    </p>

    <section
      v-for="family in families"
      :key="family.prefix"
      :aria-labelledby="`family-${family.prefix}`"
      class="space-y-3"
    >
      <h2
        :id="`family-${family.prefix}`"
        class="flex items-baseline gap-3 text-lg font-semibold"
      >
        {{ family.label }}
        <span class="font-mono text-sm font-normal text-slate-500">
          {{ family.sets.length }}
        </span>
      </h2>
      <ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="set in family.sets" :key="set.code">
          <NuxtLink
            :to="`/sets/${set.code}`"
            class="group flex h-full flex-col gap-1 rounded-lg border border-slate-800 bg-ink-raised p-4 hover:border-cyan-300"
          >
            <span class="flex items-baseline justify-between gap-2">
              <span
                class="font-mono font-bold text-cyan-300 group-hover:underline"
              >
                {{ set.code }}
              </span>
              <span class="font-mono text-xs text-slate-400">
                {{ set.cardCount }} cartes
              </span>
            </span>
            <span class="text-sm text-slate-300">
              {{ set.name ?? 'Nom inconnu' }}
            </span>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { SetResponse } from '#shared/schemas/card'

const { data: sets, error } = await useFetch<SetResponse[]>('/api/sets')

/** Product families, by the prefix of the set code; unknown prefixes go last. */
const FAMILIES: Record<string, string> = {
  OP: 'Boosters',
  EB: 'Extra boosters',
  PRB: 'Premium boosters',
  ST: 'Starter decks',
  P: 'Cartes promo',
}

const families = computed(() => {
  const byPrefix = Map.groupBy(sets.value ?? [], (s) => s.code.split('-')[0]!)
  const order = Object.keys(FAMILIES)
  return [...byPrefix]
    .sort(
      ([a], [b]) =>
        (order.indexOf(a) + 1 || order.length + 1) -
        (order.indexOf(b) + 1 || order.length + 1),
    )
    .map(([prefix, list]) => ({
      prefix,
      label: FAMILIES[prefix] ?? prefix,
      sets: list,
    }))
})

usePageSeo({
  title: 'Sets',
  description:
    'Tous les sets du ONE PIECE Card Game : boosters, extra boosters, premium boosters, starter decks et cartes promo.',
})
</script>

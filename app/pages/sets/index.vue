<template>
  <div class="shell pt-12 sm:pt-16">
    <header
      class="grid gap-6 border-b border-line pb-8 lg:grid-cols-12 lg:items-end"
    >
      <div class="lg:col-span-7">
        <p class="eyebrow">02 — Sets</p>
        <h1 class="display mt-3 text-5xl sm:text-7xl">Sets</h1>
      </div>
      <p class="max-w-md text-muted lg:col-span-5 lg:justify-self-end">
        Chaque carte appartient au set de son numéro, réimpressions comprises.
      </p>
    </header>

    <StatePanel
      v-if="error"
      tone="error"
      title="Les sets ne peuvent pas être chargés pour le moment"
      class="mt-10"
    >
      <p>Réessayez dans quelques instants.</p>
    </StatePanel>

    <!-- Families jump links: the list is long, start where you want. -->
    <nav
      v-else
      aria-label="Familles de sets"
      class="sticky top-16 z-10 -mx-5 overflow-x-auto border-b border-line bg-page/95 px-5 [scrollbar-width:none] sm:mx-0 sm:px-0"
    >
      <ul class="flex gap-6 py-4 font-mono text-xs whitespace-nowrap">
        <li v-for="family in families" :key="family.prefix">
          <a
            :href="`#family-${family.prefix}`"
            class="text-muted transition-colors hover:text-yolk"
          >
            {{ family.label }}
            <span class="text-faint">{{ family.sets.length }}</span>
          </a>
        </li>
      </ul>
    </nav>

    <section
      v-for="family in families"
      :key="family.prefix"
      :aria-labelledby="`family-${family.prefix}`"
      class="scroll-mt-32 pt-14"
    >
      <h2
        :id="`family-${family.prefix}`"
        class="flex scroll-mt-32 items-baseline gap-4"
      >
        <span class="display text-2xl sm:text-3xl">{{ family.label }}</span>
        <span class="font-mono text-xs text-muted">
          {{ family.sets.length }} sets ·
          {{ family.cards.toLocaleString('fr-FR') }} impressions
        </span>
      </h2>
      <!-- A table of elements: each cell draws its right and bottom hairline. -->
      <ul
        class="mt-6 grid grid-cols-2 border-t border-l border-line sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
      >
        <li
          v-for="set in family.sets"
          :key="set.code"
          class="border-r border-b border-line"
        >
          <NuxtLink
            :to="`/sets/${set.code}`"
            class="group flex h-full min-h-40 flex-col justify-between gap-6 p-5 transition-colors hover:bg-raised focus-visible:-outline-offset-2"
          >
            <span class="flex items-start justify-between gap-3">
              <span
                class="display text-2xl transition-colors group-hover:text-yolk sm:text-3xl"
                >{{ set.code }}</span
              >
              <span
                class="mt-1 font-mono text-[0.6875rem] text-muted tabular-nums"
                >{{ set.cardCount }}</span
              >
            </span>
            <span class="space-y-1">
              <span
                v-if="set.kind"
                class="eyebrow block text-[0.625rem] text-faint"
                >{{ set.kind }}</span
              >
              <span
                class="line-clamp-2 block text-sm leading-snug text-shell/85"
              >
                {{ set.title ?? 'Nom inconnu' }}
              </span>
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
      cards: list.reduce((n, s) => n + s.cardCount, 0),
      sets: list.map((s) => ({ ...s, ...splitSetName(s.name) })),
    }))
})

usePageSeo({
  title: 'Sets',
  description:
    'Tous les sets du ONE PIECE Card Game : boosters, extra boosters, premium boosters, starter decks et cartes promo.',
})
</script>

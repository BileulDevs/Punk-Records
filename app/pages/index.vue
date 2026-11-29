<template>
  <div class="space-y-12">
    <section class="space-y-6">
      <p class="font-mono text-sm text-cyan-300">ONE PIECE Card Game</p>
      <h1 class="text-3xl font-bold tracking-tight sm:text-5xl">
        Toutes les cartes, une seule recherche.
      </h1>
      <p class="max-w-2xl text-lg text-slate-300">
        Punk-Records rassemble les cartes de la liste officielle anglaise :
        caractéristiques, effets, variantes et sets, consultables ici ou par une
        API publique et gratuite.
      </p>
      <CardSearch />
    </section>

    <section aria-labelledby="stats-title">
      <h2 id="stats-title" class="sr-only">Chiffres</h2>
      <dl class="grid grid-cols-3 gap-3 sm:gap-4">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="rounded-lg border border-slate-800 bg-ink-raised p-3 sm:p-4"
        >
          <dt class="text-xs text-slate-400 sm:text-sm">{{ stat.label }}</dt>
          <dd class="font-mono text-xl font-bold text-amber-300 sm:text-2xl">
            {{ stat.value }}
          </dd>
        </div>
      </dl>
    </section>

    <section class="grid gap-4 sm:grid-cols-3">
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="group rounded-lg border border-slate-800 p-5 hover:border-cyan-300"
      >
        <h2 class="font-semibold group-hover:text-cyan-300">
          {{ link.title }} →
        </h2>
        <p class="mt-1 text-sm text-slate-400">{{ link.text }}</p>
      </NuxtLink>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { SetResponse } from '#shared/schemas/card'

const { data: sets } = await useFetch<SetResponse[]>('/api/sets')

const format = (n: number) => n.toLocaleString('fr-FR')
// Shown as "…" if the API cannot be reached: the search still works.
const stats = computed(() => [
  {
    label: 'Impressions',
    value: sets.value
      ? format(sets.value.reduce((n, s) => n + s.cardCount, 0))
      : '…',
  },
  { label: 'Sets', value: sets.value ? format(sets.value.length) : '…' },
  { label: 'Langue des données', value: 'EN' },
])

usePageSeo({
  title: 'Punk-Records',
  description:
    'Toutes les cartes du ONE PIECE Card Game : recherche par nom, filtres, fiches détaillées, sets et API publique gratuite.',
})

const links = [
  {
    to: '/cards',
    title: 'Parcourir les cartes',
    text: 'Filtrer par couleur, type, coût, puissance, set ou rareté.',
  },
  {
    to: '/sets',
    title: 'Explorer les sets',
    text: 'Boosters, starters, extra boosters et promos.',
  },
  {
    to: '/api-docs',
    title: "Utiliser l'API",
    text: 'REST, JSON, sans clé : routes, exemples et limites.',
  },
]
</script>

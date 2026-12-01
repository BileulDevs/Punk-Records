<script setup lang="ts">
import type { SetResponse } from '#shared/schemas/card'
import type { CardListResponse } from '#shared/schemas/card-list'

const { data: sets } = await useFetch<SetResponse[]>('/api/sets')

const latest = computed(() => latestBooster(sets.value ?? []))
const cardCount = computed(() =>
  sets.value ? sets.value.reduce((n, s) => n + s.cardCount, 0) : null,
)

// Leaders and top rarities of the newest booster, base prints only. Skipped when the sets
// could not be read: there is no booster to show.
const { data: showcase } = await useFetch<CardListResponse>('/api/cards', {
  query: computed(() => ({
    set: latest.value?.code,
    rarity: ['L', 'SR', 'SEC'],
    variant: 'none',
    limit: 12,
  })),
  immediate: !!latest.value,
})

usePageSeo({
  title: 'Punk-Records',
  description:
    'Toutes les cartes du ONE PIECE Card Game : recherche par nom, filtres, fiches détaillées, sets et API publique gratuite.',
})
</script>

<template>
  <div>
    <HomeHero :sets="sets" :latest="latest" :card-count="cardCount" />
    <HomeEntries class="pt-24 sm:pt-32" />
    <HomeLatestBooster
      v-if="latest && showcase?.data.length"
      :set="latest"
      :cards="showcase.data"
      class="pt-24 sm:pt-32"
    />
    <HomeApiTeaser :card-count="cardCount" class="pt-24 sm:pt-32" />
  </div>
</template>

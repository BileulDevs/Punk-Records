<template>
  <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
    <li v-for="card in cards" :key="card.id">
      <CardTile :card="card" />
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { CardItem } from '#shared/schemas/card'

defineProps<{ cards: CardItem[] }>()
</script>

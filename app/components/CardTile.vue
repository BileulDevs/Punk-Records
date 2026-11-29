<template>
  <NuxtLink
    :to="{
      path: `/cards/${card.code}`,
      query: card.artVariant ? { variant: card.artVariant } : {},
    }"
    class="group flex h-full flex-col gap-2 rounded-lg border border-slate-800 bg-ink-raised p-2 hover:border-cyan-300"
  >
    <!-- Empty alt: the name and number follow as text, a screen reader would read them twice. -->
    <CardImage :id="card.id" alt="" />
    <div class="flex h-1 overflow-hidden rounded-full" aria-hidden="true">
      <span
        v-for="color in card.colors"
        :key="color"
        class="flex-1"
        :class="COLOR_CLASSES[color]"
      />
    </div>
    <p class="font-medium leading-snug group-hover:text-cyan-300">
      {{ card.name }}
    </p>
    <p class="mt-auto text-xs text-slate-400">
      {{ card.type }} · {{ card.colors.join(' / ') }}
    </p>
    <p class="flex justify-between font-mono text-xs text-slate-400">
      <span>{{ card.id }}</span>
      <span>{{ card.rarity }}</span>
    </p>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { CardItem } from '#shared/schemas/card'

defineProps<{ card: CardItem }>()
</script>

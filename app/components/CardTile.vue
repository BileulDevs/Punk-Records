<template>
  <!-- Text only: the official site forbids embedding its images on other sites
       (Cross-Origin-Resource-Policy: same-site); the card page links to them. -->
  <NuxtLink
    :to="{
      path: `/cards/${card.code}`,
      query: card.artVariant ? { variant: card.artVariant } : {},
    }"
    class="group flex h-full flex-col gap-2 rounded-lg border border-slate-800 bg-ink-raised p-3 hover:border-cyan-300"
  >
    <div class="flex h-1.5 overflow-hidden rounded-full" aria-hidden="true">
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
    <p class="text-xs text-slate-400">
      {{ card.type }} · {{ card.colors.join(' / ') }}
    </p>
    <dl class="mt-auto flex gap-3 font-mono text-xs text-slate-300">
      <div v-if="card.cost !== null" class="flex gap-1">
        <dt class="text-slate-500">Coût</dt>
        <dd>{{ card.cost }}</dd>
      </div>
      <div v-if="card.life !== null" class="flex gap-1">
        <dt class="text-slate-500">Vie</dt>
        <dd>{{ card.life }}</dd>
      </div>
      <div v-if="card.power !== null" class="flex gap-1">
        <dt class="text-slate-500">Puiss.</dt>
        <dd>{{ card.power }}</dd>
      </div>
    </dl>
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

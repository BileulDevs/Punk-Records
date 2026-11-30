<script setup lang="ts">
import type { CardItem } from '#shared/schemas/card'

const props = defineProps<{ card: CardItem }>()

const dash = (value: number | string | null) => value ?? '—'

/**
 * The stats printed on the card, the game ones first in large numerals. A Leader shows
 * its life where other cards show their cost; a DON!! card has no stat, only its version.
 */
const specs = computed(() => {
  const c = props.card
  if (c.type === 'DON')
    return [{ label: 'Version', value: c.rarity, big: true }]
  return [
    c.type === 'Leader'
      ? { label: 'Vie', value: dash(c.life), big: true }
      : { label: 'Coût', value: dash(c.cost), big: true },
    { label: 'Puissance', value: dash(c.power), big: true },
    { label: 'Counter', value: dash(c.counter), big: true },
    { label: 'Attribut', value: c.attribute.join(' / ') || '—', big: false },
    { label: 'Bloc', value: dash(c.block), big: false },
    { label: 'Rareté', value: c.rarity, big: false },
  ]
})
</script>

<template>
  <dl class="grid grid-cols-2 border-t border-l border-line sm:grid-cols-3">
    <div
      v-for="spec in specs"
      :key="spec.label"
      class="@container border-r border-b border-line p-5"
    >
      <dt class="eyebrow">{{ spec.label }}</dt>
      <dd
        class="mt-2 truncate tabular-nums"
        :class="
          spec.big
            ? 'display text-[clamp(1.25rem,24cqi,2.25rem)]'
            : 'text-lg font-medium'
        "
        :title="String(spec.value)"
      >
        {{ spec.value }}
      </dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
// The image has an empty alt: the name and number follow as text, a screen reader
// would read them twice.
import { TYPE_LABELS } from '#shared/card-values'
import type { CardItem } from '#shared/schemas/card'

defineProps<{ card: CardItem; eager?: boolean }>()
</script>

<template>
  <NuxtLink
    :to="{
      path: `/cards/${card.code}`,
      query: card.artVariant ? { variant: card.artVariant } : {},
    }"
    class="group block rounded-[6px] focus-visible:outline-offset-4"
  >
    <TiltCard :max="7">
      <CardImage
        :src="cardImageUrl(card)"
        alt=""
        :eager="eager"
        class="shadow-[0_1px_0_rgb(255_255_255/0.04),0_12px_30px_-12px_rgb(0_0_0/0.8)] transition-shadow duration-500 group-hover:shadow-[0_1px_0_rgb(255_255_255/0.06),0_24px_50px_-16px_rgb(0_0_0/0.9)]"
      />
    </TiltCard>
    <div class="mt-3 space-y-1 px-0.5">
      <p
        class="truncate text-[0.9375rem] leading-snug font-medium transition-colors group-hover:text-yolk"
      >
        {{ card.name }}
      </p>
      <p
        class="flex items-center justify-between gap-2 font-mono text-[0.6875rem] text-muted"
      >
        <span class="flex items-center gap-2 truncate">
          <ColorDots :colors="card.colors" />
          {{ card.id }}
        </span>
        <span class="flex shrink-0 items-center gap-1.5">
          <span
            v-if="showsLanguage(card)"
            class="rounded-sm bg-yolk/15 px-1 text-yolk"
            >{{ card.language }}</span
          >
          {{ rarityLabel(card) }}
        </span>
      </p>
      <p class="sr-only">
        {{ TYPE_LABELS[card.type] }}
      </p>
    </div>
  </NuxtLink>
</template>

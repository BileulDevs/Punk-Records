<script setup lang="ts">
import type { CardItem } from '#shared/schemas/card'

const props = defineProps<{ card: CardItem }>()

/** Products the card comes from, linked to their set when the name carries its code. */
const products = computed(() =>
  props.card.obtainedFrom.map((text) => ({ text, ...productSet(text) })),
)
</script>

<template>
  <div class="grid gap-10 sm:grid-cols-2">
    <section v-if="card.traits.length" aria-labelledby="traits-title">
      <h2 id="traits-title" class="eyebrow">{{ $t('card.traits') }}</h2>
      <ul class="mt-4 flex flex-wrap gap-1.5">
        <li v-for="trait in card.traits" :key="trait">
          <NuxtLink :to="{ path: '/cards', query: { trait } }" class="chip">
            {{ trait }}
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section v-if="card.artists.length" aria-labelledby="artist-title">
      <h2 id="artist-title" class="eyebrow">
        {{ $t('card.artist', card.artists.length) }}
      </h2>
      <ul class="mt-4 flex flex-wrap gap-1.5">
        <li v-for="artist in card.artists" :key="artist">
          <NuxtLink :to="{ path: '/cards', query: { artist } }" class="chip">
            {{ artist }}
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section v-if="products.length" aria-labelledby="products-title">
      <h2 id="products-title" class="eyebrow">{{ $t('card.availableIn') }}</h2>
      <ul class="mt-4 space-y-2 text-sm text-muted">
        <li v-for="product in products" :key="product.text">
          <NuxtLink
            v-if="product.code"
            :to="`/sets/${product.code}`"
            class="link"
            >{{ product.title }} ({{ product.code }})</NuxtLink
          >
          <template v-else>{{ product.text }}</template>
        </li>
      </ul>
    </section>
  </div>
</template>

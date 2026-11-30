<script setup lang="ts">
import type { CardItem } from '#shared/schemas/card'

defineProps<{ card: CardItem }>()
</script>

<template>
  <section aria-labelledby="effects-title">
    <h2 id="effects-title" class="eyebrow">Effet</h2>
    <p
      v-if="!card.effects.length && !card.keywords.length"
      class="mt-4 text-muted"
    >
      {{
        card.type === 'DON'
          ? 'Carte DON!! : pas d’effet propre.'
          : 'Aucun effet (carte vanilla).'
      }}
    </p>
    <p v-if="card.keywords.length" class="mt-4 flex flex-wrap gap-2">
      <EffectTag
        v-for="keyword in card.keywords"
        :key="keyword"
        :label="keyword"
        keyword
      />
    </p>
    <ul class="mt-4 divide-y divide-line border-y border-line">
      <li v-for="(effect, index) in card.effects" :key="index" class="py-5">
        <p class="text-[1.0625rem] leading-relaxed text-shell/90">
          <EffectTag
            v-for="tag in effectTags(effect)"
            :key="tag"
            :label="tag"
            class="mr-1.5 align-[0.12em]"
          /><CardEffectText :text="effect.text" />
        </p>
      </li>
      <li v-if="card.trigger" class="py-5">
        <p class="text-[1.0625rem] leading-relaxed text-shell/90">
          <EffectTag
            label="Trigger"
            class="mr-1.5 align-[0.12em]"
          /><CardEffectText :text="card.trigger" />
        </p>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
const entries = [
  {
    to: '/cards',
    title: 'Le catalogue',
    text: 'Chaque carte, à filtrer par couleur, type, coût, puissance ou rareté.',
  },
  {
    to: '/sets',
    title: 'Les sets',
    text: 'Boosters, extra boosters, starter decks et promos, set par set.',
  },
  {
    to: '/api-docs',
    title: "L'API",
    text: 'REST et JSON, sans clé : routes, paramètres, exemples et limites.',
  },
]
</script>

<template>
  <section aria-labelledby="index-title" class="shell">
    <div class="grid gap-6 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <p class="eyebrow">Sommaire</p>
        <h2 id="index-title" class="display mt-4 text-3xl sm:text-4xl">
          Trois portes d'entrée.
        </h2>
      </div>
      <ol class="border-t border-line lg:col-span-8">
        <li v-for="(entry, index) in entries" :key="entry.to">
          <NuxtLink
            :to="entry.to"
            class="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 border-b border-line py-7 transition-colors sm:gap-x-8 sm:py-9"
          >
            <span
              class="font-mono text-xs text-faint transition-colors group-hover:text-yolk"
              aria-hidden="true"
              >0{{ index + 1 }}</span
            >
            <span>
              <span
                class="display block text-2xl transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2 sm:text-4xl"
                >{{ entry.title }}</span
              >
              <span class="mt-2 block text-sm text-muted">{{
                entry.text
              }}</span>
            </span>
            <span
              class="flex size-11 items-center justify-center rounded-full border border-line-strong transition-[background-color,border-color,color,transform] duration-300 group-hover:-rotate-45 group-hover:border-yolk group-hover:bg-yolk group-hover:text-on-yolk"
              aria-hidden="true"
              >→</span
            >
          </NuxtLink>
        </li>
      </ol>
    </div>
  </section>
</template>

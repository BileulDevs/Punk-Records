<template>
  <article v-if="card" class="space-y-8">
    <NuxtLink to="/cards" class="text-sm text-slate-400 hover:text-cyan-300">
      ← Toutes les cartes
    </NuxtLink>

    <header class="space-y-3">
      <div
        class="flex h-2 max-w-xs overflow-hidden rounded-full"
        aria-hidden="true"
      >
        <span
          v-for="color in card.colors"
          :key="color"
          class="flex-1"
          :class="COLOR_CLASSES[color]"
        />
      </div>
      <h1 class="text-3xl font-bold tracking-tight">{{ card.name }}</h1>
      <p class="font-mono text-sm text-slate-400">
        {{ card.id }} · {{ card.rarity }} · {{ card.type }} ·
        {{ card.colors.join(' / ') }} ·
        <NuxtLink
          :to="`/sets/${card.set}`"
          class="text-cyan-300 hover:underline"
        >
          {{ card.set }}
        </NuxtLink>
      </p>
    </header>

    <div class="grid gap-8 md:grid-cols-[1fr_18rem]">
      <div class="space-y-8">
        <section aria-labelledby="effects-title" class="space-y-3">
          <h2 id="effects-title" class="text-lg font-semibold">Effet</h2>
          <p
            v-if="!card.effects.length && !card.keywords.length"
            class="text-slate-400"
          >
            Aucun effet (carte vanilla).
          </p>
          <p v-if="card.keywords.length" class="flex flex-wrap gap-2">
            <span
              v-for="keyword in card.keywords"
              :key="keyword"
              class="rounded bg-amber-300/15 px-2 py-0.5 text-sm font-medium text-amber-200"
            >
              {{ keyword }}
            </span>
          </p>
          <ul class="space-y-3">
            <li
              v-for="(effect, index) in card.effects"
              :key="index"
              class="rounded-lg border border-slate-800 bg-ink-raised p-4"
            >
              <p
                v-if="effectTags(effect).length"
                class="mb-2 flex flex-wrap gap-1.5"
              >
                <span
                  v-for="tag in effectTags(effect)"
                  :key="tag"
                  class="rounded bg-cyan-300/15 px-2 py-0.5 font-mono text-xs text-cyan-200"
                >
                  {{ tag }}
                </span>
              </p>
              <p class="leading-relaxed whitespace-pre-line">
                {{ effect.text }}
              </p>
            </li>
          </ul>
          <div
            v-if="card.trigger"
            class="rounded-lg border border-amber-300/40 bg-ink-raised p-4"
          >
            <p class="mb-2 font-mono text-xs text-amber-200">Trigger</p>
            <p class="leading-relaxed">{{ card.trigger }}</p>
          </div>
        </section>

        <section v-if="card.variants.length" aria-labelledby="variants-title">
          <h2 id="variants-title" class="mb-3 text-lg font-semibold">
            Impressions
          </h2>
          <ul class="flex flex-wrap gap-2 font-mono text-sm">
            <li v-for="print in prints" :key="print.label">
              <NuxtLink
                :to="print.to"
                class="block rounded-md border px-3 py-1.5"
                :class="
                  print.current
                    ? 'border-cyan-300 text-cyan-300'
                    : 'border-slate-700 hover:border-cyan-300'
                "
                :aria-current="print.current ? 'page' : undefined"
              >
                {{ print.label }}
              </NuxtLink>
            </li>
          </ul>
        </section>
      </div>

      <aside class="space-y-6">
        <dl
          class="grid grid-cols-2 gap-x-4 gap-y-3 rounded-lg border border-slate-800 bg-ink-raised p-4 text-sm"
        >
          <template v-for="stat in stats" :key="stat.label">
            <dt class="text-slate-400">{{ stat.label }}</dt>
            <dd class="font-mono">{{ stat.value }}</dd>
          </template>
        </dl>

        <div v-if="card.traits.length">
          <h2 class="mb-2 text-sm font-semibold">Traits</h2>
          <ul class="flex flex-wrap gap-1.5 text-sm">
            <li v-for="trait in card.traits" :key="trait">
              <NuxtLink
                :to="{ path: '/cards', query: { trait } }"
                class="block rounded border border-slate-700 px-2 py-0.5 hover:border-cyan-300"
              >
                {{ trait }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div v-if="card.obtainedFrom.length">
          <h2 class="mb-2 text-sm font-semibold">Disponible dans</h2>
          <ul class="space-y-1 text-sm text-slate-300">
            <li v-for="product in card.obtainedFrom" :key="product">
              {{ product }}
            </li>
          </ul>
        </div>

        <!-- The official site forbids embedding its images: link to them instead. -->
        <ul class="space-y-2 text-sm">
          <li v-if="card.imageUrl">
            <a
              :href="card.imageUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="text-cyan-300 hover:underline"
            >
              Voir l'image sur le site officiel ↗
            </a>
          </li>
          <li v-if="card.sourceUrl">
            <a
              :href="card.sourceUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="text-cyan-300 hover:underline"
            >
              Voir la carte sur la liste officielle ↗
            </a>
          </li>
        </ul>
      </aside>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { CardResponse } from '#shared/schemas/card'

const route = useRoute()
const code = computed(() => String(route.params.code))
const variant = computed(() => queryValue(route.query, 'variant'))

const { data: card, error } = await useFetch<CardResponse>(
  () => `/api/cards/${encodeURIComponent(code.value)}`,
  { query: computed(() => (variant.value ? { variant: variant.value } : {})) },
)

// Unknown or malformed card or variant: the site's 404 page, on the first render (status
// 404 for the server response) and when the URL changes in the browser.
const notFound = { statusCode: 404, statusMessage: 'Carte introuvable' }
if (error.value) throw createError({ ...notFound, fatal: true })
watch(error, (value) => {
  if (value) showError(notFound)
})

const dash = (value: number | string | null) => value ?? '—'
const stats = computed(() => {
  const c = card.value
  if (!c) return []
  return [
    c.type === 'Leader'
      ? { label: 'Vie', value: dash(c.life) }
      : { label: 'Coût', value: dash(c.cost) },
    { label: 'Puissance', value: dash(c.power) },
    { label: 'Counter', value: dash(c.counter) },
    { label: 'Attribut', value: c.attribute.join(' / ') || '—' },
    { label: 'Bloc', value: dash(c.block) },
    { label: 'Rareté', value: c.rarity },
  ]
})

// The base print and each variant, the shown one marked as current.
const prints = computed(() => {
  const c = card.value
  if (!c) return []
  return [null, ...c.variants].map((v) => ({
    label: v ? `${c.code}_${v}` : c.code,
    to: { path: `/cards/${c.code}`, query: v ? { variant: v } : {} },
    current: v === c.artVariant,
  }))
})

useHead(() => ({
  title: card.value
    ? `${card.value.name} (${card.value.id}) · Punk-Records`
    : 'Punk-Records',
}))
</script>

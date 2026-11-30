<template>
  <div>
    <!-- Wrapped: the page transition needs a root element, not a v-if comment. -->
    <article v-if="card" class="relative isolate">
      <!-- A glow drawn from the card's own colors, behind the image. -->
      <div
        class="pointer-events-none absolute inset-x-0 -top-16 -z-10 h-[46rem] opacity-50"
        :style="{ background: glow }"
        aria-hidden="true"
      />

      <div class="shell pt-8 sm:pt-12">
        <!-- Above the turning card, which can swing past its box in perspective. -->
        <nav aria-label="Fil d'Ariane" class="relative z-10">
          <ol
            class="flex flex-wrap items-center gap-2 font-mono text-xs text-muted"
          >
            <li><NuxtLink to="/cards" class="link">Catalogue</NuxtLink></li>
            <li aria-hidden="true">/</li>
            <li>
              <NuxtLink :to="`/sets/${card.set}`" class="link">{{
                card.set
              }}</NuxtLink>
            </li>
            <li aria-hidden="true">/</li>
            <li class="text-shell" aria-current="page">{{ card.id }}</li>
          </ol>
        </nav>

        <div class="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div class="lg:col-span-6 2xl:col-span-5">
            <div class="mx-auto max-w-md lg:sticky lg:top-24 lg:max-w-none">
              <CardViewer3D
                :key="card.id"
                :src="cardImageUrl(card)"
                :back="cardBackUrl(card.type)"
                :alt="`${card.name} (${card.id})`"
              />
              <p class="mt-2 text-center">
                <a
                  v-if="card.sourceUrl"
                  :href="card.sourceUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="link text-xs text-muted"
                >
                  Voir la carte sur la liste officielle ↗
                </a>
              </p>
            </div>
          </div>

          <div class="min-w-0 lg:col-span-6 2xl:col-span-7">
            <header class="@container animate-rise">
              <p class="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
                <span class="text-yolk">{{ card.id }}</span>
                <span>{{ TYPE_LABELS[card.type] }}</span>
                <span>{{ card.rarity }}</span>
                <span v-if="card.language !== 'EN'">{{ card.language }}</span>
              </p>
              <!-- Sized to its column (cqi), and broken only after a dot or a space:
                   "Marshall.D." / "Teach", never "Marshall.D.T" / "each". -->
              <h1
                class="display mt-4 text-[clamp(2rem,11cqi,4.75rem)] leading-[0.95] break-words"
              >
                <template v-for="(part, i) in nameParts" :key="i"
                  >{{ part }}<wbr
                /></template>
              </h1>
              <ul
                v-if="card.colors.length"
                class="mt-6 flex flex-wrap gap-2"
                aria-label="Couleurs"
              >
                <li
                  v-for="color in card.colors"
                  :key="color"
                  class="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs"
                >
                  <span
                    class="size-2.5 rounded-full ring-1 ring-white/15"
                    :class="COLOR_CLASSES[color]"
                    aria-hidden="true"
                  />
                  {{ COLOR_LABELS[color] }}
                </li>
              </ul>
            </header>

            <!-- Specs: big numerals, small labels, like a product sheet. -->
            <dl
              class="mt-10 grid animate-rise grid-cols-2 border-t border-l border-line [animation-delay:100ms] sm:grid-cols-3"
            >
              <div
                v-for="stat in stats"
                :key="stat.label"
                class="border-r border-b border-line px-5 py-5"
              >
                <dt class="eyebrow">{{ stat.label }}</dt>
                <dd
                  class="mt-2 truncate tabular-nums"
                  :class="
                    stat.big
                      ? 'display text-3xl sm:text-4xl'
                      : 'text-lg font-medium'
                  "
                  :title="String(stat.value)"
                >
                  {{ stat.value }}
                </dd>
              </div>
            </dl>

            <section
              aria-labelledby="effects-title"
              class="mt-14 animate-rise [animation-delay:200ms]"
            >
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
                <li
                  v-for="(effect, index) in card.effects"
                  :key="index"
                  class="py-5"
                >
                  <!-- Tags lead the text on the same line, as printed on the card. -->
                  <p class="text-[1.0625rem] leading-relaxed text-shell/90">
                    <EffectTag
                      v-for="tag in effectTags(effect)"
                      :key="tag"
                      :label="tag"
                      class="mr-1.5 align-[0.12em]"
                    /><span class="whitespace-pre-line"
                      ><template
                        v-for="(part, i) in effectSegments(effect.text)"
                        :key="i"
                        ><EffectTag
                          v-if="'tag' in part"
                          :label="part.tag"
                          :keyword="part.keyword"
                          class="mx-0.5 align-[0.12em]"
                        /><template v-else>{{ part.text }}</template></template
                      ></span
                    >
                  </p>
                </li>
                <li v-if="card.trigger" class="py-5">
                  <p class="text-[1.0625rem] leading-relaxed text-shell/90">
                    <EffectTag
                      label="Trigger"
                      class="mr-1.5 align-[0.12em]"
                    /><span
                      ><template
                        v-for="(part, i) in effectSegments(card.trigger)"
                        :key="i"
                        ><EffectTag
                          v-if="'tag' in part"
                          :label="part.tag"
                          :keyword="part.keyword"
                          class="mx-0.5 align-[0.12em]"
                        /><template v-else>{{ part.text }}</template></template
                      ></span
                    >
                  </p>
                </li>
              </ul>
            </section>

            <div class="mt-14 grid gap-10 sm:grid-cols-2">
              <section v-if="card.traits.length" aria-labelledby="traits-title">
                <h2 id="traits-title" class="eyebrow">Traits</h2>
                <ul class="mt-4 flex flex-wrap gap-1.5">
                  <li v-for="trait in card.traits" :key="trait">
                    <NuxtLink
                      :to="{ path: '/cards', query: { trait } }"
                      class="chip"
                    >
                      {{ trait }}
                    </NuxtLink>
                  </li>
                </ul>
              </section>

              <section
                v-if="card.obtainedFrom.length"
                aria-labelledby="products-title"
              >
                <h2 id="products-title" class="eyebrow">Disponible dans</h2>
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
          </div>
        </div>

        <!-- Every print of this card number, as thumbnails. -->
        <section
          v-if="card.prints.length > 1"
          aria-labelledby="variants-title"
          class="mt-24 border-t border-line pt-10"
        >
          <div class="flex items-baseline justify-between gap-4">
            <h2 id="variants-title" class="display text-2xl sm:text-3xl">
              Versions de la carte
            </h2>
            <p class="font-mono text-xs text-muted">
              {{ card.prints.length }} versions
            </p>
          </div>
          <ul
            class="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-8"
          >
            <li v-for="print in prints" :key="print.label">
              <NuxtLink
                :to="print.to"
                class="group block"
                :aria-current="print.current ? 'page' : undefined"
              >
                <span
                  class="card-corners block ring-offset-4 ring-offset-page transition-[box-shadow,opacity]"
                  :class="
                    print.current
                      ? 'ring-2 ring-yolk'
                      : 'opacity-70 group-hover:opacity-100'
                  "
                >
                  <CardImage :src="print.image" alt="" />
                </span>
                <span
                  class="mt-3 block font-mono text-[0.6875rem]"
                  :class="print.current ? 'text-yolk' : 'text-muted'"
                >
                  {{ print.label }}
                </span>
                <span class="block font-mono text-[0.6875rem] text-faint">
                  {{ print.detail }}
                </span>
              </NuxtLink>
            </li>
          </ul>
        </section>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import { TYPE_LABELS } from '#shared/card-values'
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

// Names glue words with dots, brackets, quotes and capitals ("Marshall.D.Teach",
// "Miss.MerryChristmas(Drophy)", 'Eustass"Captain"Kid'): a line may break there.
const nameParts = computed(
  () => card.value?.name.split(/(?<=[.)"])|(?=[("])|(?<=[a-z])(?=[A-Z])/) ?? [],
)

const glow = computed(() => {
  const colors = card.value?.colors.map((c) => COLOR_VALUES[c]) ?? []
  const [first = 'var(--color-yolk)', second = first] = colors
  return `radial-gradient(40% 50% at 22% 30%, color-mix(in srgb, ${first} 35%, transparent), transparent 70%), radial-gradient(35% 45% at 35% 45%, color-mix(in srgb, ${second} 25%, transparent), transparent 70%)`
})

const dash = (value: number | string | null) => value ?? '—'
const stats = computed(() => {
  const c = card.value
  if (!c) return []
  // A DON!! card has no stat: only its version.
  if (c.type === 'DON')
    return [{ label: 'Version', value: c.rarity, big: true }]
  return [
    c.type === 'Leader'
      ? { label: 'Vie', value: dash(c.life), big: true }
      : { label: 'Coût', value: dash(c.cost), big: true },
    { label: 'Puissance', value: dash(c.power), big: true },
    { label: 'Counter', value: dash(c.counter), big: true },
    { label: 'Attribut', value: c.attribute.join(' / ') || '—' },
    { label: 'Bloc', value: dash(c.block) },
    { label: 'Rareté', value: c.rarity },
  ]
})

// Products the card comes from, linked to their set when the name carries its code.
const products = computed(() =>
  (card.value?.obtainedFrom ?? []).map((text) => ({
    text,
    ...productSet(text),
  })),
)

// The base print and each variant, the shown one marked as current.
const prints = computed(() => {
  const c = card.value
  if (!c) return []
  return c.prints.map((p) => ({
    label: p.id,
    // What tells the prints apart: version, and language when not English.
    detail: p.language === 'EN' ? p.rarity : `${p.rarity} · ${p.language}`,
    image: cardImageUrl({ id: p.id, type: c.type }),
    to: {
      path: `/cards/${c.code}`,
      query: p.artVariant ? { variant: p.artVariant } : {},
    },
    current: p.artVariant === c.artVariant,
  }))
})

usePageSeo(() => {
  const c = card.value
  if (!c) return { title: 'Carte', description: '' }
  return {
    title: `${c.name} (${c.id})`,
    description: `${c.name} (${c.id}), ${c.type} ${c.colors.join('/')} du set ${c.set}. ${c.effectText ?? 'Sans effet.'}`,
    image: cardImageUrl(c),
  }
})
</script>

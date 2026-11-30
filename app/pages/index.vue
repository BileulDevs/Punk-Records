<template>
  <div>
    <!-- Hero: the video sets the scene, the archive's readout and the search do the work. -->
    <section
      aria-labelledby="hero-title"
      class="relative isolate flex min-h-[max(40rem,100svh)] flex-col overflow-hidden"
    >
      <HeroVideo v-model:playing="playing" />

      <div class="shell relative flex flex-1 flex-col pt-28 pb-10 sm:pt-32">
        <p
          class="eyebrow flex animate-fade items-center gap-3 text-shell/70 [animation-delay:100ms]"
        >
          <span class="h-px w-8 bg-yolk" aria-hidden="true" />
          Archive · ONE PIECE Card Game
        </p>

        <div
          class="mt-auto grid items-end gap-x-12 gap-y-10 pt-16 lg:grid-cols-12"
        >
          <div class="lg:col-span-7">
            <h1
              id="hero-title"
              class="display text-[clamp(2.75rem,7.4vw,8rem)] leading-[0.92] lg:w-[150%]"
            >
              <span class="block overflow-hidden pb-[0.06em]">
                <span class="block animate-rise [animation-delay:150ms]">
                  Chaque carte.
                </span>
              </span>
              <span class="block overflow-hidden pb-[0.06em]">
                <span
                  class="block animate-rise text-transparent [-webkit-text-stroke:1.5px_var(--color-shell)] [animation-delay:280ms]"
                >
                  Une archive.
                </span>
              </span>
            </h1>
            <p
              class="mt-8 max-w-xl animate-rise text-base leading-relaxed text-shell/80 [animation-delay:420ms] sm:text-lg"
            >
              Effets, caractéristiques, variantes et sets de la liste
              officielle, rassemblés au même endroit, et ouverts à tous par une
              API publique.
            </p>
            <div class="mt-8 max-w-2xl animate-rise [animation-delay:540ms]">
              <CardSearch large />
              <p class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                <span>Essayer :</span>
                <NuxtLink
                  v-for="example in examples"
                  :key="example.label"
                  :to="example.to"
                  class="link text-shell/80"
                >
                  {{ example.label }}
                </NuxtLink>
              </p>
            </div>
          </div>

          <!-- The archive's readout: live counts from the API. -->
          <dl
            class="grid animate-fade grid-cols-3 border-t border-white/15 [animation-delay:700ms] lg:col-span-4 lg:col-start-9 lg:grid-cols-1"
          >
            <div
              v-for="stat in stats"
              :key="stat.label"
              class="flex flex-col gap-1 border-white/15 py-4 pr-3 lg:flex-row lg:items-baseline lg:justify-between lg:border-b lg:pr-0"
            >
              <dt class="eyebrow text-shell/60">{{ stat.label }}</dt>
              <dd class="display text-xl sm:text-2xl lg:text-3xl">
                <CountUp
                  v-if="typeof stat.value === 'number'"
                  :value="stat.value"
                />
                <template v-else>{{ stat.value }}</template>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- Every set, scrolling by like a ticker; decorative, the sets page lists them. -->
      <div
        class="relative flex items-center border-t border-white/10 bg-page/40"
      >
        <div class="min-w-0 flex-1 overflow-hidden" aria-hidden="true">
          <div
            class="flex w-max animate-marquee gap-10 py-3.5 font-mono text-[0.6875rem] tracking-[0.14em] whitespace-nowrap text-shell/50 uppercase hover:[animation-play-state:paused]"
          >
            <template v-for="copy in 2" :key="copy">
              <span v-for="set in tickerSets" :key="`${copy}-${set.code}`">
                <span class="text-yolk/80">{{ set.code }}</span>
                {{ set.title }}
              </span>
            </template>
          </div>
        </div>
        <button
          type="button"
          class="flex shrink-0 items-center gap-2 border-l border-white/10 px-4 py-3.5 font-mono text-[0.6875rem] tracking-[0.14em] text-shell/70 uppercase transition-colors hover:text-yolk"
          :aria-pressed="!playing"
          @click="playing = !playing"
        >
          <span
            class="flex size-3 items-center justify-center"
            aria-hidden="true"
          >
            <svg v-if="playing" viewBox="0 0 12 12" class="size-3 fill-current">
              <rect x="2" y="1.5" width="2.6" height="9" />
              <rect x="7.4" y="1.5" width="2.6" height="9" />
            </svg>
            <svg v-else viewBox="0 0 12 12" class="size-3 fill-current">
              <path d="M3 1.5v9l7.5-4.5z" />
            </svg>
          </span>
          {{ playing ? 'Pause' : 'Lecture' }}
          <span class="sr-only">de la vidéo d'arrière-plan</span>
        </button>
      </div>
    </section>

    <!-- Contents: the three ways into the archive, as an editorial index. -->
    <section aria-labelledby="index-title" class="shell pt-24 sm:pt-32">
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

    <!-- The newest booster's headline cards: the cards are the show. -->
    <section
      v-if="latest && showcase?.data.length"
      aria-labelledby="latest-title"
      class="pt-24 sm:pt-32"
    >
      <div class="shell flex flex-wrap items-end justify-between gap-6">
        <div>
          <p class="eyebrow">
            Dernier booster · <span class="text-yolk">{{ latest.code }}</span>
          </p>
          <h2 id="latest-title" class="display mt-4 text-3xl sm:text-5xl">
            {{ latestName.title ?? latest.code }}
          </h2>
        </div>
        <div class="flex items-center gap-3">
          <NuxtLink :to="`/sets/${latest.code}`" class="btn btn-ghost">
            Voir les {{ latest.cardCount }} cartes
            <span aria-hidden="true">→</span>
          </NuxtLink>
          <button
            v-for="arrow in arrows"
            :key="arrow.direction"
            type="button"
            class="hidden size-11 items-center justify-center rounded-full border border-line-strong transition-[border-color,background-color,color,opacity] hover:border-yolk hover:bg-yolk hover:text-on-yolk disabled:pointer-events-none disabled:opacity-30 sm:flex"
            :disabled="!arrow.enabled"
            :aria-label="arrow.label"
            aria-controls="latest-rail"
            @click="rail.step(arrow.direction)"
          >
            <span aria-hidden="true">{{ arrow.icon }}</span>
          </button>
        </div>
      </div>
      <!-- Grab and drag with the mouse, swipe on touch; the list stops at its last card. -->
      <ul
        id="latest-rail"
        ref="railEl"
        class="shell mt-12 flex scroll-px-5 gap-5 overflow-x-auto pt-2 pb-6 [contain:paint] [scrollbar-width:none] sm:scroll-px-8 sm:gap-7 lg:scroll-px-12 [&::-webkit-scrollbar]:hidden"
        :class="[
          rail.grabbing.value ? 'cursor-grabbing select-none' : 'cursor-grab',
          { 'snap-x snap-mandatory': !rail.free.value },
        ]"
        v-on="rail.listeners"
        @click.capture="rail.onClickCapture"
      >
        <li
          v-for="card in showcase.data"
          :key="card.id"
          class="w-[58vw] max-w-[15rem] shrink-0 snap-start sm:w-[15rem]"
        >
          <CardTile :card="card" />
        </li>
        <li class="w-[58vw] max-w-[15rem] shrink-0 snap-start sm:w-[15rem]">
          <NuxtLink
            :to="`/sets/${latest.code}`"
            class="card-corners group flex aspect-[600/838] flex-col items-center justify-center gap-4 border border-dashed border-line-strong p-6 text-center transition-colors hover:border-yolk"
          >
            <span
              class="flex size-12 items-center justify-center rounded-full border border-line-strong transition-[background-color,border-color,color] group-hover:border-yolk group-hover:bg-yolk group-hover:text-on-yolk"
              aria-hidden="true"
              >→</span
            >
            <span class="display text-lg">Tout le set</span>
            <span class="font-mono text-xs text-muted"
              >{{ latest.cardCount }} cartes</span
            >
          </NuxtLink>
        </li>
      </ul>
    </section>

    <!-- The API, shown the way a developer meets it: a request and its answer. -->
    <section aria-labelledby="api-title" class="shell pt-24 sm:pt-32">
      <div
        class="grid overflow-hidden rounded-2xl border border-line bg-raised lg:grid-cols-2"
      >
        <div class="flex flex-col justify-between gap-10 p-8 sm:p-12">
          <div>
            <p class="eyebrow">API publique</p>
            <h2 id="api-title" class="display mt-4 text-3xl sm:text-4xl">
              Toute l'archive, en JSON.
            </h2>
            <p class="mt-4 max-w-md leading-relaxed text-muted">
              Les mêmes données que le site, sans clé ni inscription. Pour vos
              deck builders, bots et outils de collection.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-x-6 gap-y-4">
            <NuxtLink to="/api-docs" class="btn btn-primary">
              Lire la documentation
            </NuxtLink>
            <ul
              class="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.6875rem] text-muted uppercase"
            >
              <li>REST</li>
              <li>Sans clé</li>
              <li>CORS ouvert</li>
              <li>120 req/min</li>
            </ul>
          </div>
        </div>
        <div
          class="border-t border-line bg-page/60 p-6 font-mono text-[0.8125rem] leading-relaxed sm:p-8 lg:border-t-0 lg:border-l"
        >
          <p class="text-muted">
            <span class="text-yolk">$</span> curl {{ origin }}/api/cards?q=luffy
          </p>
          <pre class="mt-5 overflow-x-auto text-shell/85"><code>{
  <span class="text-op-blue">"data"</span>: [{
    <span class="text-op-blue">"id"</span>: <span class="text-op-green">"OP05-119"</span>,
    <span class="text-op-blue">"name"</span>: <span class="text-op-green">"Monkey.D.Luffy"</span>,
    <span class="text-op-blue">"type"</span>: <span class="text-op-green">"Character"</span>,
    <span class="text-op-blue">"cost"</span>: <span class="text-yolk">10</span>,
    <span class="text-op-blue">"power"</span>: <span class="text-yolk">12000</span>,
    <span class="text-op-blue">"rarity"</span>: <span class="text-op-green">"SEC"</span>
  }, …],
  <span class="text-op-blue">"meta"</span>: { <span class="text-op-blue">"page"</span>: <span class="text-yolk">1</span>, <span class="text-op-blue">"total"</span>: <span class="text-yolk">{{ printsCount ?? '…' }}</span> }
}</code></pre>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { SetResponse } from '#shared/schemas/card'
import type { CardListResponse } from '#shared/schemas/card-list'

const { data: sets } = await useFetch<SetResponse[]>('/api/sets')

const latest = computed(() => latestBooster(sets.value ?? []))
const latestName = computed(() => splitSetName(latest.value?.name ?? null))

// Leaders and top rarities of the newest booster, base prints only.
const { data: showcase } = await useFetch<CardListResponse>('/api/cards', {
  query: computed(() => ({
    set: latest.value?.code,
    rarity: ['L', 'SR', 'SEC'],
    variant: 'none',
    limit: 12,
  })),
  immediate: !!latest.value,
})

const playing = ref(true)

const railEl = useTemplateRef<HTMLElement>('railEl')
const rail = useDragScroll(railEl)
const arrows = computed(() => [
  {
    direction: -1 as const,
    icon: '←',
    label: 'Cartes précédentes',
    enabled: rail.canPrev.value,
  },
  {
    direction: 1 as const,
    icon: '→',
    label: 'Cartes suivantes',
    enabled: rail.canNext.value,
  },
])

const printsCount = computed(() =>
  sets.value ? sets.value.reduce((n, s) => n + s.cardCount, 0) : null,
)
// Shown as "…" if the API cannot be reached: the search still works.
const stats = computed(() => [
  { label: 'Cartes', value: printsCount.value ?? '…' },
  { label: 'Sets', value: sets.value?.length ?? '…' },
  { label: 'Dernier', value: latest.value?.code ?? '…' },
])

const tickerSets = computed(() =>
  (sets.value ?? []).map((s) => ({
    code: s.code,
    title: splitSetName(s.name).title ?? '',
  })),
)

const examples = [
  { label: 'Shanks', to: { path: '/cards', query: { q: 'Shanks' } } },
  {
    label: 'Leaders violets',
    to: { path: '/cards', query: { type: 'Leader', color: 'Purple' } },
  },
  { label: 'Secrètes', to: { path: '/cards', query: { rarity: 'SEC' } } },
]

const entries = [
  {
    to: '/cards',
    title: 'Le catalogue',
    text: 'Chaque impression, à filtrer par couleur, type, coût, puissance ou rareté.',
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

const origin = useSiteUrl()

usePageSeo({
  title: 'Punk-Records',
  description:
    'Toutes les cartes du ONE PIECE Card Game : recherche par nom, filtres, fiches détaillées, sets et API publique gratuite.',
})
</script>

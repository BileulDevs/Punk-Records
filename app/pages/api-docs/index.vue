<script setup lang="ts">
import type { OpenApiDocument } from '~/utils/api-routes'

// The page is generated from the OpenAPI document, so it always matches the API.
const { data: doc, error } =
  await useFetch<OpenApiDocument>('/api/openapi.json')

const origin = computed(() => doc.value?.servers[0]?.url ?? '')
const routes = computed(() => (doc.value ? apiRoutes(doc.value) : []))

/** Just under the fixed header, where a jump to an article puts its top (scroll-mt-24). */
const READING_LINE = 140

/**
 * The route being read, highlighted in the list. While scrolling: the last article whose
 * top has passed the reading line, or the last one at the bottom of the page (the short
 * last articles never reach the line). A click in the list marks its route right away and
 * keeps it until the visitor scrolls by hand: the jump itself may stop short of the line.
 */
const activeAnchor = ref<string | null>(null)
let pinned = false
let frame = 0

function updateActiveAnchor() {
  frame = 0
  if (pinned) return
  const atBottom =
    window.innerHeight + window.scrollY >= document.body.scrollHeight - 2
  let active: string | null = null
  for (const route of routes.value) {
    const top = document
      .getElementById(route.anchor)
      ?.getBoundingClientRect().top
    if (top !== undefined && top <= READING_LINE) active = route.anchor
  }
  activeAnchor.value = atBottom
    ? (routes.value.at(-1)?.anchor ?? active)
    : active
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(updateActiveAnchor)
}

function selectRoute(anchor: string) {
  activeAnchor.value = anchor
  pinned = true
}

// Scrolling by hand (wheel, touch, keys) hands the highlight back to the scroll position.
function release() {
  pinned = false
}
const MANUAL_SCROLL_EVENTS = ['wheel', 'touchmove', 'keydown'] as const

onMounted(() => {
  updateActiveAnchor()
  window.addEventListener('scroll', onScroll, { passive: true })
  for (const name of MANUAL_SCROLL_EVENTS)
    window.addEventListener(name, release, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  for (const name of MANUAL_SCROLL_EVENTS)
    window.removeEventListener(name, release)
  cancelAnimationFrame(frame)
})

const rules = [
  {
    title: '120 requêtes par minute',
    text: "Par adresse IP. Chaque réponse indique RateLimit-Remaining et RateLimit-Reset ; au-delà, l'API répond 429 avec Retry-After.",
  },
  {
    title: 'Réponses en cache',
    text: 'Les données changent rarement : les réponses sont gardées une heure, avec ETag (304 si rien n’a changé). Gardez-les en cache de votre côté aussi.',
  },
  {
    title: 'Erreurs en JSON',
    text: 'Toute erreur répond { error: { code, message, details } } ; un 400 détaille chaque paramètre invalide.',
  },
  {
    title: 'CORS ouvert',
    text: "L'API s'appelle depuis n'importe quel site web, directement depuis le navigateur.",
  },
  {
    title: 'Données de la liste officielle',
    text: 'Textes en anglais, tirés de la liste officielle des cartes. Projet de fans non affilié à Bandai : les images restent sur le site officiel.',
  },
  {
    title: 'Lecture seule',
    text: "Seules les requêtes GET sont acceptées ; toute autre méthode répond 405. /api/health indique l'état du service.",
  },
]

usePageSeo({
  title: "Documentation de l'API",
  description:
    'API REST publique et gratuite des cartes du ONE PIECE Card Game : routes, paramètres, exemples curl, limites et description OpenAPI.',
})
</script>

<template>
  <div class="shell pt-12 sm:pt-16">
    <PageHeader eyebrow="03 — API" title="API publique">
      <template #lead>
        <p>
          Toutes les données du site en JSON, en lecture seule, sans clé ni
          inscription. Les routes ci-dessous sont tirées de la
          <a href="/api/openapi.json" class="link text-shell"
            >description OpenAPI 3.1</a
          >, à importer dans Postman, Insomnia, Scalar ou un générateur de
          client.
        </p>
        <NuxtLink to="/api-docs/swagger" class="btn btn-primary mt-6">
          Essayer dans Swagger UI <span aria-hidden="true">→</span>
        </NuxtLink>
      </template>
      <template #aside>
        <p class="eyebrow">Adresse de base</p>
        <p
          class="mt-2 rounded-lg border border-line bg-raised px-4 py-3 font-mono text-sm break-all text-shell"
        >
          {{ origin }}
        </p>
      </template>
    </PageHeader>

    <section aria-labelledby="rules-title" class="pt-16">
      <h2 id="rules-title" class="display text-2xl sm:text-3xl">
        Règles d'usage
      </h2>
      <ol
        class="mt-8 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3"
      >
        <li
          v-for="(rule, index) in rules"
          :key="rule.title"
          class="border-r border-b border-line p-6"
        >
          <p class="font-mono text-xs text-yolk" aria-hidden="true">
            0{{ index + 1 }}
          </p>
          <h3 class="mt-4 font-medium">{{ rule.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            {{ rule.text }}
          </p>
        </li>
      </ol>
    </section>

    <section
      aria-labelledby="routes-title"
      class="grid gap-12 pt-20 lg:grid-cols-[14rem_1fr]"
    >
      <div>
        <h2 id="routes-title" class="display text-2xl sm:text-3xl">Routes</h2>
        <nav
          v-if="routes.length"
          aria-label="Routes de l'API"
          class="mt-6 hidden lg:sticky lg:top-24 lg:block"
        >
          <ul class="space-y-1 border-l border-line font-mono text-xs">
            <li v-for="route in routes" :key="route.anchor">
              <a
                :href="`#${route.anchor}`"
                class="-ml-px block border-l py-1.5 pl-4 break-all transition-colors hover:border-yolk hover:text-shell"
                :class="
                  route.anchor === activeAnchor
                    ? 'border-yolk text-shell'
                    : 'border-transparent text-muted'
                "
                :aria-current="
                  route.anchor === activeAnchor ? 'location' : undefined
                "
                @click="selectRoute(route.anchor)"
                >{{ route.path }}</a
              >
            </li>
          </ul>
        </nav>
      </div>

      <div class="min-w-0 space-y-6">
        <StatePanel
          v-if="error"
          tone="error"
          title="La description de l'API ne peut pas être chargée pour le moment"
        >
          <p>Réessayez dans quelques instants.</p>
        </StatePanel>
        <ApiRouteCard
          v-for="route in routes"
          :key="route.path"
          :route="route"
        />
      </div>
    </section>
  </div>
</template>

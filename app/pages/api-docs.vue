<template>
  <div class="shell pt-12 sm:pt-16">
    <header
      class="grid gap-8 border-b border-line pb-10 lg:grid-cols-12 lg:items-end"
    >
      <div class="lg:col-span-7">
        <p class="eyebrow">03 — API</p>
        <h1 class="display mt-3 text-5xl sm:text-7xl">API publique</h1>
        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          Toutes les données du site en JSON, en lecture seule, sans clé ni
          inscription. Les routes ci-dessous sont tirées de la
          <a href="/api/openapi.json" class="link text-shell"
            >description OpenAPI 3.1</a
          >, à importer dans Postman, Insomnia, Scalar ou un générateur de
          client.
        </p>
      </div>
      <div class="lg:col-span-5 lg:justify-self-end">
        <p class="eyebrow">Adresse de base</p>
        <p
          class="mt-2 rounded-lg border border-line bg-raised px-4 py-3 font-mono text-sm break-all text-shell"
        >
          {{ origin }}
        </p>
      </div>
    </header>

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
        <!-- On large screens, a table of contents that stays in view. -->
        <nav
          v-if="routes.length"
          aria-label="Routes de l'API"
          class="mt-6 hidden lg:sticky lg:top-24 lg:block"
        >
          <ul class="space-y-1 border-l border-line font-mono text-xs">
            <li v-for="route in routes" :key="route.anchor">
              <a
                :href="`#${route.anchor}`"
                class="-ml-px block border-l border-transparent py-1.5 pl-4 break-all text-muted transition-colors hover:border-yolk hover:text-shell"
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

        <article
          v-for="route in routes"
          :id="route.anchor"
          :key="route.path"
          class="scroll-mt-24 space-y-6 rounded-xl border border-line bg-raised p-6 sm:p-8"
        >
          <header class="space-y-2">
            <h3
              class="flex flex-wrap items-center gap-3 font-mono text-[0.9375rem]"
            >
              <span
                class="rounded-[4px] bg-yolk px-2 py-0.5 text-xs font-medium text-on-yolk"
              >
                GET
              </span>
              <span class="break-all">{{ route.path }}</span>
            </h3>
            <p class="font-medium">{{ route.summary }}</p>
            <p
              v-if="route.description"
              class="text-sm leading-relaxed text-muted"
            >
              {{ route.description }}
            </p>
          </header>

          <div v-if="route.parameters.length" class="overflow-x-auto">
            <table class="w-full min-w-[36rem] text-left text-sm">
              <caption class="sr-only">
                Paramètres de
                {{
                  route.path
                }}
              </caption>
              <thead>
                <tr class="border-b border-line">
                  <th scope="col" class="eyebrow py-2 pr-4 font-normal">
                    Paramètre
                  </th>
                  <th scope="col" class="eyebrow py-2 pr-4 font-normal">
                    Valeurs
                  </th>
                  <th scope="col" class="eyebrow py-2 font-normal">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-line">
                <tr v-for="param in route.parameters" :key="param.name">
                  <td class="py-2.5 pr-4 align-top font-mono whitespace-nowrap">
                    {{ param.name
                    }}<span v-if="param.in === 'path'" class="text-yolk"
                      >*</span
                    >
                  </td>
                  <td
                    class="py-2.5 pr-4 align-top font-mono text-xs text-muted"
                  >
                    {{ param.values }}
                  </td>
                  <td class="py-2.5 align-top text-shell/85">
                    {{ param.description }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div v-if="route.example" class="space-y-3">
            <CodeBlock :code="route.example" />
            <a
              :href="route.exampleUrl"
              target="_blank"
              rel="noopener"
              class="link text-sm text-muted"
            >
              Essayer dans le navigateur ↗
            </a>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
interface Parameter {
  name: string
  in: 'query' | 'path'
  description?: string
  schema?: {
    type?: string
    enum?: string[]
    items?: { enum?: string[]; type?: string }
    minimum?: number
    maximum?: number
    default?: unknown
  }
}
interface Operation {
  summary: string
  description?: string
  parameters?: Parameter[]
  'x-codeSamples'?: { source: string }[]
}
interface OpenApi {
  servers: { url: string }[]
  paths: Record<string, { get: Operation }>
}

// The page is generated from the OpenAPI document, so it always matches the API.
const { data: doc, error } = await useFetch<OpenApi>('/api/openapi.json')

const origin = computed(() => doc.value?.servers[0]?.url ?? '')

/** Allowed values of a parameter in one short line. */
function values(schema: Parameter['schema']): string {
  if (!schema) return ''
  const list = schema.enum ?? schema.items?.enum
  if (list) return list.join(', ')
  const type = schema.items?.type
    ? `liste de ${schema.items.type}`
    : (schema.type ?? '')
  const { minimum: min, maximum: max } = schema
  const range =
    min !== undefined && max !== undefined
      ? ` ${min}–${max}`
      : min !== undefined
        ? ` ≥ ${min}`
        : ''
  const fallback =
    schema.default !== undefined ? ` (défaut ${schema.default})` : ''
  return `${type}${range}${fallback}`.trim()
}

const routes = computed(() =>
  Object.entries(doc.value?.paths ?? {}).map(([path, { get }]) => {
    const example = get['x-codeSamples']?.[0]?.source ?? ''
    return {
      path,
      anchor: path.replace(/[^a-z]+/gi, '-').replace(/^-|-$/g, ''),
      summary: get.summary,
      description: get.description,
      parameters: (get.parameters ?? []).map((p) => ({
        name: p.name,
        in: p.in,
        description: p.description ?? '',
        values: values(p.schema),
      })),
      example,
      exampleUrl: example.match(/"([^"]+)"/)?.[1] ?? '',
    }
  }),
)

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

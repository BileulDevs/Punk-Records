<template>
  <div class="space-y-12">
    <header class="space-y-3">
      <h1 class="text-3xl font-bold tracking-tight">API publique</h1>
      <p class="max-w-2xl text-lg text-slate-300">
        Toutes les données du site en JSON, en lecture seule, sans clé ni
        inscription. Les routes ci-dessous sont tirées de la
        <a
          href="/api/openapi.json"
          class="text-cyan-300 underline hover:text-cyan-200"
          >description OpenAPI 3.1</a
        >, à importer dans Postman, Insomnia, Scalar ou un générateur de client.
      </p>
      <p class="font-mono text-sm text-slate-400">
        Adresse de base : <span class="text-slate-200">{{ origin }}</span>
      </p>
    </header>

    <section aria-labelledby="rules-title" class="space-y-4">
      <h2 id="rules-title" class="text-xl font-semibold">Règles d'usage</h2>
      <ul class="grid gap-3 sm:grid-cols-2">
        <li
          v-for="rule in rules"
          :key="rule.title"
          class="rounded-lg border border-slate-800 bg-ink-raised p-4"
        >
          <h3 class="font-semibold text-amber-300">{{ rule.title }}</h3>
          <p class="mt-1 text-sm text-slate-300">{{ rule.text }}</p>
        </li>
      </ul>
    </section>

    <section aria-labelledby="routes-title" class="space-y-6">
      <h2 id="routes-title" class="text-xl font-semibold">Routes</h2>
      <p v-if="error" role="alert" class="text-slate-400">
        La description de l'API ne peut pas être chargée pour le moment.
      </p>
      <article
        v-for="route in routes"
        :id="route.anchor"
        :key="route.path"
        class="space-y-4 rounded-lg border border-slate-800 p-5"
      >
        <header class="space-y-1">
          <h3 class="flex flex-wrap items-baseline gap-3 font-mono">
            <span
              class="rounded bg-cyan-300/15 px-2 py-0.5 text-sm text-cyan-200"
            >
              GET
            </span>
            <span class="break-all">{{ route.path }}</span>
          </h3>
          <p class="font-medium">{{ route.summary }}</p>
          <p v-if="route.description" class="text-sm text-slate-400">
            {{ route.description }}
          </p>
        </header>

        <div v-if="route.parameters.length" class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <caption class="sr-only">
              Paramètres de
              {{
                route.path
              }}
            </caption>
            <thead class="text-slate-400">
              <tr>
                <th scope="col" class="py-1 pr-4 font-medium">Paramètre</th>
                <th scope="col" class="py-1 pr-4 font-medium">Valeurs</th>
                <th scope="col" class="py-1 font-medium">Description</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-800">
              <tr v-for="param in route.parameters" :key="param.name">
                <td class="py-1.5 pr-4 align-top font-mono whitespace-nowrap">
                  {{ param.name
                  }}<span v-if="param.in === 'path'" class="text-amber-300"
                    >*</span
                  >
                </td>
                <td
                  class="py-1.5 pr-4 align-top font-mono text-xs text-slate-300"
                >
                  {{ param.values }}
                </td>
                <td class="py-1.5 align-top text-slate-300">
                  {{ param.description }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-if="route.example" class="space-y-2">
          <pre
            class="overflow-x-auto rounded-md bg-slate-950 p-3 font-mono text-sm text-slate-200"
          ><code>{{ route.example }}</code></pre>
          <a
            :href="route.exampleUrl"
            target="_blank"
            rel="noopener"
            class="text-sm text-cyan-300 hover:underline"
          >
            Essayer dans le navigateur ↗
          </a>
        </div>
      </article>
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

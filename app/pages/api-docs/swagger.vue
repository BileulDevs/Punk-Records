<script setup lang="ts">
import { withoutEmptyParams } from '~/utils/query'

/**
 * Swagger UI on the same OpenAPI document as the documentation page, to try each route
 * from the browser. Swagger UI is browser-only and heavy (about 1 MB): its script and
 * styles load on this page only, after mount, so the server renders the page frame and
 * no other page pays for it. It is self-hosted (swagger-ui-dist): no third-party request.
 */
const container = useTemplateRef('container')
const status = ref<'loading' | 'ready' | 'error'>('loading')

onMounted(async () => {
  try {
    const [{ default: SwaggerUIBundle }] = await Promise.all([
      import('swagger-ui-dist/swagger-ui-es-bundle.js'),
      import('swagger-ui-dist/swagger-ui.css'),
    ])
    if (!container.value) return
    SwaggerUIBundle({
      domNode: container.value,
      url: '/api/openapi.json',
      deepLinking: true,
      docExpansion: 'list',
      defaultModelsExpandDepth: 0,
      tryItOutEnabled: true,
      displayRequestDuration: true,
      // A list cleared back to "--" is sent as "rarity=", which the API rejects (an empty
      // list is not a filter): send only the parameters that have a value.
      requestInterceptor: (request) => ({
        ...request,
        url: withoutEmptyParams(request.url),
      }),
    })
    status.value = 'ready'
  } catch (error) {
    console.error('Swagger UI could not load', error)
    status.value = 'error'
  }
})

// Swagger UI's own dark theme hangs on this class of <html>; set on this page only.
useHead({ htmlAttrs: { class: 'dark-mode' } })

usePageSeo({
  title: 'Swagger UI',
  description:
    "Swagger UI de l'API publique Punk-Records : chaque route du ONE PIECE Card Game à essayer depuis le navigateur.",
})
</script>

<template>
  <div class="shell pt-12 sm:pt-16">
    <PageHeader eyebrow="03 — API" title="Swagger UI">
      <template #lead>
        <p>
          Chaque route de l'API, à essayer directement depuis le navigateur :
          ouvrez une route, puis « Execute ». Les requêtes partent vers ce
          serveur, avec les mêmes limites que l'API.
        </p>
      </template>
      <template #aside>
        <div class="flex flex-wrap gap-3">
          <NuxtLink to="/api-docs" class="btn btn-ghost">
            <span aria-hidden="true">←</span> Documentation
          </NuxtLink>
          <a href="/api/openapi.json" class="btn btn-ghost">openapi.json</a>
        </div>
      </template>
    </PageHeader>

    <div class="mt-10">
      <StatePanel
        v-if="status === 'error'"
        tone="error"
        title="Swagger UI ne peut pas être chargé pour le moment"
      >
        <p>
          La
          <NuxtLink to="/api-docs" class="link text-shell"
            >documentation</NuxtLink
          >
          reste disponible.
        </p>
      </StatePanel>
      <div
        v-else
        class="swagger overflow-hidden rounded-xl border border-line bg-raised px-2 py-4 sm:px-6"
        :aria-busy="status === 'loading'"
      >
        <div v-if="status === 'loading'" class="space-y-3 p-4">
          <div class="skeleton h-6 w-1/3 rounded" />
          <div class="skeleton h-12 rounded" />
          <div class="skeleton h-12 rounded" />
          <div class="skeleton h-12 rounded" />
        </div>
        <div ref="container" />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Swagger UI's dark theme, on the site's surface and in its fonts. */
.swagger :deep(.swagger-ui),
.swagger :deep(.swagger-ui .scheme-container) {
  background: transparent;
  box-shadow: none;
}

.swagger :deep(.swagger-ui),
.swagger :deep(.swagger-ui .info .title) {
  font-family: var(--font-sans);
}

.swagger :deep(.swagger-ui code),
.swagger :deep(.swagger-ui pre) {
  font-family: var(--font-mono);
}

/* The page header already gives the title and the document link. */
.swagger :deep(.swagger-ui .information-container) {
  display: none;
}
</style>

<style>
/* Swagger UI's dark theme also paints the whole page (html.dark-mode): keep the site's. */
:root.dark-mode {
  background: var(--color-page);
}
</style>

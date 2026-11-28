// https://nuxt.com/docs/api/configuration/nuxt-config

/** How long an API response is served from the cache before being refreshed (seconds). */
const API_CACHE_SECONDS = 3600

export default defineNuxtConfig({
  modules: ['@nuxt/eslint'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  routeRules: {
    // Card data only changes on import: cache API responses (ETag, Cache-Control,
    // stale-while-revalidate; errors are never cached) and open them to any origin.
    // A fresh import is visible after at most API_CACHE_SECONDS.
    '/api/**': { swr: API_CACHE_SECONDS, cors: true },
  },
  hooks: {
    // API errors first (server/error.ts), then Nuxt's own handler for the pages.
    'nitro:config'(config) {
      config.errorHandler = [
        '~~/server/error',
        ...[config.errorHandler ?? []].flat(),
      ]
    },
  },
})

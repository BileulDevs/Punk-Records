// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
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

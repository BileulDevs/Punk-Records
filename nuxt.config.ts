// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

/** How long an API response is served from the cache before being refreshed (seconds). */
const API_CACHE_SECONDS = 3600

export default defineNuxtConfig({
  // @nuxt/fonts self-hosts the families named in the CSS (no request to Google at runtime).
  modules: ['@nuxt/eslint', '@nuxt/fonts'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'fr' },
      // Pages set their own title and description (app/composables/usePageSeo.ts).
      meta: [
        { property: 'og:site_name', content: 'Punk-Records' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'fr_FR' },
      ],
    },
  },
  runtimeConfig: {
    // Token of the admin API (NUXT_ADMIN_TOKEN), server-only; empty keeps /api/admin closed.
    adminToken: '',
    // Folder of the card images (npm run images), relative to the working directory.
    // Override with NUXT_IMAGES_DIR; on a server, a persistent volume.
    imagesDir: 'data/images/cards',
    // DON!! images written by scripts/convert-don.ts (not in git); NUXT_DON_IMAGES_DIR.
    donImagesDir: 'data/images/don',
    // Product image of each set, from npm run set-images; NUXT_SET_IMAGES_DIR.
    setImagesDir: 'data/images/sets',
    // Images of the products, from npm run products; NUXT_PRODUCT_IMAGES_DIR.
    productImagesDir: 'data/images/products',
    // Sleeve art, put by hand (scripts/sleeves.ts); NUXT_SLEEVE_IMAGES_DIR.
    sleeveImagesDir: 'data/images/sleeves',
    public: {
      // Public address for canonical URLs, link previews and the sitemap, e.g.
      // https://punk-records.example (NUXT_PUBLIC_SITE_URL); empty uses the request's.
      siteUrl: '',
    },
    // Requests per client IP and window on /api (server/middleware/rate-limit.ts).
    // Override with NUXT_RATE_LIMIT_MAX, NUXT_RATE_LIMIT_ADMIN_MAX, NUXT_RATE_LIMIT_WINDOW_SECONDS;
    // NUXT_RATE_LIMIT_TRUST_PROXY=true reads the IP from X-Forwarded-For (behind a CDN or proxy only).
    rateLimit: {
      max: 120,
      adminMax: 20,
      windowSeconds: 60,
      trustProxy: false,
    },
  },
  routeRules: {
    // Card data only changes on import: cache API responses (ETag, Cache-Control,
    // stale-while-revalidate; errors are never cached) and open them to any origin.
    // A fresh import is visible after at most API_CACHE_SECONDS.
    // Browsers revalidate every time (server/plugins/api-cache-control.ts).
    '/api/**': { swr: API_CACHE_SECONDS, cors: true },
    // Built from the request host for its curl examples; the route cache hides that header.
    '/api/openapi.json': { cache: false },
    // Must reflect the current state for monitoring.
    '/api/health': { cache: false },
    // Admin answers depend on the token and must reflect writes at once.
    '/api/admin/**': { cache: false },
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

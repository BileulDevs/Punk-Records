<script setup lang="ts">
// Over the home video the header is clear; it turns solid once the page scrolls.
const links = [
  { to: '/cards', label: 'Cartes' },
  { to: '/sets', label: 'Sets' },
  { to: '/banlist', label: 'Banlist' },
  { to: '/sleeves', label: 'Sleeves' },
  { to: '/api-docs', label: 'API' },
]

const route = useRoute()
const isHome = computed(() => route.path === '/')

// The bar is clear only at the top of the home page, over the video.
const scrolled = ref(false)
const solid = computed(() => !isHome.value || scrolled.value)
function onScroll() {
  scrolled.value = window.scrollY > 24
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <a
      href="#main"
      class="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
    >
      Aller au contenu
    </a>

    <header
      class="fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300"
      :class="
        solid
          ? 'border-line bg-page/95'
          : 'border-transparent bg-gradient-to-b from-page/70 to-transparent bg-origin-border'
      "
    >
      <nav
        class="shell flex h-16 items-center justify-between gap-6"
        aria-label="Navigation principale"
      >
        <NuxtLink
          to="/"
          class="group flex items-center gap-2.5"
          aria-label="Punk-Records, accueil"
        >
          <AppLogo
            class="h-6 w-auto transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-12"
          />
          <!-- The egg alone on phones: the four links need the width. -->
          <span
            class="display hidden text-[0.95rem] tracking-[-0.02em] whitespace-nowrap sm:inline"
            >Punk-Records</span
          >
        </NuxtLink>

        <ul class="flex items-center gap-1 text-sm sm:gap-2">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="rounded-full px-2.5 py-1.5 text-shell/75 transition-colors hover:text-shell sm:px-3"
              active-class="!text-shell"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </header>

    <main id="main" class="flex-1" :class="{ 'pt-16': !isHome }">
      <slot />
    </main>

    <footer class="mt-24 border-t border-line">
      <div class="shell grid gap-12 py-14 md:grid-cols-12">
        <div class="space-y-5 md:col-span-6">
          <p class="flex items-center gap-3">
            <AppLogo class="h-9 w-auto" />
            <span class="display text-2xl">Punk-Records</span>
          </p>
          <p class="max-w-md text-sm leading-relaxed text-muted">
            L'archive des cartes du ONE PIECE Card Game : chaque carte, chaque
            effet, chaque set, ici ou par une API publique.
          </p>
        </div>

        <nav
          aria-label="Pied de page"
          class="grid grid-cols-2 gap-8 text-sm md:col-span-6 md:justify-items-end"
        >
          <div class="space-y-3">
            <p class="eyebrow">Explorer</p>
            <ul class="space-y-2">
              <li v-for="link in links" :key="link.to">
                <NuxtLink :to="link.to" class="link">{{ link.label }}</NuxtLink>
              </li>
            </ul>
          </div>
          <div class="space-y-3">
            <p class="eyebrow">Projet</p>
            <ul class="space-y-2">
              <li>
                <NuxtLink to="/about" class="link"
                  >À propos et conditions d'utilisation</NuxtLink
                >
              </li>
              <li>
                <a
                  href="https://github.com/BileulDevs/Punk-Records"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="link"
                  >Code source ↗</a
                >
              </li>
            </ul>
          </div>
        </nav>

        <p
          class="border-t border-line pt-6 text-xs leading-relaxed text-muted md:col-span-12"
        >
          Projet de fans, non affilié à Bandai, Shueisha ni Eiichiro Oda. ONE
          PIECE Card Game est une marque de Bandai ; les données et les images
          viennent de la liste officielle des cartes.
        </p>
      </div>
    </footer>
  </div>
</template>

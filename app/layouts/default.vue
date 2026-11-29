<template>
  <div class="flex min-h-dvh flex-col">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-cyan-300 focus:px-3 focus:py-2 focus:text-ink"
    >
      Aller au contenu
    </a>
    <header class="border-b border-slate-800">
      <nav
        class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4"
        aria-label="Navigation principale"
      >
        <NuxtLink to="/" class="font-mono text-lg font-bold tracking-tight">
          <span class="text-cyan-300">Punk</span>-Records
        </NuxtLink>
        <ul class="flex gap-5 text-sm">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="text-slate-300 hover:text-cyan-300"
              active-class="text-cyan-300"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </header>

    <main id="main" class="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      <slot />
    </main>

    <footer class="border-t border-slate-800 text-xs text-slate-400">
      <div
        class="mx-auto flex max-w-5xl flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-4 py-6"
      >
        <p>
          Projet de fans, non affilié à Bandai, Shueisha ni Eiichiro Oda. ONE
          PIECE Card Game est une marque de Bandai ; les données et les images
          viennent de la liste officielle des cartes.
        </p>
        <NuxtLink to="/about" class="text-cyan-300 hover:underline">
          À propos et conditions d'utilisation
        </NuxtLink>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const links = [
  { to: '/cards', label: 'Cartes' },
  { to: '/sets', label: 'Sets' },
  { to: '/api-docs', label: 'API' },
]
</script>

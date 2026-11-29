<template>
  <nav
    v-if="pages > 1"
    aria-label="Pagination"
    class="flex items-center justify-center gap-4 text-sm"
  >
    <NuxtLink
      v-if="page > 1"
      :to="{ query: { ...route.query, page: page - 1 } }"
      class="rounded-md border border-slate-700 px-3 py-2 hover:border-cyan-300"
      rel="prev"
    >
      ← Précédente
    </NuxtLink>
    <span class="font-mono text-slate-400" aria-current="page">
      Page {{ page }} / {{ pages }}
    </span>
    <NuxtLink
      v-if="page < pages"
      :to="{ query: { ...route.query, page: page + 1 } }"
      class="rounded-md border border-slate-700 px-3 py-2 hover:border-cyan-300"
      rel="next"
    >
      Suivante →
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{ page: number; limit: number; total: number }>()
const route = useRoute()
const pages = computed(() => Math.ceil(props.total / props.limit))
</script>

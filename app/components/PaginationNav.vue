<template>
  <nav
    v-if="pages > 1"
    aria-label="Pagination"
    class="flex items-center justify-between gap-4 border-t border-line pt-6"
  >
    <NuxtLink
      v-if="page > 1"
      :to="{ query: { ...route.query, page: page - 1 } }"
      class="btn btn-ghost"
      rel="prev"
    >
      <span aria-hidden="true">←</span> Précédente
    </NuxtLink>
    <span v-else />

    <span class="font-mono text-xs text-muted tabular-nums" aria-current="page">
      Page {{ page }} / {{ pages }}
    </span>

    <NuxtLink
      v-if="page < pages"
      :to="{ query: { ...route.query, page: page + 1 } }"
      class="btn btn-ghost"
      rel="next"
    >
      Suivante <span aria-hidden="true">→</span>
    </NuxtLink>
    <span v-else />
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{ page: number; limit: number; total: number }>()
const route = useRoute()
const pages = computed(() => Math.ceil(props.total / props.limit))
</script>

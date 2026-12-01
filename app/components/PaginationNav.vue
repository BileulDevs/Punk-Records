<script setup lang="ts">
// param: the query key of the page, for a second list on the same page (?sleevePage=2).
const props = withDefaults(
  defineProps<{ page: number; limit: number; total: number; param?: string }>(),
  { param: 'page' },
)
const route = useRoute()
const pages = computed(() => Math.ceil(props.total / props.limit))
</script>

<template>
  <nav
    v-if="pages > 1"
    :aria-label="$t('pagination.label')"
    class="flex items-center justify-between gap-4 border-t border-line pt-6"
  >
    <NuxtLink
      v-if="page > 1"
      :to="{ query: { ...route.query, [param]: page - 1 } }"
      class="btn btn-ghost"
      rel="prev"
    >
      <span aria-hidden="true">←</span> {{ $t('pagination.previous') }}
    </NuxtLink>
    <span v-else />

    <span class="font-mono text-xs text-muted tabular-nums" aria-current="page">
      {{ $t('pagination.page', { page, pages }) }}
    </span>

    <NuxtLink
      v-if="page < pages"
      :to="{ query: { ...route.query, [param]: page + 1 } }"
      class="btn btn-ghost"
      rel="next"
    >
      {{ $t('pagination.next') }} <span aria-hidden="true">→</span>
    </NuxtLink>
    <span v-else />
  </nav>
</template>

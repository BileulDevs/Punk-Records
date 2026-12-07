<script setup lang="ts">
import type { ActiveFilter } from '~/utils/active-filters'

defineProps<{ filters: ActiveFilter[] }>()
</script>

<template>
  <ul v-if="filters.length" class="flex flex-wrap items-center gap-2">
    <li v-for="filter in filters" :key="filter.key">
      <NuxtLink
        :to="{ path: '/cards', query: filter.query }"
        aria-current="false"
        class="group inline-flex items-center gap-2 rounded-full border border-line-strong py-1 pr-2 pl-3 text-xs text-shell transition-colors hover:border-yolk"
      >
        {{ filter.label }}
        <span
          class="flex size-4 items-center justify-center rounded-full bg-raised-2 text-muted transition-colors group-hover:bg-yolk group-hover:text-on-yolk"
          aria-hidden="true"
          >×</span
        >
        <span class="sr-only">{{ $t('filters.active.remove') }}</span>
      </NuxtLink>
    </li>
    <li>
      <NuxtLink
        to="/cards"
        class="link ml-1 text-xs text-muted"
        aria-current="false"
        >{{ $t('filters.active.clearAll') }}</NuxtLink
      >
    </li>
  </ul>
</template>

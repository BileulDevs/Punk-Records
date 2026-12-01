<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

/** The trail to the current page; the last item is the page itself and has no link. */
defineProps<{ items: { label: string; to?: RouteLocationRaw }[] }>()
</script>

<template>
  <nav :aria-label="$t('breadcrumb')" class="relative z-10">
    <ol class="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
      <template v-for="(item, index) in items" :key="item.label">
        <li v-if="index > 0" aria-hidden="true">/</li>
        <li v-if="item.to && index < items.length - 1">
          <NuxtLink :to="item.to" class="link">{{ item.label }}</NuxtLink>
        </li>
        <li v-else class="text-shell" aria-current="page">{{ item.label }}</li>
      </template>
    </ol>
  </nav>
</template>

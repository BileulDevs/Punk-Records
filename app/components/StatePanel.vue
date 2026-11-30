<script setup lang="ts">
// Empty and error states: say what happened, then what to do (default and action slots).
withDefaults(defineProps<{ title: string; tone?: 'empty' | 'error' }>(), {
  tone: 'empty',
})
</script>

<template>
  <div
    :role="tone === 'error' ? 'alert' : undefined"
    class="flex flex-col items-center gap-4 rounded-xl border border-dashed px-6 py-16 text-center"
    :class="tone === 'error' ? 'border-danger/40' : 'border-line-strong'"
  >
    <EggMark
      class="h-10 w-8"
      :class="tone === 'error' ? 'text-danger' : 'text-line-strong'"
    />
    <p class="display text-lg">{{ title }}</p>
    <div v-if="$slots.default" class="max-w-md text-sm text-muted">
      <slot />
    </div>
    <div v-if="$slots.action" class="pt-2"><slot name="action" /></div>
  </div>
</template>

<template>
  <div
    class="relative aspect-[600/838] w-full overflow-hidden rounded-md bg-slate-900"
  >
    <img
      v-if="!failed"
      ref="image"
      :src="`/images/cards/${id}.png`"
      :alt="alt"
      width="600"
      height="838"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      class="h-full w-full object-cover"
      @error="failed = true"
    />
    <div
      v-else
      class="flex h-full items-center justify-center p-3 text-center text-xs text-slate-500"
    >
      Image indisponible
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ id: string; alt: string; eager?: boolean }>()

const failed = ref(false)
const image = useTemplateRef('image')

// An image that failed before hydration fired its error event too early for Vue to see it.
onMounted(() => {
  const img = image.value
  if (img?.complete && img.naturalWidth === 0) failed.value = true
})
</script>

<script setup lang="ts">
// The server renders the final value (read without JavaScript and by search engines); in
// the browser it counts up once, unless motion is reduced.
const props = withDefaults(
  defineProps<{ value: number; duration?: number }>(),
  {
    duration: 1400,
  },
)

const current = ref(props.value)
const { number } = useFormat()
const shown = computed(() => number(Math.round(current.value)))

let frame = 0
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const start = performance.now()
  const step = (now: number) => {
    const t = Math.min((now - start) / props.duration, 1)
    current.value = props.value * (1 - (1 - t) ** 4)
    if (t < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <span class="tabular-nums">{{ shown }}</span>
</template>

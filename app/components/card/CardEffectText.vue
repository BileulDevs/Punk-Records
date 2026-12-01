<script setup lang="ts">
const props = defineProps<{ text: string }>()

const segments = computed(() => effectSegments(props.text))
</script>

<template>
  <span class="whitespace-pre-line"
    ><template v-for="(segment, i) in segments" :key="i"
      ><EffectTag
        v-if="'tag' in segment"
        :label="segment.tag"
        :keyword="segment.keyword"
        class="mx-0.5 align-[0.12em]"
      /><template v-else>{{ segment.text }}</template></template
    ></span
  >
</template>

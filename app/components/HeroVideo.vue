<template>
  <div class="absolute inset-0 overflow-hidden bg-page" aria-hidden="true">
    <!-- Fallback, always underneath: a night sea with a yolk glow on the horizon, shown when
         the video cannot play (error, data saver, reduced motion before it is resumed). -->
    <div
      class="absolute inset-0"
      style="
        background:
          radial-gradient(
            60% 40% at 70% 62%,
            rgb(255 197 61 / 0.16),
            transparent 70%
          ),
          radial-gradient(
            90% 70% at 30% 100%,
            rgb(30 58 95 / 0.55),
            transparent 70%
          ),
          linear-gradient(180deg, #0b0c10 0%, #0e1522 60%, #0b0c10 100%);
      "
    />
    <video
      v-if="!failed"
      ref="video"
      class="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms]"
      :class="ready ? 'opacity-100' : 'opacity-0'"
      autoplay
      muted
      loop
      playsinline
      preload="auto"
      disablepictureinpicture
      @canplay="ready = true"
      @error="failed = true"
      @play="emit('update:playing', true)"
      @pause="emit('update:playing', false)"
    >
      <source
        v-for="source in sources"
        :key="source.src"
        :src="source.src"
        :type="source.type"
        :media="source.media"
        @error="onSourceError"
      />
    </video>
    <!-- Legibility: a scrim from the bottom and the left, where the text sits, and a fine
         dot grid that gives the image the texture of a lab screen. -->
    <div
      class="absolute inset-0"
      style="
        background:
          linear-gradient(
            0deg,
            #0b0c10 0%,
            rgb(11 12 16 / 0.6) 35%,
            transparent 70%
          ),
          linear-gradient(90deg, rgb(11 12 16 / 0.75) 0%, transparent 65%);
      "
    />
    <div
      class="absolute inset-0 opacity-[0.18]"
      style="
        background-image: radial-gradient(
          rgb(255 255 255 / 0.5) 0.6px,
          transparent 0.8px
        );
        background-size: 4px 4px;
      "
    />
  </div>
</template>

<script setup lang="ts">
/**
 * Hero background video. Placeholder: "Aerial view of a misty coast" from Mixkit (free
 * license). shortcut: hotlinked from Mixkit; for the final video, put it in public/videos/
 * (WebM + MP4) and list it in `sources` below.
 */
const sources = [
  {
    src: 'https://assets.mixkit.co/videos/1089/1089-1080.mp4',
    type: 'video/mp4',
    media: '(min-width: 768px)',
  },
  {
    src: 'https://assets.mixkit.co/videos/1089/1089-720.mp4',
    type: 'video/mp4',
  },
]

const props = defineProps<{ playing: boolean }>()
const emit = defineEmits<{ 'update:playing': [playing: boolean] }>()

const video = useTemplateRef('video')
const ready = ref(false)
const failed = ref(false)

// A <video> reports a missing source on its last <source>, not on itself.
function onSourceError(event: Event) {
  if (event.target === video.value?.lastElementChild) failed.value = true
}

watch(
  () => props.playing,
  (playing) => {
    const v = video.value
    if (!v) return
    if (playing) v.play().catch(() => emit('update:playing', false))
    else v.pause()
  },
)

onMounted(() => {
  const v = video.value
  if (!v) return
  // Moving images are motion: honor the setting, the visitor can still press play.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    v.pause()
    emit('update:playing', false)
  } else {
    // Autoplay can be refused (battery saver): the button must then offer "play".
    v.play().catch(() => emit('update:playing', false))
  }
  if (v.readyState >= 3) ready.value = true
})
</script>

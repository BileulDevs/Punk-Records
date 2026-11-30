<script setup lang="ts">
/**
 * Background video of the home hero, kept in sync with the pause button through
 * `v-model:playing`. Placeholder: "Aerial view of a misty coast" from Mixkit (free
 * license). shortcut: hotlinked from Mixkit; for the final video, put it in public/videos/
 * (WebM + MP4) and list it in `sources`.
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

const playing = defineModel<boolean>('playing', { required: true })

const video = useTemplateRef('video')
const ready = ref(false)
const failed = ref(false)

// A <video> reports a missing source on its last <source>, not on itself; the fallback
// background then shows alone.
function onSourceError(event: Event) {
  if (event.target === video.value?.lastElementChild) failed.value = true
}

// play() can be refused (autoplay blocked, battery saver): the button must then offer "play".
function play(element: HTMLVideoElement) {
  element.play().catch(() => (playing.value = false))
}

watch(playing, (shouldPlay) => {
  const element = video.value
  if (!element || shouldPlay === !element.paused) return
  if (shouldPlay) play(element)
  else element.pause()
})

onMounted(() => {
  const element = video.value
  if (!element) return
  // Moving images are motion: honor the setting, the visitor can still press play.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    element.pause()
    playing.value = false
  } else {
    play(element)
  }
  if (element.readyState >= 3) ready.value = true
})
</script>

<template>
  <div class="absolute inset-0 overflow-hidden bg-page" aria-hidden="true">
    <div class="fallback absolute inset-0" />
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
      @play="playing = true"
      @pause="playing = false"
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
    <div class="scrim absolute inset-0" />
    <div class="dot-grid absolute inset-0 opacity-[0.18]" />
  </div>
</template>

<style scoped>
/* Always underneath: a night sea with a yolk glow on the horizon, seen when the video
   cannot play (error, data saver, reduced motion). */
.fallback {
  background:
    radial-gradient(
      60% 40% at 70% 62%,
      rgb(255 197 61 / 0.16),
      transparent 70%
    ),
    radial-gradient(90% 70% at 30% 100%, rgb(30 58 95 / 0.55), transparent 70%),
    linear-gradient(180deg, #0b0c10 0%, #0e1522 60%, #0b0c10 100%);
}

/* Legibility: darker at the bottom and on the left, where the text sits. */
.scrim {
  background:
    linear-gradient(0deg, #0b0c10 0%, rgb(11 12 16 / 0.6) 35%, transparent 70%),
    linear-gradient(90deg, rgb(11 12 16 / 0.75) 0%, transparent 65%);
}

/* The texture of a lab screen. */
.dot-grid {
  background-image: radial-gradient(
    rgb(255 255 255 / 0.5) 0.6px,
    transparent 0.8px
  );
  background-size: 4px 4px;
}
</style>

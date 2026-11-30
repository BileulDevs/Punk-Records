<template>
  <!-- A card you can turn in 3D: it makes one turn to the left on arrival, can be grabbed and
       flung in any direction (with inertia), then springs back face up. It shows its type's
       back, has a paper-thin edge (stacked slices) and casts a shadow on the floor.
       CSS 3D only, no WebGL. Transforms are written straight to the DOM each frame. -->
  <div class="relative select-none">
    <div
      ref="stage"
      class="relative cursor-grab touch-pan-y [perspective:1600px] focus-visible:outline-offset-8 active:cursor-grabbing"
      tabindex="0"
      role="img"
      :aria-label="`${alt}. Faites glisser ou utilisez les flèches pour tourner la carte.`"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @pointerleave="onPointerLeave"
      @keydown="onKey"
      @dragstart.prevent
    >
      <div ref="card" class="relative [transform-style:preserve-3d]">
        <!-- The edge: slices of card stock between the two faces. -->
        <div
          v-for="slice in slices"
          :key="slice.z"
          class="card-corners absolute inset-0"
          :style="{
            transform: `translateZ(${slice.z}px)`,
            backgroundColor: slice.color,
          }"
          aria-hidden="true"
        />
        <div
          class="[backface-visibility:hidden]"
          :style="{ transform: `translateZ(${THICKNESS / 2}px)` }"
        >
          <CardImage :src="src" alt="" eager />
        </div>
        <div
          class="absolute inset-0 [backface-visibility:hidden]"
          :style="{
            transform: `rotateY(180deg) translateZ(${THICKNESS / 2}px)`,
          }"
        >
          <img
            :src="back"
            alt=""
            width="600"
            height="838"
            decoding="async"
            draggable="false"
            class="card-corners h-full w-full object-cover"
          />
        </div>
        <!-- Light sliding across the face as it turns. Plain blending: a mix-blend-mode here
             would flatten the 3D scene and hide the edge. -->
        <div
          ref="glare"
          class="card-corners pointer-events-none absolute inset-0 [backface-visibility:hidden]"
          :style="{ transform: `translateZ(${THICKNESS / 2 + 0.5}px)` }"
          aria-hidden="true"
        />
      </div>
    </div>
    <!-- A faintly lit floor, so the shadow reads on a dark page; the shadow is thin when the
         card is edge-on, wide when it faces us. -->
    <div
      class="pointer-events-none relative mx-auto mt-3 flex h-16 w-full items-center justify-center"
      style="
        background: radial-gradient(
          55% 50% at 50% 50%,
          rgb(242 238 230 / 0.16),
          transparent 75%
        );
      "
      aria-hidden="true"
    >
      <div
        ref="shadow"
        class="h-5 w-2/3 rounded-[50%] blur-md"
        style="
          background: radial-gradient(
            closest-side,
            rgb(0 0 0 / 0.95),
            rgb(0 0 0 / 0.5) 60%,
            transparent
          );
        "
      />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ src: string; back: string; alt: string }>()

/** Thickness of the card in pixels, and how many slices draw its edge. */
const THICKNESS = 5
const SLICE_COUNT = 10
/** Degrees of rotation per pixel dragged. */
const DRAG_RATIO = 0.45
/** Share of the fling speed kept every 16 ms. */
const FRICTION = 0.94
/** After a touch, the card glides freely this long, then springs back face up. */
const FREE_TIME = 900
/** Return spring: stiffness (1/ms²), critically damped, settles in about a second. */
const SPRING = 0.000036
/** Under the mouse the card leans toward the pointer, quicker, by at most this angle. */
const HOVER_SPRING = 0.00018
const HOVER_TILT = 9
const HOVER_SCALE = 1.02
/** Arrow keys turn the card by this many degrees. */
const KEY_STEP = 20

// Paper core, a touch darker toward the middle like the edge of a real card.
const slices = Array.from({ length: SLICE_COUNT - 1 }, (_, i) => {
  const t = (i + 1) / SLICE_COUNT
  const shade = Math.round(205 - 40 * Math.sin(t * Math.PI))
  return {
    z: -THICKNESS / 2 + t * THICKNESS,
    color: `rgb(${shade} ${shade - 4} ${shade - 12})`,
  }
})

const stage = useTemplateRef('stage')
const card = useTemplateRef('card')
const glare = useTemplateRef('glare')
const shadow = useTemplateRef('shadow')

// Rotation (deg) and fling speed (deg/ms); x tilts forward and back, y turns sideways.
let rx = 0
let ry = 0
let vx = 0
let vy = 0
let dragging = false
let lastX = 0
let lastY = 0
let lastT = 0
let lastTouch = -Infinity
let reduced = false
let frame = 0
let previous = 0
// Hover (mouse over, no button): where the pointer is (0..1), and the lean it asks for.
let hovering = false
let px = 0.5
let py = 0.5
let scale = 1

function render() {
  if (!card.value || !glare.value || !shadow.value) return
  // Rounded: no "1e-15deg" residue in the style, which keeps a blurry 3D layer.
  card.value.style.transform = `rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) scale(${scale.toFixed(4)})`
  // Under the mouse, a point of light at the pointer; otherwise it follows the angle, as if
  // a lamp hung above the card.
  const gx = hovering ? px * 100 : 50 + Math.sin((ry * Math.PI) / 180) * 60
  const gy = hovering ? py * 100 : 50 - Math.sin((rx * Math.PI) / 180) * 60
  const light = hovering ? 0.32 : 0.18
  glare.value.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgb(255 255 255 / ${light}), transparent 55%)`
  const facing = Math.abs(Math.cos((ry * Math.PI) / 180))
  const lift = Math.abs(Math.cos((rx * Math.PI) / 180))
  shadow.value.style.transform = `scaleX(${0.25 + 0.75 * facing}) scaleY(${0.6 + 0.4 * lift})`
  shadow.value.style.opacity = String(0.35 + 0.5 * facing * lift)
}

function tick(now: number) {
  const dt = Math.min(now - previous, 48)
  previous = now
  if (!dragging) {
    if (now - lastTouch < FREE_TIME) {
      // Free glide after a fling.
      rx += vx * dt
      ry += vy * dt
      vx *= FRICTION ** (dt / 16)
      vy *= FRICTION ** (dt / 16)
    } else {
      // Back face up, by the nearest way: a card shown from behind keeps turning forward.
      // Under the mouse it leans toward the pointer, as if pressed where the pointer is.
      const lean = hovering && !reduced
      const tx =
        Math.round(rx / 360) * 360 + (lean ? (0.5 - py) * 2 * HOVER_TILT : 0)
      const ty =
        Math.round(ry / 360) * 360 + (lean ? (px - 0.5) * 2 * HOVER_TILT : 0)
      if (reduced) {
        rx = tx
        ry = ty
        vx = vy = 0
      } else {
        const k = lean ? HOVER_SPRING : SPRING
        const c = 2 * Math.sqrt(k)
        vx += (-k * (rx - tx) - c * vx) * dt
        vy += (-k * (ry - ty) - c * vy) * dt
        rx += vx * dt
        ry += vy * dt
        // Close enough: rest exactly face up, not a hair off forever.
        const settled =
          !lean &&
          Math.abs(rx - tx) < 0.05 &&
          Math.abs(ry - ty) < 0.05 &&
          Math.abs(vx) + Math.abs(vy) < 0.001
        if (settled) {
          rx = 0
          ry = 0
          vx = vy = 0
        }
      }
    }
  }
  const lifted = hovering && !dragging && !reduced ? HOVER_SCALE : 1
  scale += (lifted - scale) * Math.min(dt / 120, 1)
  render()
  frame = requestAnimationFrame(tick)
}

/** An angle brought back between -180 and 180, so a drag starts from a small number. */
function normalize(angle: number): number {
  return ((((angle + 180) % 360) + 360) % 360) - 180
}

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0) return
  dragging = true
  vx = vy = 0
  rx = normalize(rx)
  ry = normalize(ry)
  lastX = event.clientX
  lastY = event.clientY
  lastT = event.timeStamp
  lastTouch = performance.now()
  try {
    stage.value?.setPointerCapture(event.pointerId)
  } catch {
    /* an untracked pointer id: the drag still works over the card */
  }
}

function onPointerMove(event: PointerEvent) {
  if (!dragging) {
    if (event.pointerType !== 'mouse' || !stage.value) return
    const box = stage.value.getBoundingClientRect()
    px = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1)
    py = Math.min(Math.max((event.clientY - box.top) / box.height, 0), 1)
    hovering = true
    return
  }
  const dx = event.clientX - lastX
  const dy = event.clientY - lastY
  const dt = Math.max(event.timeStamp - lastT, 1)
  ry += dx * DRAG_RATIO
  rx -= dy * DRAG_RATIO
  // Speed of the last move, smoothed so one jittery event cannot fling the card.
  vy = vy * 0.6 + ((dx * DRAG_RATIO) / dt) * 0.4
  vx = vx * 0.6 - ((dy * DRAG_RATIO) / dt) * 0.4
  lastX = event.clientX
  lastY = event.clientY
  lastT = event.timeStamp
  lastTouch = performance.now()
}

function onPointerUp(event: PointerEvent) {
  if (!dragging) return
  dragging = false
  lastTouch = performance.now()
  // A pause before letting go means no fling.
  if (event.timeStamp - lastT > 80 || reduced) vx = vy = 0
}

function onPointerLeave() {
  hovering = false
}

function onKey(event: KeyboardEvent) {
  const turns: Record<string, [number, number]> = {
    ArrowLeft: [0, -KEY_STEP],
    ArrowRight: [0, KEY_STEP],
    ArrowUp: [KEY_STEP, 0],
    ArrowDown: [-KEY_STEP, 0],
  }
  const turn = turns[event.key]
  if (!turn) return
  event.preventDefault()
  rx += turn[0]
  ry += turn[1]
  lastTouch = performance.now()
}

onMounted(() => {
  reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  // Arrival: one full turn to the left, ending face up.
  if (!reduced) ry = 360
  previous = performance.now()
  frame = requestAnimationFrame(tick)
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

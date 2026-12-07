<script setup lang="ts">
/**
 * A card to turn in 3D, in CSS only (no WebGL). It makes one turn to the left on arrival,
 * leans toward the mouse on hover with a point of light, can be grabbed and flung in any
 * direction (with inertia), then springs back exactly face up. It shows the back of its
 * type, has a paper edge made of stacked slices, and casts a shadow on a lit floor.
 * Each frame writes the transforms straight to the DOM instead of going through Vue.
 * With a sleeve, the card sits under glossy plastic and the back shows the sleeve's art;
 * showBack makes it rest back up instead of face up.
 */
const props = defineProps<{
  src: string
  back: string
  alt: string
  sleeve?: string
  showBack?: boolean
}>()

/** Thickness of the card in pixels, and how many slices draw its edge. */
const THICKNESS = 5
const SLICE_COUNT = 10
/**
 * A sleeve as a stack, back to front, in px from the middle: the printed back sheet, thin,
 * lined with silver inside; the card, as thick as a bare one; the clear front sheet.
 */
const SLEEVE_Z = {
  back: -4,
  lining: -3.4,
  cardBack: -3,
  cardFront: 2,
  front: 3.6,
  glare: 4.1,
}
/** The card sits 2.5% inside the sleeve on every side (same ratio, so the same shape). */
const CARD_INSET = '2.5%'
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

/** Depth of each face from the middle of the card, read by the scoped styles. */
const halfThickness = `${THICKNESS / 2}px`
const glareDepth = computed(() =>
  props.sleeve ? `${SLEEVE_Z.glare}px` : `${THICKNESS / 2 + 0.5}px`,
)
const atDepth = (z: number) => ({ transform: `translateZ(${z}px)` })

/** Slices of card stock from z0 to z1, a touch darker toward the middle like a real card. */
function cardStock(z0: number, z1: number, extra: object = {}) {
  return Array.from({ length: SLICE_COUNT - 1 }, (_, i) => {
    const t = (i + 1) / SLICE_COUNT
    const z = z0 + t * (z1 - z0)
    const shade = Math.round(205 - 40 * Math.sin(t * Math.PI))
    return {
      key: `card${z}`,
      class: 'card-corners',
      style: {
        ...atDepth(z),
        backgroundColor: `rgb(${shade} ${shade - 4} ${shade - 12})`,
        ...extra,
      },
    }
  })
}

// The edge of a card, drawn as slices between the faces; in a sleeve, the card inset.
const slices = computed(() =>
  props.sleeve
    ? cardStock(SLEEVE_Z.cardBack, SLEEVE_Z.cardFront, { inset: CARD_INSET })
    : cardStock(-THICKNESS / 2, THICKNESS / 2),
)

/**
 * The clear front sheet is flat over the card, then curls down over this many px to the
 * edge, where it is welded to the back: a rounded pillow, not two parallel plates. Kept
 * under the card's own margin (2.5%, about 7.5px on a phone) so it never cuts the card.
 */
const RIM = 7
/** Flat strips drawing each curl; more is smoother. */
const RIM_STEPS = 6

/**
 * The curl as a quarter ellipse, edge to flat: each strip starts `run` px in from the edge
 * at `rise` px above the back sheet, is `length` px wide and climbs at `angle` degrees.
 * Steep at the weld, flat where it meets the front sheet.
 */
const RIM_STRIPS = (() => {
  const height = SLEEVE_Z.front - SLEEVE_Z.back
  const point = (i: number) => {
    const theta = ((i / RIM_STEPS) * Math.PI) / 2
    return { x: RIM * (1 - Math.cos(theta)), z: height * Math.sin(theta) }
  }
  return Array.from({ length: RIM_STEPS }, (_, i) => {
    const a = point(i)
    const b = point(i + 1)
    const angle = (Math.atan2(b.z - a.z, b.x - a.x) * 180) / Math.PI
    return {
      run: a.x,
      rise: a.z,
      length: Math.hypot(b.x - a.x, b.z - a.z),
      angle,
    }
  })
})()

/**
 * The strips of the four sides. Each side's strips stop where the next side's begin
 * (inset by their run), so the corners are not drawn twice. The plastic catches more light
 * where it is steep, as a real sleeve's edge does.
 */
const SLEEVE_RIM = RIM_STRIPS.flatMap(({ run, rise, length, angle }, i) => {
  const z = SLEEVE_Z.back + rise
  const background = `rgb(255 255 255 / ${(0.1 + 0.3 * Math.sin((angle * Math.PI) / 180)).toFixed(3)})`
  const along = `${run}px`
  const sides = [
    {
      side: 'left',
      box: { left: along, top: along, bottom: along, width: `${length}px` },
      origin: 'left center',
      turn: `rotateY(${-angle}deg)`,
    },
    {
      side: 'right',
      box: { right: along, top: along, bottom: along, width: `${length}px` },
      origin: 'right center',
      turn: `rotateY(${angle}deg)`,
    },
    {
      side: 'top',
      box: { top: along, left: along, right: along, height: `${length}px` },
      origin: 'center top',
      turn: `rotateX(${angle}deg)`,
    },
    {
      side: 'bottom',
      box: { bottom: along, left: along, right: along, height: `${length}px` },
      origin: 'center bottom',
      turn: `rotateX(${-angle}deg)`,
    },
  ]
  return sides.map(({ side, box, origin, turn }) => ({
    key: `${side}${i}`,
    style: {
      ...box,
      transformOrigin: origin,
      transform: `translateZ(${z}px) ${turn}`,
      background,
    },
  }))
})
/** Where the flat part of the front sheet (and its glare) begins. */
const RIM_INSET = `${RIM}px`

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
      const rest = props.showBack ? 180 : 0
      const ty =
        Math.round((ry - rest) / 360) * 360 +
        rest +
        (lean ? (px - 0.5) * 2 * HOVER_TILT : 0)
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
          ry = rest
          vx = vy = 0
        }
      }
    }
  }
  const lifted = hovering && !dragging && !reduced ? HOVER_SCALE : 1
  scale += (lifted - scale) * Math.min(dt / 120, 1)
  if (Math.abs(lifted - scale) < 0.0005) scale = lifted
  render()
  // At rest (settled face up, no pointer, no glide): stop until the next interaction.
  const resting =
    !dragging &&
    !hovering &&
    now - lastTouch >= FREE_TIME &&
    vx === 0 &&
    vy === 0 &&
    scale === 1
  frame = resting ? 0 : requestAnimationFrame(tick)
}

/** Restarts the animation loop after a rest. */
function wake() {
  if (frame) return
  previous = performance.now()
  frame = requestAnimationFrame(tick)
}

/** An angle brought back between -180 and 180, so a drag starts from a small number. */
function normalize(angle: number): number {
  return ((((angle + 180) % 360) + 360) % 360) - 180
}

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0) return
  wake()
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
    wake()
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
  wake()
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
  wake()
}

// Flipping to the back (or front) is a move too.
watch(() => props.showBack, wake)

onMounted(() => {
  reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  // Arrival: one full turn to the left, ending face up.
  if (!reduced) ry = 360
  wake()
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <div class="relative select-none">
    <div
      ref="stage"
      class="relative cursor-grab touch-pan-y [perspective:1600px] focus-visible:outline-offset-8 active:cursor-grabbing"
      tabindex="0"
      role="img"
      :aria-label="$t('card.viewerLabel', { alt })"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @pointerleave="onPointerLeave"
      @keydown="onKey"
      @dragstart.prevent
    >
      <div ref="card" class="relative [transform-style:preserve-3d]">
        <div
          v-for="slice in slices"
          :key="slice.key"
          class="absolute inset-0"
          :class="slice.class"
          :style="slice.style"
          aria-hidden="true"
        />
        <!-- A sleeve has square corners; the card inside keeps its rounded ones. -->
        <template v-if="sleeve">
          <div
            v-for="strip in SLEEVE_RIM"
            :key="strip.key"
            class="absolute"
            :style="strip.style"
            aria-hidden="true"
          />
          <div
            class="sleeve-lining absolute inset-0"
            :style="atDepth(SLEEVE_Z.lining)"
            aria-hidden="true"
          />
          <div
            class="absolute [backface-visibility:hidden]"
            :style="{ inset: CARD_INSET, ...atDepth(SLEEVE_Z.cardFront) }"
          >
            <CardImage :src="src" alt="" eager />
          </div>
          <!-- Gives the stage its size: the parts of the sleeve are all positioned. -->
          <div class="aspect-[600/838]" aria-hidden="true" />
          <div
            class="sleeve-front absolute [backface-visibility:hidden]"
            :style="{ inset: RIM_INSET, ...atDepth(SLEEVE_Z.front) }"
            aria-hidden="true"
          />
          <div
            class="absolute inset-0 [backface-visibility:hidden]"
            :style="{
              transform: `rotateY(180deg) translateZ(${-SLEEVE_Z.back}px)`,
            }"
          >
            <img
              :src="sleeve"
              alt=""
              width="600"
              height="838"
              decoding="async"
              draggable="false"
              class="h-full w-full object-cover"
            />
          </div>
        </template>
        <template v-else>
          <div class="face-front [backface-visibility:hidden]">
            <CardImage :src="src" alt="" eager />
          </div>
          <div class="face-back absolute inset-0 [backface-visibility:hidden]">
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
        </template>
        <div
          ref="glare"
          class="glare pointer-events-none absolute inset-0 [backface-visibility:hidden]"
          :class="!sleeve && 'card-corners'"
          :style="sleeve ? { inset: RIM_INSET } : undefined"
          aria-hidden="true"
        />
      </div>
    </div>
    <div
      class="floor pointer-events-none relative mx-auto mt-3 flex h-16 w-full items-center justify-center"
      aria-hidden="true"
    >
      <div ref="shadow" class="floor-shadow h-5 w-2/3 rounded-[50%] blur-md" />
    </div>
  </div>
</template>

<style scoped>
.face-front {
  transform: translateZ(v-bind(halfThickness));
}

.face-back {
  transform: rotateY(180deg) translateZ(v-bind(halfThickness));
}

/* The silver lining of the sleeve's back, seen through the clear front around the card. */
.sleeve-lining {
  background: linear-gradient(
    135deg,
    #b4bac3 0%,
    #6f7681 30%,
    #c9ced6 50%,
    #636a75 72%,
    #a3a9b3 100%
  );
}

/* The flat part of the clear front sheet: a gloss over the card (the curl draws the edge). */
.sleeve-front {
  background: linear-gradient(
    125deg,
    rgb(255 255 255 / 0.16) 0%,
    transparent 35%,
    transparent 65%,
    rgb(255 255 255 / 0.08) 100%
  );
  pointer-events: none;
}

/* Plain blending: a mix-blend-mode here would flatten the 3D scene and hide the edge. */
.glare {
  transform: translateZ(v-bind(glareDepth));
}

/* A faintly lit floor, so the shadow reads on a dark page. */
.floor {
  background: radial-gradient(
    55% 50% at 50% 50%,
    rgb(242 238 230 / 0.16),
    transparent 75%
  );
}

.floor-shadow {
  background: radial-gradient(
    closest-side,
    rgb(0 0 0 / 0.95),
    rgb(0 0 0 / 0.5) 60%,
    transparent
  );
}
</style>

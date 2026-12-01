/**
 * The anchor being read, for highlighting it in a page's own navigation. While scrolling:
 * the last anchor whose top has passed the reading line (just under the sticky bars), or
 * the last one at the bottom of the page (short last sections never reach the line).
 * select() marks a clicked anchor right away and keeps it until the visitor scrolls by
 * hand: the jump itself may stop short of the line.
 */
export function useScrollSpy(anchors: () => string[], readingLine: number) {
  const active = ref<string | null>(null)
  let pinned = false
  let frame = 0

  function update() {
    frame = 0
    if (pinned) return
    const ids = anchors()
    const atBottom =
      window.innerHeight + window.scrollY >= document.body.scrollHeight - 2
    let passed: string | null = null
    for (const id of ids) {
      const top = document.getElementById(id)?.getBoundingClientRect().top
      if (top !== undefined && top <= readingLine) passed = id
    }
    active.value = atBottom ? (ids.at(-1) ?? passed) : passed
  }

  function onScroll() {
    if (!frame) frame = requestAnimationFrame(update)
  }

  function select(id: string) {
    active.value = id
    pinned = true
  }

  // Scrolling by hand (wheel, touch, keys) hands the highlight back to the scroll position.
  function release() {
    pinned = false
  }
  const MANUAL_SCROLL_EVENTS = ['wheel', 'touchmove', 'keydown'] as const

  onMounted(() => {
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    for (const name of MANUAL_SCROLL_EVENTS)
      window.addEventListener(name, release, { passive: true })
  })
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    for (const name of MANUAL_SCROLL_EVENTS)
      window.removeEventListener(name, release)
    cancelAnimationFrame(frame)
  })

  return { active, select }
}

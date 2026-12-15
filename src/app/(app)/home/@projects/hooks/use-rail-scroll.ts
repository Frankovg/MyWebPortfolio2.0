'use client'

import { useCallback, useEffect, useState } from 'react'

type RailState = {
  canPrev: boolean
  canNext: boolean
  // 0 at the start of the rail, 1 at the end.
  progress: number
  // Share of the rail that is visible at once (0..1].
  visibleRatio: number
}

const EDGE_TOLERANCE = 4
// One wheel "gesture" moves one column; this lock keeps a fast wheel spin readable.
const WHEEL_COOLDOWN_MS = 380

const INITIAL_STATE: RailState = { canPrev: false, canNext: false, progress: 0, visibleRatio: 1 }

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

// Width of one card column plus the grid gap.
function getColumnStep(el: HTMLElement) {
  const first = el.firstElementChild as HTMLElement | null
  if (!first) return el.clientWidth
  const gap = parseFloat(getComputedStyle(el).columnGap) || 0
  return first.offsetWidth + gap
}

function isOverflowing(el: HTMLElement) {
  return el.scrollWidth - el.clientWidth > EDGE_TOLERANCE
}

/**
 * Drives a horizontally scrolling card rail with a hidden scrollbar:
 * exposes edge/progress state for the custom indicators, pages with the arrow
 * buttons and maps the vertical mouse wheel to horizontal steps while the
 * pointer is over the rail. At either edge the wheel is released so the page
 * keeps scrolling and the user never gets trapped.
 */
export function useRailScroll(el: HTMLElement | null, enabled: boolean) {
  const [state, setState] = useState<RailState>(INITIAL_STATE)

  useEffect(() => {
    if (!el || !enabled) return

    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const max = el.scrollWidth - el.clientWidth
        setState({
          canPrev: el.scrollLeft > EDGE_TOLERANCE,
          canNext: el.scrollLeft < max - EDGE_TOLERANCE,
          progress: max > 0 ? Math.min(1, el.scrollLeft / max) : 0,
          visibleRatio: el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1,
        })
      })
    }

    update()
    el.addEventListener('scroll', update, { passive: true })
    const resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(el)

    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('scroll', update)
      resizeObserver.disconnect()
    }
  }, [el, enabled])

  useEffect(() => {
    if (!el || !enabled) return

    let lockedUntil = 0
    const onWheel = (event: WheelEvent) => {
      // Native horizontal gestures (trackpad swipe, shift + wheel) already work.
      if (event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
      // Mobile layout (vertical list) or not enough cards to scroll.
      if (!isOverflowing(el)) return

      const max = el.scrollWidth - el.clientWidth
      const forward = event.deltaY > 0
      if (forward && el.scrollLeft >= max - EDGE_TOLERANCE) return
      if (!forward && el.scrollLeft <= EDGE_TOLERANCE) return

      event.preventDefault()
      const now = performance.now()
      if (now < lockedUntil) return
      lockedUntil = now + WHEEL_COOLDOWN_MS
      el.scrollBy({ left: (forward ? 1 : -1) * getColumnStep(el), behavior: getScrollBehavior() })
    }

    // Must be non-passive to be able to call preventDefault().
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [el, enabled])

  // Moves by as many whole columns as fit in the viewport.
  const scrollPage = useCallback(
    (direction: 1 | -1) => {
      if (!el) return
      const step = getColumnStep(el)
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0
      const columns = Math.max(1, Math.floor((el.clientWidth + gap) / step))
      el.scrollBy({ left: direction * columns * step, behavior: getScrollBehavior() })
    },
    [el],
  )

  return { ...state, scrollPage }
}

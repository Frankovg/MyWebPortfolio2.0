'use client'

import { useCallback, useEffect, useRef } from 'react'

const HISTORY_KEY = '__overlayOpen'

/**
 * Makes the browser/device back button close an overlay (dialog, fullscreen image...)
 * instead of leaving the page. While `open` is true a same-URL history entry is pushed;
 * going back pops it and calls `onClose`.
 *
 * Use the returned `close` function to close the overlay from the UI (close button,
 * overlay click, Escape) so the pushed history entry is removed too.
 */
export function useCloseOnBack(open: boolean, onClose: () => void) {
  const onCloseRef = useRef(onClose)
  // Whether the history entry pushed for the current overlay is still on the stack
  const pushedRef = useRef(false)

  useEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    if (!open) return

    // Guarded by a ref so StrictMode's double effect run does not push twice
    if (!pushedRef.current) {
      window.history.pushState({ ...window.history.state, [HISTORY_KEY]: true }, '')
      pushedRef.current = true
    }

    const handlePopState = () => {
      pushedRef.current = false
      onCloseRef.current()
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [open])

  const close = useCallback(() => {
    if (pushedRef.current) {
      // The popstate listener calls onClose once the entry is popped
      window.history.back()
    } else {
      onCloseRef.current()
    }
  }, [])

  return close
}

import { useEffect, useState } from 'react'

/**
 * Tracks Tailwind's `lg` breakpoint (1024px) in JS.
 *
 * CSS classes handle layout, but framer-motion writes transforms inline —
 * those can't be media-queried, so the sheet↔modal animation needs this.
 */
export default function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setIsDesktop(mq.matches)
    mq.addEventListener('change', sync)
    // belt and braces: some environments resize the viewport without
    // delivering a matchMedia change event
    window.addEventListener('resize', sync)
    sync()
    return () => {
      mq.removeEventListener('change', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])

  return isDesktop
}

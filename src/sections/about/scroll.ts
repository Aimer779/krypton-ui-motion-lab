import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { getLenis } from '@/lib/lenis'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export { gsap, ScrollTrigger, useGSAP }

/**
 * Sub-page scroll setup: forward Lenis scroll events to ScrollTrigger and
 * refresh once webfonts settle (the Anton swap shifts trigger positions).
 * Layout creates Lenis in a parent effect that runs after page effects,
 * hence the rAF defer.
 */
export function useScrollSync() {
  useEffect(() => {
    let off: (() => void) | undefined
    const raf = requestAnimationFrame(() => {
      const lenis = getLenis()
      if (lenis) off = lenis.on('scroll', () => ScrollTrigger.update())
      ScrollTrigger.refresh()
      document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {})
    })
    return () => {
      cancelAnimationFrame(raf)
      off?.()
    }
  }, [])
}

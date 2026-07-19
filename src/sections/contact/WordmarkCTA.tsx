import { useRef } from 'react'
import { useUI } from '@/context/UIContext'
import { scrollToTop } from '@/lib/lenis'
import { gsap, useGSAP } from '@/sections/about/scroll'
import { prefersReducedMotion } from '@/lib/motion'

/**
 * contact.md S4 — giant hollow KRYPTON UI wordmark; click scrolls to top and
 * opens the MenuDrawer. The shared Footer renders directly below.
 */
export default function WordmarkCTA() {
  const rootRef = useRef<HTMLDivElement>(null)
  const { openMenu } = useUI()

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root || prefersReducedMotion()) return
      gsap.fromTo(
        '[data-wordmark]',
        { scale: 0.94, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: root, start: 'top 80%', once: true },
        },
      )
    },
    { scope: rootRef },
  )

  const onClick = () => {
    scrollToTop(1.2)
    openMenu()
  }

  return (
    <div
      ref={rootRef}
      className="flex flex-col items-center px-[clamp(20px,4vw,64px)] pb-20 pt-[120px] text-center"
    >
      <button
        type="button"
        data-wordmark
        onClick={onClick}
        aria-label="Back to top and open menu"
        className="stroke-fade relative select-none font-display text-[14vw] uppercase leading-[0.86] tracking-[-0.01em] text-transparent [-webkit-text-stroke:1.5px_var(--g400)] hover:[-webkit-text-stroke-color:#ffffff]"
      >
        KRYPTON UI
      </button>
      <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.05em] text-g600">
        © 2025 KRYPTON UI — DESIGN IN MOTION
      </p>
    </div>
  )
}

import { useRef } from 'react'
import { gsap, useGSAP } from '@/sections/about/scroll'
import { prefersReducedMotion } from '@/lib/motion'
import { cn } from '@/lib/utils'

const STATS = [
  { value: 9, caption: 'EXPERIMENTS IN THE LAB' },
  { value: 60, caption: 'FPS OR NOTHING' },
  { value: 12, caption: 'AWARDS & HONORS' },
  { value: 1, caption: 'PIXEL CAT ON STAFF' },
]

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * about.md S3 — full-width stats band, hairline-divided cells. Numbers count
 * up at 80% viewport; hover inverts the cell and flickers the number +1 once.
 */
export default function StatsStrip() {
  const rootRef = useRef<HTMLElement>(null)
  const numRefs = useRef<(HTMLSpanElement | null)[]>([])
  const counted = useRef(false)
  const flicking = useRef<boolean[]>([])
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return
      if (prefersReducedMotion()) {
        counted.current = true
        return
      }
      const cells = gsap.utils.toArray<HTMLElement>('[data-cell]', root)
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: 'top 80%', once: true },
        onComplete: () => {
          counted.current = true
        },
      })
      tl.fromTo(
        cells,
        { y: 32, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power4.out', stagger: 0.08 },
        0,
      )
      STATS.forEach((s, i) => {
        const obj = { v: 0 }
        tl.to(
          obj,
          {
            v: s.value,
            duration: 1.6,
            ease: 'power2.out',
            snap: { v: 1 },
            onUpdate: () => {
              const el = numRefs.current[i]
              if (el) el.textContent = pad(Math.round(obj.v))
            },
          },
          0.1 * i,
        )
      })
      return () => timers.current.forEach(clearTimeout)
    },
    { scope: rootRef },
  )

  /** hover: one +1 flicker, only after the count-up finished */
  const flick = (i: number) => {
    if (!counted.current || flicking.current[i]) return
    const el = numRefs.current[i]
    if (!el) return
    flicking.current[i] = true
    el.textContent = pad(STATS[i].value + 1)
    timers.current[i] = setTimeout(() => {
      el.textContent = pad(STATS[i].value)
      flicking.current[i] = false
    }, 110)
  }

  return (
    <section ref={rootRef} className="border-y border-white/[0.12]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.caption}
            data-cell
            onMouseEnter={() => flick(i)}
            className={cn(
              'group border-white/[0.12] px-8 py-12 transition-colors duration-250 hover:bg-white',
              i % 2 === 1 && 'max-lg:border-l',
              i >= 2 && 'max-lg:border-t',
              i > 0 && 'lg:border-l',
            )}
          >
            <span
              ref={(el) => {
                numRefs.current[i] = el
              }}
              className="block font-display text-[clamp(3rem,7vw,7rem)] leading-[0.9] text-white transition-colors duration-250 group-hover:text-black"
            >
              {pad(s.value)}
            </span>
            <span className="mt-3 block font-mono text-[11px] uppercase tracking-[0.2em] text-g700 transition-colors duration-250 group-hover:text-black/70">
              {s.caption}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

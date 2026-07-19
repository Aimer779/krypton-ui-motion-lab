import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { prefersReducedMotion } from '@/lib/motion'
import { cn } from '@/lib/utils'

const DURATIONS = [16, 24, 13, 27, 19, 15]
/** persists across mounts for continuity (home.md §0) */
const flowState = { v: 0 }

function RowInner({ variant }: { variant: 'solid' | 'hollow' | 'dash' }) {
  const phrase = variant === 'dash' ? 'UNSTOPPABLE — FORCE  ' : 'UNSTOPPABLE FORCE —  '
  const copy = phrase.repeat(4)
  return (
    <>
      <span className="inline-block">{copy}</span>
      <span className="inline-block">{copy}</span>
    </>
  )
}

/**
 * 02. FLOW — "UNSTOPPABLE FORCE". 6-row seamless marquee wall; wheel + mouse
 * velocity feed a global inertia that accelerates/reverses rows, then decays.
 */
export default function Flow() {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRefs = useRef<(HTMLDivElement | null)[]>([])
  const [scrolled, setScrolled] = useState(false)
  const reduced = useRef(prefersReducedMotion())

  useEffect(() => {
    const tweens: gsap.core.Tween[] = []
    const ramp = { v: reduced.current ? 1 : 0 }
    const ctx = gsap.context(() => {
      const tracks = trackRefs.current.filter(Boolean) as HTMLDivElement[]
      // entrance: rows slide in from their travel direction
      if (!reduced.current) {
        tracks.forEach((t, i) => {
          gsap.fromTo(
            t,
            { x: i % 2 === 0 ? 160 : -160, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.9, ease: 'power4.out', delay: 0.05 + i * 0.07 },
          )
        })
      }
      // infinite marquees, alternating direction
      tracks.forEach((t, i) => {
        const tw =
          i % 2 === 0
            ? gsap.to(t, { xPercent: -50, ease: 'none', duration: DURATIONS[i], repeat: -1 })
            : gsap.fromTo(t, { xPercent: -50 }, { xPercent: 0, ease: 'none', duration: DURATIONS[i], repeat: -1 })
        tw.timeScale(0)
        tweens.push(tw)
      })
      // ramp marquee speed 0 -> base over 0.8s
      gsap.to(ramp, { v: 1, duration: 0.8, ease: 'power2.out', delay: reduced.current ? 0 : 0.6 })
      // inertia ticker
      if (!reduced.current) {
        gsap.ticker.add(tick)
      } else {
        tweens.forEach((tw) => tw.timeScale(1))
      }
    }, rootRef)

    function tick() {
      flowState.v *= 0.94
      if (Math.abs(flowState.v) < 0.001) flowState.v = 0
      tweens.forEach((tw, i) => {
        const dir = i % 2 === 0 ? 1 + flowState.v : 1 - flowState.v
        tw.timeScale(dir * ramp.v)
      })
    }

    return () => {
      ctx.revert()
      gsap.ticker.remove(tick)
    }
  }, [])

  /* wheel feeds velocity */
  useEffect(() => {
    const root = rootRef.current
    if (!root || reduced.current) return
    let lastX = 0
    let lastT = 0
    const onWheel = (e: WheelEvent) => {
      flowState.v = gsap.utils.clamp(-6, 6, flowState.v + e.deltaY * 0.002)
      setScrolled(true)
    }
    const onMove = (e: MouseEvent) => {
      const now = performance.now()
      if (lastT) {
        const dt = Math.max(now - lastT, 1)
        const vx = ((e.clientX - lastX) / dt) * 16 // px per frame-ish
        flowState.v = gsap.utils.clamp(-6, 6, flowState.v + vx * 0.02)
      }
      lastX = e.clientX
      lastT = now
    }
    root.addEventListener('wheel', onWheel, { passive: true })
    root.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      root.removeEventListener('wheel', onWheel)
      root.removeEventListener('mousemove', onMove)
    }
  }, [])

  /* hover: hovered row bright, others dim */
  const dimOthers = (hovered: number | null) => {
    trackRefs.current.forEach((t, i) => {
      if (!t) return
      gsap.to(t, { opacity: hovered === null || i === hovered ? 1 : 0.28, duration: 0.4 })
    })
  }

  return (
    <div ref={rootRef} className="absolute inset-0 overflow-hidden">
      <div className="flex h-full flex-col justify-center">
        {DURATIONS.map((_, i) => {
          const hollow = i % 2 === 1
          return (
            <div
              key={i}
              onMouseEnter={() => dimOthers(i)}
              onMouseLeave={() => dimOthers(null)}
              className={cn('my-[-0.5vw] leading-[0.92]', i >= 4 && 'max-md:hidden')}
            >
              <div
                ref={(el) => {
                  trackRefs.current[i] = el
                }}
                className={cn(
                  'whitespace-nowrap font-display text-[clamp(3rem,9.5vw,11rem)] uppercase will-change-transform',
                  hollow ? 'text-outline' : 'text-white',
                )}
              >
                <RowInner variant={i === 3 ? 'dash' : hollow ? 'hollow' : 'solid'} />
              </div>
            </div>
          )
        })}
      </div>
      <p
        className={cn(
          'anim-corner-pulse absolute bottom-[132px] left-7 font-mono text-[10px] uppercase tracking-[0.05em] text-g700 transition-opacity duration-700',
          scrolled && 'opacity-0 [animation:none]',
        )}
      >
        SCROLL TO ACCELERATE
      </p>
    </div>
  )
}

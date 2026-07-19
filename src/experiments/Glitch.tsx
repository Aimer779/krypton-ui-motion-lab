import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { prefersReducedMotion, rand } from '@/lib/motion'

const WORD = 'HYPER'
const WORD_CLASS =
  'select-none font-display text-[clamp(5rem,24vw,26rem)] uppercase leading-[0.86] tracking-[-0.01em]'
const SLICES = 6

/**
 * 04. GLITCH — "HYPER". RGB-split ghosts over an engineering grid; continuous
 * randomized glitch bursts built from slice masks, steps() easings only.
 */
export default function Glitch() {
  const rootRef = useRef<HTMLDivElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const baseRef = useRef<HTMLDivElement>(null)
  const redWrapRef = useRef<HTMLDivElement>(null)
  const cyanWrapRef = useRef<HTMLDivElement>(null)
  const redRef = useRef<HTMLDivElement>(null)
  const cyanRef = useRef<HTMLDivElement>(null)
  const sliceRefs = useRef<(HTMLDivElement | null)[]>([])
  const burstingRef = useRef(false)

  useEffect(() => {
    const reduced = prefersReducedMotion()
    let loopTimer: gsap.core.Tween | null = null
    let burstTl: gsap.core.Timeline | null = null

    /* glitch burst timeline (steps() easings only) */
    const burst = (strength = 1) => {
      if (burstingRef.current) return
      const red = redRef.current!
      const cyan = cyanRef.current!
      const base = baseRef.current!
      burstingRef.current = true
      const dur = rand(0.4, 0.6)
      const steps = Math.round(dur / 0.07)
      const bt = gsap.timeline({
        onComplete: () => {
          gsap.set([red, cyan], { clipPath: 'none', x: 0 })
          gsap.set(red, { x: -6 })
          gsap.set(cyan, { x: 6 })
          gsap.set(base, { x: 0, skewX: 0, filter: 'none' })
          burstingRef.current = false
        },
      })
      burstTl = bt
      for (let s = 0; s < steps; s++) {
        const t = s * 0.07
        const y1 = rand(0, 55)
        const y2 = rand(0, 45)
        const y3 = rand(0, 55)
        const y4 = rand(0, 45)
        const off = rand(8, 24) * strength
        bt.set(red, { clipPath: `inset(${y1}% 0% ${y2}% 0%)`, x: -off }, t)
        bt.set(cyan, { clipPath: `inset(${y3}% 0% ${y4}% 0%)`, x: off }, t)
        bt.set(
          base,
          { x: rand(-4, 4) * strength, skewX: Math.random() < 0.3 ? rand(-3, 3) : 0 },
          t,
        )
        // ghost separation spike mid-burst
        if (s === Math.floor(steps / 2)) {
          const spike = rand(14, 22) * strength
          bt.set(red, { x: -spike }, t)
          bt.set(cyan, { x: spike }, t)
        }
      }
      // one-frame invert flash, 30% chance
      if (Math.random() < 0.3) {
        const t = rand(0, dur - 0.07)
        bt.set(base, { filter: 'invert(1)' }, t)
        bt.set(base, { filter: 'none' }, t + 0.07)
      }
    }

    const schedule = () => {
      loopTimer = gsap.delayedCall(rand(1.8, 3.5), () => {
        burst(1)
        schedule()
      })
    }

    const ctx = gsap.context(() => {
      const red = redRef.current!
      const cyan = cyanRef.current!
      const base = baseRef.current!

      if (reduced) {
        /* single frozen burst frame */
        gsap.set(red, { x: -10, clipPath: 'inset(18% 0% 46% 0%)' })
        gsap.set(cyan, { x: 10, clipPath: 'inset(52% 0% 12% 0%)' })
        gsap.set(base, { skewX: 2 })
        gsap.set(sliceRefs.current, { display: 'none' })
        return
      }

      /* ------- signature entrance: 6 slice strips snap together ------- */
      gsap.set(base, { opacity: 0 })
      gsap.set([redWrapRef.current, cyanWrapRef.current], { opacity: 0 })
      const tl = gsap.timeline()
      sliceRefs.current.forEach((s, i) => {
        if (!s) return
        tl.fromTo(
          s,
          { x: (i % 2 === 0 ? 60 : -60), opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, ease: 'steps(6)' },
          i * 0.03,
        )
      })
      tl.set(base, { opacity: 1 }, 0.62)
      tl.set(sliceRefs.current.filter(Boolean), { display: 'none' }, 0.62)
      // ghosts flash on at ±12 then settle to ±6
      tl.set([redWrapRef.current, cyanWrapRef.current], { opacity: 1 }, 0.5)
      tl.fromTo(red, { x: -12 }, { x: -6, duration: 0.3, ease: 'steps(3)' }, 0.5)
      tl.fromTo(cyan, { x: 12 }, { x: 6, duration: 0.3, ease: 'steps(3)' }, 0.5)

      /* ------- between bursts: ghosts breathe ±2px on 3s sine ------- */
      gsap.to(redWrapRef.current, { x: 2, duration: 1.5, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.to(cyanWrapRef.current, { x: -2, duration: 1.5, ease: 'sine.inOut', yoyo: true, repeat: -1 })

      /* ------- glitch burst loop ------- */
      schedule()
    }, rootRef)

    /* click the word → immediate double-strength burst */
    const wrap = wrapRef.current
    const onClick = () => {
      if (!reduced) burst(2)
    }
    wrap?.addEventListener('click', onClick)

    return () => {
      ctx.revert()
      loopTimer?.kill()
      burstTl?.kill()
      wrap?.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <div ref={rootRef} className="absolute inset-0 overflow-hidden">
      {/* engineering grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 pb-[120px] pt-24">
        <div ref={wrapRef} className="relative inline-block">
          {/* base white layer */}
          <div ref={baseRef} className={`${WORD_CLASS} relative text-white will-change-transform`}>
            {WORD}
          </div>
          {/* red ghost */}
          <div ref={redWrapRef} className="absolute inset-0 mix-blend-screen will-change-transform">
            <div ref={redRef} className={`${WORD_CLASS} absolute inset-0 text-[#ff003c]`}>
              {WORD}
            </div>
          </div>
          {/* cyan ghost */}
          <div ref={cyanWrapRef} className="absolute inset-0 mix-blend-screen will-change-transform">
            <div ref={cyanRef} className={`${WORD_CLASS} absolute inset-0 text-[#00e5ff]`}>
              {WORD}
            </div>
          </div>
          {/* entrance slices */}
          {Array.from({ length: SLICES }, (_, i) => (
            <div
              key={i}
              ref={(el) => {
                sliceRefs.current[i] = el
              }}
              className={`${WORD_CLASS} absolute inset-0 bg-black text-white will-change-transform`}
              style={{
                clipPath: `inset(${(i * 100) / SLICES}% 0% ${((SLICES - 1 - i) * 100) / SLICES}% 0%)`,
              }}
            >
              {WORD}
            </div>
          ))}
          {/* scanline film over the word only */}
          <div
            className="pointer-events-none absolute -inset-x-8 -inset-y-4"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent 0 3px, rgba(0,0,0,0.35) 3px 4px)',
              animation: 'scan-scroll 0.4s linear infinite',
            }}
          />
        </div>

        <p className="anim-label-flicker font-mono text-[11px] uppercase tracking-[0.05em] text-g700">
          SYSTEM FAILURE // REBOOT <span className="anim-blink-block">█</span>
        </p>
      </div>
    </div>
  )
}

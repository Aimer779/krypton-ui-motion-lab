import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import CapsuleButton from '@/components/CapsuleButton'
import { prefersReducedMotion, isFinePointer } from '@/lib/motion'

const WORD = 'BROOKLYN'
const LABEL = 'DO IT YOURSELF'

/**
 * 01. REEL — "BROOKLYN". Per-letter GSAP wave trigger and typed label.
 */
export default function Reel() {
  const rootRef = useRef<HTMLDivElement>(null)
  const wordRef = useRef<HTMLHeadingElement>(null)
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([])
  const labelRef = useRef<HTMLSpanElement>(null)
  const markerRef = useRef<HTMLSpanElement>(null)
  const btnWrapRef = useRef<HTMLDivElement>(null)
  const [busy, setBusy] = useState(false)
  const busyRef = useRef(false)
  const reduced = useRef(prefersReducedMotion())

  /* signature entrance */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const letters = letterRefs.current.filter(Boolean) as HTMLSpanElement[]
      gsap.set(letters, { yPercent: 110, rotate: 4 })
      const tl = gsap.timeline({ delay: 0.1 })
      tl.to(letters, {
        yPercent: 0,
        rotate: 0,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.07,
      })
      // label types in letter-by-letter
      const chars = labelRef.current?.querySelectorAll('[data-ch]')
      if (chars?.length) {
        tl.fromTo(
          chars,
          { opacity: 0 },
          { opacity: 1, duration: 0.05, ease: 'steps(1)', stagger: 0.03 },
          0.2,
        )
      }
      // button
      tl.fromTo(
        btnWrapRef.current,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' },
        0.5,
      )
      // marker
      tl.fromTo(markerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.9)
    }, rootRef)
    return () => ctx.revert()
  }, [])

  /* TRIGGER MOTION — per-letter elastic wave traveling left → right */
  const trigger = () => {
    if (busyRef.current) return
    busyRef.current = true
    setBusy(true)
    const k = reduced.current ? 0.3 : 1
    const letters = letterRefs.current.filter(Boolean) as HTMLSpanElement[]
    letters.forEach((l, i) => {
      gsap
        .timeline({ delay: i * 0.045, overwrite: 'auto' })
        .to(l, { scaleY: 1 + 0.35 * k, y: -34 * k, skewX: 10 * k, duration: 0.35, ease: 'power2.out' })
        .to(l, { scaleY: 1 - 0.12 * k, y: 12 * k, skewX: -6 * k, duration: 0.3, ease: 'power2.inOut' })
        .to(l, { scaleY: 1, y: 0, skewX: 0, duration: 0.45, ease: 'elastic.out(1, 0.35)' })
    })
    // marker flashes g700 -> white alternately 3x
    if (markerRef.current) {
      gsap
        .timeline()
        .to(markerRef.current, { color: '#ffffff', duration: 0.15 })
        .to(markerRef.current, { color: '#999999', duration: 0.15 })
        .to(markerRef.current, { color: '#ffffff', duration: 0.15 })
        .to(markerRef.current, { color: '#999999', duration: 0.15 })
        .to(markerRef.current, { color: '#ffffff', duration: 0.15 })
        .to(markerRef.current, { color: '#999999', duration: 0.15 })
    }
    gsap.delayedCall(1.6, () => {
      busyRef.current = false
      setBusy(false)
    })
  }

  /* hover on a letter: mini-bounce (desktop only) */
  const hoverLetter = (i: number) => {
    if (!isFinePointer() || busyRef.current) return
    const l = letterRefs.current[i]
    if (!l) return
    gsap
      .timeline({ overwrite: 'auto' })
      .to(l, { scaleY: 1.15, duration: 0.15, ease: 'power2.out' })
      .to(l, { scaleY: 1, duration: 0.25, ease: 'elastic.out(1, 0.4)' })
  }

  return (
    <div
      ref={rootRef}
      className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-4 pb-[120px] pt-24"
    >
      {/* row 1: micro label */}
      <p className="flex items-center">
        <span ref={labelRef} className="font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-g700">
          {LABEL.split('').map((c, i) => (
            <span key={i} data-ch className="opacity-0">
              {c === ' ' ? ' ' : c}
            </span>
          ))}
        </span>
      </p>

      {/* row 2: giant word */}
      <h2
        ref={wordRef}
        className="relative select-none font-display text-[clamp(4.5rem,19vw,21rem)] uppercase leading-[0.86] tracking-[-0.01em] text-white"
        aria-label={WORD}
      >
        {WORD.split('').map((c, i) => (
          <span key={i} className="inline-block overflow-hidden align-bottom">
            <span
              ref={(el) => {
                letterRefs.current[i] = el
              }}
              onMouseEnter={() => hoverLetter(i)}
              className="inline-block origin-bottom will-change-transform"
            >
              {c}
            </span>
          </span>
        ))}
      </h2>

      {/* row 3: trigger */}
      <div ref={btnWrapRef} className="opacity-0">
        <CapsuleButton onClick={trigger} disabled={busy}>
          {busy ? 'MOTION RUNNING' : 'TRIGGER MOTION'}
        </CapsuleButton>
      </div>

      {/* row 4: bottom marker */}
      <p className="flex items-center gap-4">
        <span className="h-px w-12 bg-white/20 max-md:w-6" />
        <span ref={markerRef} className="font-mono text-[11px] uppercase tracking-[0.05em] text-g700 opacity-0">
          — BROOKLYN —
        </span>
        <span className="h-px w-12 bg-white/20 max-md:w-6" />
      </p>
    </div>
  )
}

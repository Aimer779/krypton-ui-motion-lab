import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import CapsuleButton from '@/components/CapsuleButton'
import { prefersReducedMotion } from '@/lib/motion'

const WORD = 'DIVERGE'
const WORD_CLASS =
  'select-none font-display text-[clamp(4.5rem,19vw,21rem)] uppercase leading-[0.86] tracking-[-0.01em] text-white'

type Phase = 'fused' | 'splitting' | 'split' | 'fusing'

/**
 * 06. SPLIT — "DIVERGE". Two clipped halves slam together, split apart on
 * trigger, tremble at the cut, then spring back with an elastic fuse.
 */
export default function Split() {
  const rootRef = useRef<HTMLDivElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const botRef = useRef<HTMLDivElement>(null)
  const hairRef = useRef<HTMLSpanElement>(null)
  const flashRef = useRef<HTMLDivElement>(null)
  const markerRef = useRef<HTMLSpanElement>(null)
  const btnWrapRef = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase>('fused')
  const phaseRef = useRef<Phase>('fused')
  const holdCall = useRef<gsap.core.Tween | null>(null)
  const tremble = useRef<gsap.core.Timeline | null>(null)
  const reduced = useRef(prefersReducedMotion())

  const setPhaseBoth = (p: Phase) => {
    phaseRef.current = p
    setPhase(p)
  }

  /* signature entrance: halves slam together + impact flash + shake */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 })
      tl.fromTo(
        topRef.current,
        { y: -70, x: -30, opacity: 0 },
        { y: 0, x: 0, opacity: 1, duration: 0.7, ease: 'power4.out' },
        0,
      )
      tl.fromTo(
        botRef.current,
        { y: 70, x: 30, opacity: 0 },
        { y: 0, x: 0, opacity: 1, duration: 0.7, ease: 'power4.out' },
        0,
      )
      // 1-frame impact flash (white overlay 8%)
      tl.fromTo(flashRef.current, { opacity: 0.08 }, { opacity: 0, duration: 0.12 }, 0.7)
      // screen shake y ±2 steps(3)
      tl.fromTo(
        wrapRef.current,
        { y: -2 },
        { y: 0, duration: 0.15, ease: 'steps(3)' },
        0.7,
      )
      tl.fromTo(btnWrapRef.current, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5 }, 0.5)
      tl.fromTo(markerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.9)
    }, rootRef)
    return () => ctx.revert()
  }, [])

  const startTremble = () => {
    tremble.current?.kill()
    tremble.current = gsap
      .timeline({ repeat: -1, yoyo: true })
      .to(topRef.current, { y: '-=1.5', duration: 0.1, ease: 'steps(2)' }, 0)
      .to(botRef.current, { y: '+=1.5', duration: 0.1, ease: 'steps(2)' }, 0)
  }

  const phase2 = () => {
    if (phaseRef.current === 'fusing' || phaseRef.current === 'fused') return
    setPhaseBoth('fusing')
    holdCall.current?.kill()
    tremble.current?.kill()
    const tl = gsap.timeline({
      onComplete: () => {
        setPhaseBoth('fused')
      },
    })
    tl.to([topRef.current, botRef.current], {
      y: 0,
      x: 0,
      skewX: 0,
      duration: 1.1,
      ease: 'elastic.out(1, 0.4)',
    })
    tl.to(hairRef.current, { opacity: 0, duration: 0.3 }, 0.8)
    tl.set([topRef.current, botRef.current], { textShadow: 'none' }, 0.9)
    // soft shake on landing
    tl.fromTo(wrapRef.current, { y: -2 }, { y: 0, duration: 0.12, ease: 'steps(2)' }, 0.9)
  }

  const trigger = () => {
    const p = phaseRef.current
    if (p === 'splitting' || p === 'split') {
      phase2() // clicking during hold skips to Phase 2
      return
    }
    if (p !== 'fused') return
    setPhaseBoth('splitting')
    const k = reduced.current ? 0.3 : 1
    const tl = gsap.timeline()
    tl.to(topRef.current, { y: -64 * k, x: -28 * k, skewX: -4 * k, duration: 0.45, ease: 'power3.out' }, 0)
    tl.to(botRef.current, { y: 64 * k, x: 28 * k, skewX: 4 * k, duration: 0.45, ease: 'power3.out' }, 0)
    tl.to(hairRef.current, { opacity: 1, duration: 0.3 }, 0.1)
    // red/cyan ghost fringe on the cut edges
    tl.set([topRef.current, botRef.current], { textShadow: '-2px 0 0 #ff003c, 2px 0 0 #00e5ff' }, 0.1)
    tl.call(() => {
      setPhaseBoth('split')
      startTremble()
      // hold 0.4s, then auto Phase 2
      holdCall.current = gsap.delayedCall(0.4, phase2)
    })
  }

  return (
    <div
      ref={rootRef}
      className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-4 pb-[120px] pt-24"
    >
      <p className="flex items-center">
        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-g700">
          OPPOSING FORCES
        </span>
      </p>

      <div ref={wrapRef} className="relative">
        <div ref={flashRef} className="pointer-events-none absolute inset-0 z-20 bg-white opacity-0" />
        {/* layout sizer */}
        <h2 className={`${WORD_CLASS} opacity-0`} aria-label={WORD}>
          {WORD}
        </h2>
        {/* top half */}
        <div
          ref={topRef}
          className={`${WORD_CLASS} absolute inset-0 will-change-transform`}
          style={{ clipPath: 'inset(0 0 50% 0)' }}
          aria-hidden="true"
        >
          {WORD}
        </div>
        {/* bottom half */}
        <div
          ref={botRef}
          className={`${WORD_CLASS} absolute inset-0 will-change-transform`}
          style={{ clipPath: 'inset(50% 0 0 0)' }}
          aria-hidden="true"
        >
          {WORD}
        </div>
        {/* cut hairline */}
        <span
          ref={hairRef}
          className="absolute -inset-x-[6%] top-1/2 block h-px bg-white/15 opacity-0"
        />
      </div>

      <div ref={btnWrapRef} className="opacity-0">
        <CapsuleButton onClick={trigger} disabled={phase === 'fusing'}>
          {phase === 'splitting' || phase === 'split' ? 'FUSE IT BACK' : 'TRIGGER SPLIT'}
        </CapsuleButton>
      </div>

      <p className="flex items-center gap-4">
        <span className="h-px w-12 bg-white/20 max-md:w-6" />
        <span ref={markerRef} className="font-mono text-[11px] uppercase tracking-[0.05em] text-g700 opacity-0">
          — DIVERGE —
        </span>
        <span className="h-px w-12 bg-white/20 max-md:w-6" />
      </p>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import CapsuleButton from '@/components/CapsuleButton'

const WORD = 'ENTROPY'

const SCATTER_LAYOUT = [
  { x: 0.33, y: 0.2, rot: 92, tone: '#8a8a8a' },
  { x: 0.05, y: 0.67, rot: 7, tone: '#969696' },
  { x: 0.13, y: 0.47, rot: -63, tone: '#f5f5f5' },
  { x: 0.49, y: 0.58, rot: 24, tone: '#d8d8d8' },
  { x: 0.38, y: 0.43, rot: 39, tone: '#f5f5f5' },
  { x: 0.86, y: 0.23, rot: -28, tone: '#f5f5f5' },
  { x: 0.7, y: 0.21, rot: -12, tone: '#f5f5f5' },
] as const

interface Body {
  el: HTMLSpanElement
  x: number
  y: number
  w: number
  h: number
  rot: number
}

/**
 * 08. CHAOS — "ENTROPY". A deterministic staggered timeline scatters each
 * letter across the canvas; reversing the same timeline restores the word.
 */
export default function Chaos() {
  const rootRef = useRef<HTMLDivElement>(null)
  const wordRef = useRef<HTMLHeadingElement>(null)
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([])
  const markerRef = useRef<HTMLSpanElement>(null)
  const btnWrapRef = useRef<HTMLDivElement>(null)
  const [running, setRunning] = useState(false)
  const bodiesRef = useRef<Body[]>([])
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  /** offset of the h2 containing block in root coords (letters are absolute inside h2) */
  const offsetRef = useRef({ x: 0, y: 0 })
  const applyBodyTransforms = () => {
    bodiesRef.current.forEach((b) => {
      b.el.style.transform = `translate3d(${b.x - offsetRef.current.x}px, ${b.y - offsetRef.current.y}px, 0) rotate(${b.rot}deg)`
    })
  }

  const prepareBodies = () => {
    const root = rootRef.current!
    const word = wordRef.current!
    const rr = root.getBoundingClientRect()
    const wr = word.getBoundingClientRect()
    const letters = letterRefs.current.filter(Boolean) as HTMLSpanElement[]
    const letterRects = letters.map((el) => el.getBoundingClientRect())

    offsetRef.current = { x: wr.left - rr.left, y: wr.top - rr.top }
    word.style.width = `${wr.width}px`
    word.style.height = `${word.offsetHeight}px`
    bodiesRef.current = letters.map((el, i) => {
      const r = letterRects[i]
      const ox = r.left - rr.left
      const oy = r.top - rr.top
      el.style.position = 'absolute'
      el.style.left = '0px'
      el.style.top = '0px'
      el.style.width = `${r.width}px`
      el.style.height = `${r.height}px`
      el.style.transform = `translate3d(${ox - offsetRef.current.x}px, ${oy - offsetRef.current.y}px, 0)`
      return {
        el,
        x: ox,
        y: oy,
        w: r.width,
        h: r.height,
        rot: 0,
      }
    })
    return bodiesRef.current
  }

  /* entrance: letters drop in with bounce */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const letters = letterRefs.current.filter(Boolean) as HTMLSpanElement[]
      gsap.fromTo(
        letters,
        { y: -120, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.6)', stagger: 0.05, delay: 0.1 },
      )
      gsap.fromTo(btnWrapRef.current, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5, delay: 0.6 })
      gsap.fromTo(markerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 0.9 })
    }, rootRef)
    return () => {
      timelineRef.current?.kill()
      ctx.revert()
    }
  }, [])

  const finishRestore = () => {
    const word = wordRef.current!
    const letters = letterRefs.current.filter(Boolean) as HTMLSpanElement[]
    letters.forEach((el) => {
      el.style.position = ''
      el.style.left = ''
      el.style.top = ''
      el.style.width = ''
      el.style.height = ''
      el.style.transform = ''
      el.style.pointerEvents = ''
      el.style.color = ''
    })
    word.style.width = ''
    word.style.height = ''
    bodiesRef.current = []
    timelineRef.current?.kill()
    timelineRef.current = null
  }

  /* INITIATE CHAOS */
  const initiate = () => {
    setRunning(true)
    if (timelineRef.current) {
      timelineRef.current.play()
      return
    }

    const root = rootRef.current!
    const bodies = prepareBodies()
    const letters = bodies.map((b) => b.el)
    const timeline = gsap.timeline({
      paused: true,
      onReverseComplete: finishRestore,
    })
    timeline.to(
      bodies,
      {
        x: (i: number) => SCATTER_LAYOUT[i].x * root.clientWidth - bodies[i].w / 2,
        y: (i: number) => SCATTER_LAYOUT[i].y * root.clientHeight - bodies[i].h / 2,
        rot: (i: number) => SCATTER_LAYOUT[i].rot,
        duration: 1.8,
        ease: 'power3.inOut',
        stagger: 0.08,
        onUpdate: applyBodyTransforms,
      },
      0,
    )
    timeline.to(
      letters,
      {
        color: (i: number) => SCATTER_LAYOUT[i].tone,
        duration: 1.2,
        ease: 'sine.inOut',
        stagger: 0.08,
      },
      0.2,
    )
    timelineRef.current = timeline
    timeline.play(0)
  }

  /* RESTORE ORDER */
  const restore = () => {
    if (!timelineRef.current) return
    setRunning(false)
    timelineRef.current.reverse()
  }

  return (
    <div ref={rootRef} className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center px-4 pb-[120px] pt-24">
        <h2
          ref={wordRef}
          className="relative z-10 select-none font-display text-[clamp(4.5rem,19vw,21rem)] uppercase leading-[0.86] tracking-[-0.01em] text-white"
          aria-label={WORD}
        >
          {WORD.split('').map((c, i) => (
            <span
              key={i}
              ref={(el) => {
                letterRefs.current[i] = el
              }}
              className="inline-block will-change-transform"
            >
              {c}
            </span>
          ))}
        </h2>

        <div className="absolute bottom-[150px] left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-4">
          <p className="flex items-center gap-4">
            <span className="h-px w-12 bg-white/20 max-md:w-6" />
            <span ref={markerRef} className="font-mono text-[11px] uppercase tracking-[0.05em] text-g700 opacity-0">
              — ENTROPY —
            </span>
            <span className="h-px w-12 bg-white/20 max-md:w-6" />
          </p>

          <div ref={btnWrapRef} className="opacity-0">
            <CapsuleButton onClick={running ? restore : initiate}>
              {running ? 'RESTORE ORDER' : 'INITIATE CHAOS'}
            </CapsuleButton>
          </div>
        </div>
      </div>

    </div>
  )
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const LINE_CLASS =
  'select-none text-center font-display text-[clamp(6rem,25vw,28rem)] uppercase leading-[0.94] tracking-[0.015em]'
const OUTLINE_STYLE = { WebkitTextStrokeColor: '#707378' }

/**
 * 07. X-RAY — "HIDDEN / REALITY". Hollow type with a solid copy revealed only
 * inside a cursor-driven spotlight lens. Live POS readouts, anomaly flashes,
 * idle Lissajous drift.
 */
export default function XRay() {
  const rootRef = useRef<HTMLDivElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const solidRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLParagraphElement>(null)
  const posXRef = useRef<HTMLSpanElement>(null)
  const posYRef = useRef<HTMLSpanElement>(null)
  const line3Ref = useRef<HTMLParagraphElement>(null)
  const ellRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const root = rootRef.current!
    const wrap = wrapRef.current!
    const solid = solidRef.current!
    const ring = ringRef.current!
    const R = window.innerWidth <= 768 ? 80 : 120

    const lens = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const target = { x: lens.x, y: lens.y }
    const cursor = { x: lens.x, y: lens.y, t: performance.now() }
    let mode: 'sweep' | 'follow' = 'sweep'
    let lastMove = performance.now()
    let revealUntil = 0
    let anomalyUntil = 0
    let raf = 0
    let ringScale = 0

    ring.style.width = `${R * 2}px`
    ring.style.height = `${R * 2}px`

    /* signature entrance: lens sweeps left → right, then locks to cursor */
    const sweep = { p: 0 }
    gsap.to(sweep, {
      p: 1,
      duration: 1.2,
      ease: 'power2.inOut',
      delay: 0.2,
      onUpdate: () => {
        lens.x = (-0.2 + sweep.p * 1.4) * window.innerWidth
        lens.y = window.innerHeight / 2
        target.x = lens.x
        target.y = lens.y
      },
      onComplete: () => {
        mode = 'follow'
      },
    })
    gsap.fromTo(wrap, { opacity: 0 }, { opacity: 1, duration: 0.4 })

    const onMove = (cx: number, cy: number) => {
      const now = performance.now()
      const dt = Math.max(now - cursor.t, 1)
      const dist = Math.hypot(cx - cursor.x, cy - cursor.y)
      const v = (dist / dt) * 1000
      cursor.x = cx
      cursor.y = cy
      cursor.t = now
      lastMove = now
      if (v > 2500 && now > anomalyUntil) {
        anomalyUntil = now + 800
        if (line3Ref.current) line3Ref.current.style.color = 'var(--red)'
      }
    }
    const onMouse = (e: MouseEvent) => onMove(e.clientX, e.clientY)
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0]
      if (t) onMove(t.clientX, t.clientY)
    }
    /* double-tap → full reveal flash 0.6s */
    let lastTap = 0
    const onTap = () => {
      const now = performance.now()
      if (now - lastTap < 300) revealUntil = now + 600
      lastTap = now
    }

    root.addEventListener('mousemove', onMouse, { passive: true })
    root.addEventListener('touchmove', onTouch, { passive: true })
    root.addEventListener('touchend', onTap, { passive: true })

    /* hint fades after 3s of mouse activity */
    const hintTimer = setTimeout(() => {
      hintRef.current?.style.setProperty('opacity', '0')
    }, 3400)

    /* ellipsis cycles . .. ... */
    let dots = 0
    const ellTimer = setInterval(() => {
      dots = (dots + 1) % 3
      if (ellRef.current) ellRef.current.textContent = ['.', '..', '...'][dots]
    }, 500)

    const loop = () => {
      const now = performance.now()
      if (mode === 'follow') {
        // idle > 2s → Lissajous drift around last cursor point
        if (now - lastMove > 2000) {
          const t = ((now - lastMove - 2000) / 6000) * Math.PI * 2
          target.x = cursor.x + Math.sin(t * 2) * 40
          target.y = cursor.y + Math.sin(t * 3) * 40
        } else {
          target.x = cursor.x
          target.y = cursor.y
        }
        lens.x += (target.x - lens.x) * 0.15
        lens.y += (target.y - lens.y) * 0.15
      }
      // clip-path + ring share the lens position
      const wr = wrap.getBoundingClientRect()
      const rr = root.getBoundingClientRect()
      if (now < revealUntil) {
        solid.style.clipPath = 'none'
      } else {
        solid.style.clipPath = `circle(${R}px at ${lens.x - wr.left}px ${lens.y - wr.top}px)`
      }
      ringScale += (1 - ringScale) * 0.15
      ring.style.transform = `translate3d(${lens.x - rr.left - R}px, ${lens.y - rr.top - R}px, 0) scale(${ringScale})`

      // readouts
      if (posXRef.current) posXRef.current.textContent = String(Math.round(lens.x)).padStart(4, '0')
      if (posYRef.current) posYRef.current.textContent = String(Math.round(lens.y)).padStart(4, '0')
      if (line3Ref.current) {
        const anomaly = now < anomalyUntil
        line3Ref.current.style.color = anomaly ? 'var(--red)' : 'var(--g700)'
        const label = anomaly ? 'ANOMALY DETECTED' : 'SCANNING'
        if (line3Ref.current.dataset.label !== label) {
          line3Ref.current.dataset.label = label
          line3Ref.current.firstChild!.textContent = label
        }
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      root.removeEventListener('mousemove', onMouse)
      root.removeEventListener('touchmove', onTouch)
      root.removeEventListener('touchend', onTap)
      clearTimeout(hintTimer)
      clearInterval(ellTimer)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={rootRef} className="absolute inset-0 overflow-hidden">
      {/* hint */}
      <p
        ref={hintRef}
        className="absolute left-1/2 top-[104px] -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.05em] text-g700 transition-opacity duration-700"
      >
        MOVE TO SCAN
      </p>

      {/* two-line display */}
      <div className="absolute inset-0 flex items-center justify-center pb-[120px] pt-24">
        <div ref={wrapRef} className="relative opacity-0">
          <div className={`${LINE_CLASS} text-outline`} style={OUTLINE_STYLE}>HIDDEN</div>
          <div className={`${LINE_CLASS} text-outline`} style={OUTLINE_STYLE}>REALITY</div>
          {/* solid copy revealed inside the lens */}
          <div ref={solidRef} className="absolute inset-0 text-white" style={{ clipPath: 'circle(0px at 50% 50%)' }}>
            <div className={LINE_CLASS}>HIDDEN</div>
            <div className={LINE_CLASS}>REALITY</div>
          </div>
        </div>
      </div>

      {/* spotlight ring + corner ticks */}
      <div ref={ringRef} className="anim-ring-breathe pointer-events-none absolute left-0 top-0" style={{ transform: 'scale(0)' }}>
        <div className="h-full w-full rounded-full border border-white/50" />
        <span className="absolute -left-1 -top-1 text-xs text-white/70">+</span>
        <span className="absolute -right-1 -top-1 text-xs text-white/70">+</span>
        <span className="absolute -bottom-1 -left-1 text-xs text-white/70">+</span>
        <span className="absolute -bottom-1 -right-1 text-xs text-white/70">+</span>
      </div>

      {/* tech readout */}
      <div className="absolute bottom-[132px] left-7 font-mono text-[11px] uppercase tracking-[0.05em] text-g700">
        <p>
          POS_X: <span ref={posXRef}>0000</span>
        </p>
        <p>
          POS_Y: <span ref={posYRef}>0000</span>
        </p>
        <p ref={line3Ref} data-label="SCANNING">
          SCANNING
          <span ref={ellRef}>.</span>
        </p>
      </div>
    </div>
  )
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface LayerSpec {
  color: string
  scale: number
  ox: number
  oy: number
  factor: number
}

const LAYERS: LayerSpec[] = [
  { color: 'var(--g100)', scale: 1.0, ox: -40, oy: 24, factor: -0.012 },
  { color: 'var(--g200)', scale: 1.08, ox: 56, oy: -32, factor: 0.018 },
  { color: 'var(--g300)', scale: 1.16, ox: -72, oy: -48, factor: -0.026 },
  { color: 'var(--g400)', scale: 1.24, ox: 96, oy: 40, factor: 0.036 },
  { color: 'var(--g500)', scale: 1.32, ox: -110, oy: 64, factor: -0.05 },
]

/**
 * 03. DEPTH — "DEPTH / CONTROL". 5 misaligned "MAX VOLUME" ghost layers with
 * mouse parallax (alternating depth factors), push-in entrance, drifting base.
 */
export default function Depth() {
  const rootRef = useRef<HTMLDivElement>(null)
  const stackRef = useRef<HTMLDivElement>(null)
  const layerRefs = useRef<(HTMLDivElement | null)[]>([])
  const fgRef = useRef<HTMLDivElement>(null)
  const driftRef = useRef<HTMLSpanElement>(null)
  const dotRef = useRef<HTMLSpanElement>(null)

  /* entrance + idle */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        stackRef.current,
        { scale: 1.35, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.9, ease: 'expo.out' },
      )
      gsap.fromTo(
        fgRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power4.out', delay: 0.15 },
      )
      // red dot pulse
      gsap.to(dotRef.current, {
        scale: 1.6,
        opacity: 0.4,
        duration: 0.8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
      // deepest layer slow drift ±6px, 9s sine
      gsap.to(driftRef.current, {
        y: 6,
        duration: 4.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  /* parallax (mouse + deviceorientation), lerped 0.08/frame */
  useEffect(() => {
    const target = { x: 0, y: 0 }
    const cur = LAYERS.map(() => ({ x: 0, y: 0 }))
    const fg = { x: 0, y: 0 }
    let raf = 0

    const setTarget = (cx: number, cy: number) => {
      target.x = cx - window.innerWidth / 2
      target.y = cy - window.innerHeight / 2
    }
    const onMove = (e: MouseEvent) => setTarget(e.clientX, e.clientY)
    const onOrient = (e: DeviceOrientationEvent) => {
      const gx = gsap.utils.clamp(-40, 40, (e.gamma ?? 0) * 4)
      const gy = gsap.utils.clamp(-40, 40, ((e.beta ?? 0) - 45) * 4)
      target.x = gx * 10
      target.y = gy * 10
    }

    const loop = () => {
      LAYERS.forEach((l, i) => {
        const el = layerRefs.current[i]
        if (!el) return
        cur[i].x += (target.x * l.factor - cur[i].x) * 0.08
        cur[i].y += (target.y * l.factor - cur[i].y) * 0.08
        el.style.transform = `translate3d(${l.ox + cur[i].x}px, ${l.oy + cur[i].y}px, 0)`
      })
      if (fgRef.current) {
        fg.x += (target.x * -0.015 - fg.x) * 0.08
        fg.y += (target.y * -0.015 - fg.y) * 0.08
        fgRef.current.style.transform = `translate3d(${fg.x}px, ${fg.y}px, 0)`
      }
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('deviceorientation', onOrient, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('deviceorientation', onOrient)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={rootRef} className="absolute inset-0 overflow-hidden">
      {/* red dot */}
      <span
        ref={dotRef}
        className="absolute left-7 top-24 z-20 inline-block h-2 w-2 bg-kred"
        aria-hidden="true"
      />

      {/* background stack */}
      <div ref={stackRef} className="absolute inset-0">
        {LAYERS.map((l, i) => (
          <div
            key={i}
            ref={(el) => {
              layerRefs.current[i] = el
            }}
            className="absolute inset-0 flex items-center justify-center will-change-transform"
            style={{ transform: `translate3d(${l.ox}px, ${l.oy}px, 0)` }}
          >
            <span
              ref={i === 0 ? driftRef : undefined}
              className="select-none text-center font-display text-[24vw] uppercase leading-[0.86] tracking-[-0.01em]"
              style={{ color: l.color, transform: `scale(${l.scale})` }}
            >
              MAX
              <br />
              VOLUME
            </span>
          </div>
        ))}
      </div>

      {/* foreground words */}
      <div
        ref={fgRef}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center will-change-transform"
      >
        <span className="select-none font-display text-[clamp(3.5rem,12vw,13rem)] uppercase leading-[0.86] tracking-[-0.01em] text-white">
          DEPTH
        </span>
        <span className="text-outline select-none font-display text-[clamp(3.5rem,12vw,13rem)] uppercase leading-[0.86] tracking-[-0.01em]">
          CONTROL
        </span>
      </div>

      {/* corner readout */}
      <p className="absolute bottom-[132px] right-7 z-20 font-mono text-[10px] uppercase tracking-[0.05em] text-g700">
        LAYERS: 05 / Z-INDEX: ∞
      </p>
    </div>
  )
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { rand } from '@/lib/motion'
import { cn } from '@/lib/utils'

const LABEL_CLASS = 'absolute bg-white px-2 py-[3px] font-mono text-[10px] uppercase text-black'
const SQ = 'absolute h-1.5 w-1.5'
const CROSS = 'absolute select-none text-base leading-none text-g400'

/**
 * 09. HYPER — "IMPACT". Near-black hollow giant with live HUD readouts that
 * tick every 120ms, blinking red/cyan squares, micro-labels and a click flash.
 */
export default function Hyper() {
  const rootRef = useRef<HTMLDivElement>(null)
  const wordRef = useRef<HTMLSpanElement>(null)
  const flashRef = useRef<HTMLDivElement>(null)
  const hudRefs = useRef<(HTMLParagraphElement | null)[]>([])
  const typed = useRef([false, false, false, false])
  const popRefs = useRef<(HTMLElement | null)[]>([])
  const mouse = useRef({ x: 0, y: 0 })
  const spikeUntil = useRef(0)
  const sysLoad = useRef(67)

  useEffect(() => {
    const root = rootRef.current!
    const ctx = gsap.context(() => {
      /* entrance: word push + decor pops + HUD typing */
      gsap.fromTo(
        wordRef.current,
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, ease: 'expo.out' },
      )
      gsap.fromTo(
        popRefs.current.filter(Boolean),
        { scale: 0 },
        { scale: 1, duration: 0.3, ease: 'steps(2)', stagger: 0.05, delay: 0.4 },
      )
      // HUD types in char-by-char 0.02s
      hudRefs.current.filter(Boolean).forEach((el, i) => {
        const full = el!.dataset.text ?? ''
        const proxy = { n: 0 }
        gsap.to(proxy, {
          n: full.length,
          duration: full.length * 0.02,
          delay: 0.6 + i * 0.15,
          ease: 'none',
          onUpdate: () => {
            el!.textContent = full.slice(0, Math.floor(proxy.n))
          },
          onComplete: () => {
            el!.textContent = full
            typed.current[i] = true
          },
        })
      })
    }, rootRef)

    /* live readouts, 120ms — numbers visibly tick */
    const live = setInterval(() => {
      const now = performance.now()
      const [tl, tr, bl] = hudRefs.current
      if (tl && typed.current[0]) {
        if (now < spikeUntil.current) {
          tl.textContent = 'SYS.LOAD 100%'
        } else {
          sysLoad.current = Math.round(gsap.utils.clamp(37, 99, sysLoad.current + rand(-5, 5)))
          tl.textContent = `SYS.LOAD ${String(sysLoad.current).padStart(3, '0')}%`
        }
      }
      if (tr && typed.current[1]) tr.textContent = `FPS: ${Math.round(rand(58, 62))}`
      if (bl && typed.current[2]) {
        bl.textContent = `COORD: ${String(Math.round(mouse.current.x)).padStart(4, '0')} / ${String(
          Math.round(mouse.current.y),
        ).padStart(4, '0')}`
      }
    }, 120)

    /* IMPACT stroke flicker, 300ms random walk 0.75–1 */
    let flick = 1
    const flicker = setInterval(() => {
      flick = gsap.utils.clamp(0.75, 1, flick + rand(-0.12, 0.12))
      if (wordRef.current) wordRef.current.style.opacity = String(flick)
    }, 300)

    const onMove = (e: MouseEvent) => {
      const r = root.getBoundingClientRect()
      mouse.current.x = e.clientX - r.left
      mouse.current.y = e.clientY - r.top
    }
    const onClick = () => {
      gsap.fromTo(flashRef.current, { opacity: 0.06 }, { opacity: 0, duration: 0.12 })
      spikeUntil.current = performance.now() + 1000
    }
    root.addEventListener('mousemove', onMove, { passive: true })
    root.addEventListener('click', onClick)
    return () => {
      ctx.revert()
      clearInterval(live)
      clearInterval(flicker)
      root.removeEventListener('mousemove', onMove)
      root.removeEventListener('click', onClick)
    }
  }, [])

  /* hover over IMPACT: stroke brightens + a half-strength glitch burst */
  const hoverBurst = () => {
    const w = wordRef.current
    if (!w) return
    w.style.webkitTextStrokeColor = 'var(--g400)'
    const bt = gsap.timeline({
      onComplete: () => gsap.set(w, { x: 0, skewX: 0, clipPath: 'none' }),
    })
    for (let s = 0; s < 5; s++) {
      bt.set(w, { x: rand(-3, 3), skewX: rand(-1.5, 1.5) }, s * 0.06)
      if (s === 2) bt.set(w, { clipPath: `inset(${rand(10, 40)}% 0% ${rand(10, 40)}% 0%)` }, s * 0.06)
    }
  }
  const hoverEnd = () => {
    if (wordRef.current) wordRef.current.style.webkitTextStrokeColor = 'var(--g200)'
  }

  let popIdx = 0
  const popRef = (el: HTMLElement | null) => {
    popRefs.current[popIdx++] = el
  }

  return (
    <div ref={rootRef} className="absolute inset-0 overflow-hidden">
      {/* full-screen click flash */}
      <div ref={flashRef} className="pointer-events-none absolute inset-0 z-30 bg-white opacity-0" />

      {/* IMPACT */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          ref={wordRef}
          onMouseEnter={hoverBurst}
          onMouseLeave={hoverEnd}
          className="stroke-fade select-none font-display text-[clamp(6rem,34vw,38rem)] uppercase leading-[0.86] tracking-[-0.01em] text-transparent will-change-transform [-webkit-text-stroke:2px_var(--g200)]"
        >
          IMPACT
        </span>
      </div>

      {/* micro labels */}
      <span ref={popRef} className={cn(LABEL_CLASS, 'left-[18%] top-[30%] z-10')}>SYSTEM</span>
      <span ref={popRef} className={cn(LABEL_CLASS, 'right-[12%] top-[48%] z-10')}>BRUTAL</span>
      <span ref={popRef} className={cn(LABEL_CLASS, 'bottom-[26%] left-[22%] z-10')}>VELOCITY</span>

      {/* squares */}
      <span ref={popRef} className={cn(SQ, 'anim-square-a left-[30%] top-[22%] bg-kred')} />
      <span ref={popRef} className={cn(SQ, 'anim-square-b bottom-[30%] right-[24%] bg-kred')} />
      <span ref={popRef} className={cn(SQ, 'anim-square-b right-[30%] top-[26%] bg-kcyan')} />
      <span ref={popRef} className={cn(SQ, 'anim-square-a bottom-[36%] left-[14%] bg-kcyan')} />

      {/* crosshairs */}
      <span ref={popRef} className={cn(CROSS, 'right-[18%] top-[20%]')}>+</span>
      <span ref={popRef} className={cn(CROSS, 'bottom-[18%] left-[38%]')}>+</span>
      <span ref={popRef} className={cn(CROSS, 'right-[38%] top-[58%]')}>+</span>

      {/* HUD corners */}
      <p
        ref={(el) => {
          hudRefs.current[0] = el
        }}
        data-text="SYS.LOAD 067%"
        className="absolute left-7 top-[96px] font-mono text-[11px] uppercase tracking-[0.05em] text-g700"
      />
      <p
        ref={(el) => {
          hudRefs.current[1] = el
        }}
        data-text="FPS: 60"
        className="absolute right-7 top-[96px] font-mono text-[11px] uppercase tracking-[0.05em] text-g700"
      />
      <p
        ref={(el) => {
          hudRefs.current[2] = el
        }}
        data-text="COORD: 0000 / 0000"
        className="absolute bottom-[132px] left-7 font-mono text-[11px] uppercase tracking-[0.05em] text-g700"
      />
      <p
        ref={(el) => {
          hudRefs.current[3] = el
        }}
        data-text="VER 2.0.4 [BETA]"
        className="absolute bottom-[132px] right-7 font-mono text-[11px] uppercase tracking-[0.05em] text-g700"
      />
    </div>
  )
}

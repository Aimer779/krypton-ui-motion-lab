import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/sections/about/scroll'
import { prefersReducedMotion } from '@/lib/motion'
import { cn } from '@/lib/utils'

const SHUFFLE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/=+—'

const BLINK = { animation: 'blink-block 1.2s steps(1) infinite' } as const

/**
 * contact.md S3 — HUD coordinates band. Cells reveal with a 0.6s character
 * scramble (staggered 0.1s); ACCEPTING blinks in white steps. With a
 * ?model= param the status reads "<MODEL> BRIEF DETECTED".
 */
export default function CoordinatesPanel({ model }: { model: string | null }) {
  const rootRef = useRef<HTMLElement>(null)
  /* status cell whose scramble already completed (per statusText value) */
  const [resolvedFor, setResolvedFor] = useState<string | null>(null)

  const values = [
    'LAT 40.6782° N',
    'LON 73.9442° W',
    'GRID REF — BK-03',
    model ? `STATUS: ${model.toUpperCase()} BRIEF DETECTED` : 'STATUS: ACCEPTING BRIEFS',
  ]
  const statusText = values[3]
  const statusResolved = resolvedFor === statusText

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return
      if (prefersReducedMotion()) {
        setResolvedFor(statusText)
        return
      }
      const cells = gsap.utils.toArray<HTMLElement>('[data-cell]', root)
      const finalTexts = cells.map((c) => c.dataset.value ?? '')
      let raf = 0
      let start = 0
      const DURATION = 600
      const run = (now: number) => {
        if (!start) start = now
        const elapsed = now - start
        let allDone = true
        cells.forEach((cell, i) => {
          const final = finalTexts[i]
          const local = elapsed - i * 100
          if (local < 0) {
            allDone = false
            return
          }
          const p = Math.min(local / DURATION, 1)
          if (p < 1) allDone = false
          const reveal = Math.floor(p * final.length)
          let out = final.slice(0, reveal)
          for (let k = reveal; k < final.length; k++) {
            const ch = final[k]
            out += ch === ' ' ? ' ' : SHUFFLE[Math.floor(Math.random() * SHUFFLE.length)]
          }
          cell.textContent = out
        })
        if (!allDone) {
          raf = requestAnimationFrame(run)
        } else {
          cells.forEach((c, i) => {
            c.textContent = finalTexts[i]
          })
          setResolvedFor(statusText)
        }
      }
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: 'top 85%', once: true },
      })
      tl.fromTo(cells, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'none', stagger: 0.1 }, 0)
        .add(() => {
          raf = requestAnimationFrame(run)
        }, 0)
      return () => cancelAnimationFrame(raf)
    },
    { scope: rootRef, dependencies: [statusText] },
  )

  return (
    <section ref={rootRef} className="relative border-y border-white/[0.12]">
      {/* crosshair ornaments at the band's top corners */}
      <span
        aria-hidden="true"
        className="absolute -top-2 left-[clamp(20px,4vw,64px)] select-none font-mono text-base leading-none text-g400"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="absolute -top-2 right-[clamp(20px,4vw,64px)] select-none font-mono text-base leading-none text-g400"
      >
        +
      </span>

      <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-[clamp(20px,4vw,64px)] py-16 lg:grid-cols-4">
        {values.map((v, i) =>
          i < 3 ? (
            <div
              key={i}
              data-cell
              data-value={v}
              className={cn(
                'border-white/[0.12] font-mono text-xs tracking-[0.05em] text-g700',
                i % 2 === 1 && 'max-lg:border-l max-lg:pl-6',
                i >= 2 && 'max-lg:border-t max-lg:pt-8',
                i > 0 && 'lg:border-l lg:pl-6',
              )}
            >
              {v}
            </div>
          ) : (
            <div
              key={i}
              className={cn(
                'border-white/[0.12] font-mono text-xs tracking-[0.05em] text-g700',
                'max-lg:border-l max-lg:pl-6 max-lg:border-t max-lg:pt-8 lg:border-l lg:pl-6',
              )}
            >
              <span data-cell data-value={statusText} className={cn(statusResolved && 'hidden')}>
                {statusText}
              </span>
              {statusResolved && (
                <span>
                  STATUS:{' '}
                  {model ? (
                    <>
                      {model.toUpperCase()} BRIEF{' '}
                      <span style={BLINK} className="text-white">
                        DETECTED
                      </span>
                    </>
                  ) : (
                    <>
                      <span style={BLINK} className="text-white">
                        ACCEPTING
                      </span>{' '}
                      BRIEFS
                    </>
                  )}
                </span>
              )}
            </div>
          ),
        )}
      </div>
    </section>
  )
}

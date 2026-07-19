import { useRef } from 'react'
import PageLabel from '@/sections/about/PageLabel'
import { gsap, useGSAP } from '@/sections/about/scroll'
import { prefersReducedMotion } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface ManifestoLine {
  text: string
  hollow?: boolean
  /** word that carries the 4px blue underline bar */
  accent?: string
}

const LINES: ManifestoLine[] = [
  { text: 'MOTION IS NOT DECORATION.' },
  { text: 'IT IS INFORMATION WITH VELOCITY.', hollow: true, accent: 'VELOCITY.' },
  { text: 'WE SHIP INTERFACES THAT REACT' },
  { text: 'BEFORE THE USER ASKS.' },
]

/**
 * about.md S2 — four huge statement lines with a word-level scrub reveal
 * (opacity 0.12 → 1 per word, top 85% → top 35%). The VELOCITY bar draws
 * once line 2 completes.
 */
export default function Manifesto() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root || prefersReducedMotion()) return
      const lines = gsap.utils.toArray<HTMLElement>('[data-line]', root)
      lines.forEach((line) => {
        const words = line.querySelectorAll('[data-word]')
        const bar = line.querySelector('[data-bar]')
        const tl = gsap.timeline({
          scrollTrigger: { trigger: line, start: 'top 85%', end: 'top 35%', scrub: true },
        })
        tl.fromTo(words, { opacity: 0.12 }, { opacity: 1, ease: 'none', stagger: 0.05, duration: 1 })
        if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 0.35 })
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} className="py-[140px]">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-[clamp(20px,4vw,64px)] md:grid-cols-[220px_1fr]">
        <div>
          <PageLabel text="MANIFESTO — 01.1" />
        </div>
        <div className="max-w-[1100px] space-y-2">
          {LINES.map((line) => (
            <p
              key={line.text}
              data-line
              className={cn(
                'font-display text-[clamp(2.2rem,5.5vw,5.5rem)] uppercase leading-[1.05]',
                line.hollow ? 'text-outline' : 'text-white',
              )}
            >
              {line.text.split(' ').map((word, wi, arr) => (
                <span key={wi}>
                  <span data-word className="relative inline-block">
                    {word}
                    {line.accent === word && (
                      <span
                        data-bar
                        aria-hidden="true"
                        className="absolute -bottom-[0.04em] left-0 h-1 w-full origin-left scale-x-0 bg-kblue"
                      />
                    )}
                  </span>
                  {wi < arr.length - 1 ? ' ' : ''}
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

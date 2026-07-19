import { useRef } from 'react'
import PageLabel from '@/sections/about/PageLabel'
import { gsap, useGSAP } from '@/sections/about/scroll'
import { prefersReducedMotion } from '@/lib/motion'

const PRINCIPLES = [
  {
    id: 'P.01',
    title: 'PRECISION',
    desc: 'Every easing curve is tuned by hand. A 50ms error is a bug, not a vibe.',
  },
  {
    id: 'P.02',
    title: 'VELOCITY',
    desc: "We prototype in hours, not weeks. Motion that can't ship is theatre.",
  },
  {
    id: 'P.03',
    title: 'RESTRAINT',
    desc: "Black, white, one accent. If an effect doesn't earn its frame budget, it dies.",
  },
]

/**
 * about.md S4 — three hairline rows (index | title | description). Rows slide
 * in from the left; hover shifts the row +24px, title goes blue, index gains
 * a 6px blue square.
 */
export default function Principles() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root || prefersReducedMotion()) return
      const rowsWrap = root.querySelector('[data-rows]')
      const rows = gsap.utils.toArray<HTMLElement>('[data-row]', root)
      gsap.fromTo(
        rows,
        { x: -48, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power4.out',
          stagger: 0.12,
          scrollTrigger: { trigger: rowsWrap, start: 'top 80%', once: true },
        },
      )
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} className="py-[clamp(96px,14vh,160px)]">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,4vw,64px)]">
        <PageLabel text="OPERATING PRINCIPLES — 01.2" />
      </div>
      <div data-rows className="mt-16 border-t border-white/[0.12]">
        {PRINCIPLES.map((p) => (
          <div key={p.id} data-row className="group border-b border-white/[0.12]">
            <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-[clamp(20px,4vw,64px)] py-10 transition-[padding-left] duration-350 ease-out-cubic group-hover:pl-[calc(clamp(20px,4vw,64px)+24px)] md:grid md:grid-cols-[110px_1fr_40ch] md:items-baseline md:gap-8">
              <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.05em] text-g700">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 shrink-0 bg-kblue opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                {p.id}
              </p>
              <h3 className="font-display text-[clamp(2rem,5vw,4.5rem)] uppercase leading-[0.95] text-white transition-colors duration-300 group-hover:text-kblue">
                {p.title}
              </h3>
              <p className="max-w-[40ch] font-sans text-sm leading-[1.6] text-g800">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

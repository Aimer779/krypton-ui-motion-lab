import { useRef } from 'react'
import { gsap, useGSAP } from '@/sections/about/scroll'
import { SOCIALS } from '@/lib/nav'
import { prefersReducedMotion } from '@/lib/motion'

/**
 * contact.md S2-right — studio info blocks: new business mail, address,
 * socials (cascade x-shift on group hover), office hours.
 */
export default function InfoColumn() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root || prefersReducedMotion()) return
      const blocks = gsap.utils.toArray<HTMLElement>('[data-info-block]', root)
      gsap.fromTo(
        blocks,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power4.out',
          stagger: 0.08,
          scrollTrigger: { trigger: root, start: 'top 80%', once: true },
        },
      )
    },
    { scope: rootRef },
  )

  return (
    <aside ref={rootRef}>
      <div data-info-block className="border-t border-white/[0.12] py-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-g700">New business</p>
        <a
          href="mailto:hello@krypton.ui"
          className="group/mail relative mt-3 inline-block font-sans text-xl font-bold text-white transition-colors duration-200 hover:text-kblue"
        >
          hello@krypton.ui
          <span
            aria-hidden="true"
            className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-kblue transition-transform duration-300 ease-out group-hover/mail:scale-x-100"
          />
        </a>
      </div>

      <div data-info-block className="border-t border-white/[0.12] py-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-g700">Studio</p>
        <p className="mt-3 font-sans text-sm leading-[1.7] text-g800">
          54 WASHBURN AVE, FLOOR 3
          <br />
          BROOKLYN, NY 11211
        </p>
      </div>

      <div data-info-block className="border-t border-white/[0.12] py-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-g700">Socials</p>
        <div className="group/soc mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {SOCIALS.map((s, i) => (
            <a
              key={s}
              href="#"
              onClick={(e) => e.preventDefault()}
              style={{ transitionDelay: `${i * 40}ms` }}
              className="font-sans text-[13px] font-medium text-g800 transition-all duration-200 hover:-translate-y-0.5 hover:text-kblue group-hover/soc:translate-x-1"
            >
              {s}
            </a>
          ))}
        </div>
      </div>

      <div data-info-block className="border-y border-white/[0.12] py-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-g700">Office hours</p>
        <p className="mt-3 font-mono text-[11px] tracking-[0.05em] text-g700">
          MON–FRI / 10:00–19:00 EST
        </p>
      </div>
    </aside>
  )
}

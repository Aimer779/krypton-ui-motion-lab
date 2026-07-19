import { useRef } from 'react'
import PageLabel from '@/sections/about/PageLabel'
import LandingHeroFrame from '@/components/LandingHeroFrame'
import { gsap, useGSAP } from '@/sections/about/scroll'
import { prefersReducedMotion } from '@/lib/motion'

const READOUT = 'RESPONSE TIME < 48H / NEW BUSINESS ONLY'

/**
 * contact.md S1 — 90dvh hero, solid / hollow headline, mono readout that
 * types in char-by-char (0.02s stagger, delay 0.5s).
 */
export default function ContactHero() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root || prefersReducedMotion()) return
      const lines = gsap.utils.toArray<HTMLElement>('[data-hero-line]', root)
      const chars = gsap.utils.toArray<HTMLElement>('[data-char]', root)
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.fromTo(
        lines,
        { clipPath: 'inset(0 0 100% 0)', y: 40 },
        { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 0.8, stagger: 0.12 },
        0,
      )
      tl.fromTo(chars, { opacity: 0 }, { opacity: 1, duration: 0.01, stagger: 0.02, ease: 'none' }, 0.5)
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden md:min-h-[82dvh]"
    >
      <LandingHeroFrame
        number="05"
        status="CHANNEL OPEN / NEW BUSINESS"
        coordinate="RESPONSE WINDOW / < 48H"
        signal={
          <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white/[0.18]">
            <span className="absolute inset-4 rounded-full border border-white/[0.12]" />
            <span className="absolute h-px w-full bg-kblue/60" />
            <span className="absolute h-full w-px bg-kblue/60" />
            <span className="h-2 w-2 rotate-45 bg-kblue" />
          </div>
        }
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,64px)] pb-16 md:pb-20">
        <PageLabel text="CONTACT US — 05" />
        <div className="mt-12 flex flex-wrap items-end justify-between gap-x-24 gap-y-10">
          <h1 className="font-display text-[clamp(3.5rem,12vw,13rem)] uppercase leading-[0.86] tracking-[-0.01em] text-white">
            <span data-hero-line className="block">
              LET'S MAKE
            </span>
            <span
              data-hero-line
              className="block text-transparent [-webkit-text-stroke:1.5px_#ffffff] lg:[-webkit-text-stroke-width:2px]"
            >
              IT MOVE
            </span>
          </h1>
          <p
            className="max-w-[32ch] self-center text-right font-mono text-[10px] leading-[1.9] tracking-[0.05em] text-g700 lg:text-[11px]"
            aria-label={READOUT}
          >
            {READOUT.split('').map((c, i) => (
              <span key={i} data-char aria-hidden="true">
                {c}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import PageLabel from '@/sections/about/PageLabel'
import LandingHeroFrame from '@/components/LandingHeroFrame'
import { gsap, useGSAP } from '@/sections/about/scroll'
import { prefersReducedMotion } from '@/lib/motion'

/**
 * about.md S1 — full-viewport hero. Bottom-left two-line headline (solid /
 * hollow), intro paragraph right, mono readout bottom-right, studio backdrop
 * at 14% with a hard bottom cut. Clip-reveal on load, parallax on scroll.
 */
export default function AboutHero() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return
      const bg = root.querySelector('[data-hero-bg]')
      const lines = gsap.utils.toArray<HTMLElement>('[data-hero-line]', root)
      const para = root.querySelector('[data-hero-para]')
      const readout = root.querySelector('[data-hero-readout]')
      const h1 = root.querySelector('[data-hero-h1]')

      if (prefersReducedMotion()) {
        if (bg) gsap.set(bg, { opacity: 0.14 })
        return
      }

      // load
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.fromTo(
        lines,
        { clipPath: 'inset(0 0 100% 0)', y: 40 },
        { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 0.8, stagger: 0.12 },
        0,
      )
      if (bg) tl.fromTo(bg, { opacity: 0 }, { opacity: 0.14, duration: 1.2, ease: 'power2.out' }, 0)
      if (para) tl.fromTo(para, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7 }, 0.4)
      if (readout) tl.fromTo(readout, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.6)

      // scroll parallax across the first viewport
      if (h1)
        gsap.to(h1, {
          y: -80,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.5 },
        })
      if (bg)
        gsap.fromTo(
          bg,
          { y: 0 },
          {
            y: 60,
            ease: 'none',
            scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.5 },
          },
        )
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden md:min-h-[82dvh]"
    >
      {/* faint backdrop, hard cut at the section edge */}
      <div aria-hidden="true" className="absolute -inset-y-16 inset-x-0">
        <img
          data-hero-bg
          src="/about-studio.jpg"
          alt=""
          className="h-full w-full object-cover opacity-0"
        />
      </div>

      <LandingHeroFrame
        number="01"
        status="INDEPENDENT MOTION LAB / BROOKLYN"
        coordinate="40.6782° N / 73.9442° W"
        signal={
          <div className="w-44 border border-white/[0.16] bg-black/60 p-3 backdrop-blur-sm">
            <div className="mb-8 flex items-center justify-between font-mono text-[9px] tracking-[0.12em] text-g700">
              <span>STUDIO FEED</span>
              <span className="text-kblue">LIVE</span>
            </div>
            <div className="flex items-end justify-between">
              <span className="font-display text-4xl leading-none text-white">BK</span>
              <span className="text-lg leading-none text-kblue">+</span>
            </div>
          </div>
        }
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,64px)] pb-16 md:pb-20">
        <PageLabel text="ABOUT US — 01" />
        <div className="mt-12 flex flex-wrap items-end justify-between gap-x-24 gap-y-10">
          <h1
            data-hero-h1
            className="font-display text-[clamp(3.5rem,12vw,13rem)] uppercase leading-[0.86] tracking-[-0.01em] text-white will-change-transform"
          >
            <span data-hero-line className="block">
              WE BUILD
            </span>
            <span
              data-hero-line
              className="block text-transparent [-webkit-text-stroke:1.5px_#ffffff] lg:[-webkit-text-stroke-width:2px]"
            >
              MOTION
            </span>
          </h1>
          <p
            data-hero-para
            className="max-w-[38ch] self-center font-sans text-base leading-[1.6] text-g800"
          >
            KRYPTON UI is an independent motion laboratory in Brooklyn. We turn interfaces into
            instruments — typography that breathes, systems that react, pixels with mass.
          </p>
        </div>
      </div>

      <p
        data-hero-readout
        className="absolute bottom-10 right-[clamp(20px,4vw,64px)] z-10 font-mono text-[11px] tracking-[0.05em] text-g700"
      >
        EST. 2019 — BROOKLYN, NY
      </p>
    </section>
  )
}

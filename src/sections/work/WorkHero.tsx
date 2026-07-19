import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageLabel from '@/sections/work/PageLabel'
import LandingHeroFrame from '@/components/LandingHeroFrame'
import { prefersReducedMotion } from '@/lib/motion'

gsap.registerPlugin(ScrollTrigger)

/**
 * S1 Hero — 100dvh (minus the Layout's TopBar offset), bottom-left content.
 * Line 1 solid / line 2 hollow. Load: clip-reveal lines (0.8s power4.out,
 * stagger 0.12s). Scroll: headline parallax −60px over the first 100vh.
 */
export default function WorkHero() {
  const rootRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)
  const readoutRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = [line1Ref.current, line2Ref.current].filter(
        (el): el is HTMLSpanElement => el !== null,
      )

      if (prefersReducedMotion()) {
        gsap.set(lines, { clipPath: 'inset(0 0 0% 0)' })
        gsap.set([labelRef.current, readoutRef.current], { opacity: 1, y: 0 })
        return
      }

      const tl = gsap.timeline({ delay: 0.15 })
      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power4.out' },
        0,
      )
      tl.fromTo(
        lines,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'power4.out', stagger: 0.12 },
        0.1,
      )
      tl.fromTo(
        readoutRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power4.out' },
        0.5,
      )

      /* headline parallax −60px over the first 100vh */
      gsap.to(headlineRef.current, {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden md:min-h-[82dvh]"
    >
      <LandingHeroFrame
        number="02"
        status="SELECTED OUTPUT / 2019—2025"
        coordinate="X 02.19 / Y 25.06"
        signal={
          <div className="relative h-28 w-44 overflow-hidden border border-white/[0.18] bg-g100">
            <img
              src="/work-kinetic.jpg"
              alt=""
              className="h-full w-full object-cover grayscale opacity-65"
            />
            <span className="absolute inset-x-0 bottom-0 bg-black/80 px-2 py-1.5 font-mono text-[9px] tracking-[0.12em] text-white">
              CASE SIGNAL / 01
            </span>
          </div>
        }
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,64px)] pb-16 md:pb-20">
        <div ref={labelRef}>
          <PageLabel text="OUR WORK — 02" />
        </div>

        <div className="relative mt-10">
          <h1
            ref={headlineRef}
            className="font-display text-[clamp(3.5rem,12vw,13rem)] uppercase leading-[0.86] tracking-[-0.01em]"
          >
            <span ref={line1Ref} className="block text-white">
              SELECTED
            </span>
            <span ref={line2Ref} className="text-outline-thick block">
              PROJECTS
            </span>
          </h1>

          <div
            ref={readoutRef}
            className="mt-8 font-mono text-[11px] uppercase tracking-[0.05em] text-g700 md:absolute md:bottom-2 md:right-0 md:mt-0 md:text-right"
          >
            <p>INDEX 2019—2025</p>
            <p className="mt-1">06 CASES SHOWN</p>
          </div>
        </div>
      </div>
    </section>
  )
}

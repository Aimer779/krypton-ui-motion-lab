import { useRef } from 'react'
import { useNavigate } from 'react-router'
import CapsuleButton from '@/components/CapsuleButton'
import { gsap, ScrollTrigger, useGSAP } from '@/sections/about/scroll'
import { prefersReducedMotion } from '@/lib/motion'

const WORDS = ['KRYPTON', 'UI', '—', 'DESIGN', 'IN', 'MOTION', '—']

/** one phrase repetition, alternating solid / hollow words */
function Segment() {
  return (
    <>
      {WORDS.map((w, i) => (
        <span key={i} className={i % 2 === 0 ? 'text-white' : 'text-outline'}>
          {w}
          {'\u00A0'}
        </span>
      ))}
    </>
  )
}

/**
 * about.md S6 — infinite marquee band (20s/loop, scroll-velocity timeScale
 * with 0.95 decay, echoes FLOW) + hollow CTA headline that fills white on
 * hover, with a capsule button to /contact.
 */
export default function MarqueeCTA() {
  const rootRef = useRef<HTMLElement>(null)
  const navigate = useNavigate()

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return
      const track = root.querySelector('[data-track]')
      const cta = root.querySelector('[data-cta]')

      let st: ScrollTrigger | undefined
      const state = { v: 0 }
      const tick = () => {
        state.v *= 0.95
        if (Math.abs(state.v) < 0.001) state.v = 0
        tw?.timeScale(1 + state.v)
      }

      let tw: gsap.core.Tween | undefined
      if (!prefersReducedMotion() && track) {
        tw = gsap.to(track, { xPercent: -50, ease: 'none', duration: 20, repeat: -1 })
        st = ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            state.v = gsap.utils.clamp(-2, 2, self.getVelocity() / 1500)
          },
        })
        gsap.ticker.add(tick)

        // CTA entrance
        const words = gsap.utils.toArray<HTMLElement>('[data-cta-word]', root)
        gsap.fromTo(
          words,
          { clipPath: 'inset(0 0 100% 0)', y: 24 },
          {
            clipPath: 'inset(0 0 0% 0)',
            y: 0,
            duration: 0.8,
            ease: 'power4.out',
            stagger: 0.1,
            scrollTrigger: { trigger: cta, start: 'top 80%', once: true },
          },
        )
        gsap.fromTo(
          '[data-cta-btn]',
          { scale: 0.9 },
          {
            scale: 1,
            duration: 0.5,
            ease: 'power4.out',
            delay: 0.3,
            scrollTrigger: { trigger: cta, start: 'top 80%', once: true },
          },
        )
      }

      return () => {
        st?.kill()
        tw?.kill()
        gsap.ticker.remove(tick)
      }
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef}>
      {/* marquee band */}
      <div aria-hidden="true" className="overflow-hidden border-y border-white/[0.12] py-7">
        <div
          data-track
          className="inline-block whitespace-nowrap font-display text-[48px] uppercase leading-none will-change-transform"
        >
          <span className="inline-block">
            {Array.from({ length: 6 }, (_, i) => (
              <Segment key={i} />
            ))}
          </span>
          <span className="inline-block">
            {Array.from({ length: 6 }, (_, i) => (
              <Segment key={i} />
            ))}
          </span>
        </div>
      </div>

      {/* CTA */}
      <div
        data-cta
        className="flex flex-col items-center gap-12 px-[clamp(20px,4vw,64px)] py-[140px] text-center"
      >
        <h2 className="group cursor-pointer select-none font-display text-[8vw] uppercase leading-[0.95]">
          {['WANT', 'TO', 'MOVE', 'WITH', 'US?'].map((w, i, arr) => (
            <span
              key={i}
              data-cta-word
              className="inline-block text-outline transition-colors duration-500 group-hover:text-white"
            >
              {w}
              {i < arr.length - 1 ? '\u00A0' : ''}
            </span>
          ))}
        </h2>
        <div data-cta-btn>
          <CapsuleButton arrow onClick={() => navigate('/contact')} ariaLabel="Start a project">
            START A PROJECT
          </CapsuleButton>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CapsuleButton from '@/components/CapsuleButton'
import PageLabel from '@/sections/work/PageLabel'
import { prefersReducedMotion } from '@/lib/motion'

gsap.registerPlugin(ScrollTrigger)

const AWARDS: { org: string; detail: string }[] = [
  { org: 'AWWWARDS', detail: 'SITE OF THE DAY ×3' },
  { org: 'FWA', detail: 'FWA OF THE DAY' },
  { org: 'CSSDA', detail: 'WEBSITE OF THE YEAR NOMINEE' },
  { org: 'THE WEBBY AWARDS', detail: 'TECHNICAL ACHIEVEMENT' },
]

/**
 * S4 Recognition + CTA — award rows slide x −32→0 (stagger 0.08s at 80%),
 * hover pads-left +16px and turns white. CTA words clip-reveal; "07" counts
 * 00→07 (snap 1, 0.8s) when scrolled into view.
 */
export default function Recognition() {
  const rootRef = useRef<HTMLElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const ctx = gsap.context(() => {
      const awardRows = gsap.utils.toArray<HTMLElement>('[data-award-row]')
      const words = gsap.utils.toArray<HTMLElement>('[data-cta-word]')
      const counter = { value: 0 }

      if (prefersReducedMotion()) {
        gsap.set(awardRows, { x: 0, opacity: 1 })
        gsap.set(words, { clipPath: 'inset(0 0 0% 0)' })
        gsap.set('[data-cta-button]', { opacity: 1, y: 0 })
        if (countRef.current) countRef.current.textContent = '07'
        return
      }

      gsap.fromTo(
        awardRows,
        { x: -32, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power4.out',
          stagger: 0.08,
          scrollTrigger: { trigger: '[data-awards]', start: 'top 80%', once: true },
        },
      )

      gsap.fromTo(
        words,
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.8,
          ease: 'power4.out',
          stagger: 0.1,
          scrollTrigger: { trigger: '[data-cta]', start: 'top 80%', once: true },
        },
      )

      /* 00→07, snap 1, 0.8s when scrolled into view */
      gsap.to(counter, {
        value: 7,
        duration: 0.8,
        ease: 'power2.out',
        snap: { value: 1 },
        onUpdate: () => {
          if (countRef.current) {
            countRef.current.textContent = String(Math.round(counter.value)).padStart(2, '0')
          }
        },
        scrollTrigger: { trigger: '[data-cta]', start: 'top 80%', once: true },
      })

      gsap.fromTo(
        '[data-cta-button]',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power4.out',
          scrollTrigger: { trigger: '[data-cta]', start: 'top 75%', once: true },
        },
      )
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={rootRef} className="py-[clamp(96px,14vh,160px)]">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,4vw,64px)]">
        <PageLabel text="RECOGNITION — 02.1" />

        {/* award rows */}
        <div data-awards className="mt-12">
          {AWARDS.map((award) => (
            <div key={award.org} data-award-row className="border-t border-white/[0.12] last:border-b">
              <div className="flex items-baseline justify-between gap-4 py-6 font-mono text-xs uppercase tracking-[0.05em] text-g700 transition-all duration-300 hover:pl-4 hover:text-white">
                <span>{award.org}</span>
                <span className="text-right">{award.detail}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div data-cta className="mt-[clamp(72px,12vh,128px)] text-center">
          <h2 className="font-display text-[7vw] uppercase leading-[0.9] tracking-[-0.01em] text-white">
            <span data-cta-word className="inline-block">
              YOUR
            </span>{' '}
            <span data-cta-word className="inline-block">
              PROJECT
            </span>{' '}
            <span data-cta-word className="inline-block">
              COULD
            </span>{' '}
            <span data-cta-word className="inline-block">
              BE
            </span>{' '}
            <span data-cta-word className="inline-block text-kblue">
              <span ref={countRef}>00</span>
            </span>
          </h2>
          <div data-cta-button className="mt-12 flex justify-center">
            <CapsuleButton arrow onClick={() => navigate('/contact')}>
              START A PROJECT
            </CapsuleButton>
          </div>
        </div>
      </div>
    </section>
  )
}

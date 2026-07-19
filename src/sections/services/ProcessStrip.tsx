import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COLORS, PageLabel, antonStyle, groteskStyle, monoStyle } from './ui';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { id: 'P1', title: 'DISCOVER', desc: 'Interrogate the brand until it confesses its velocity.' },
  { id: 'P2', title: 'PROTOTYPE', desc: 'Motion first, in code, within 48 hours.' },
  { id: 'P3', title: 'ANIMATE', desc: 'Choreograph every state change; kill anything decorative.' },
  { id: 'P4', title: 'SHIP', desc: 'Budget-checked, 60fps, reduced-motion variant included.' },
];

/* keeps the track's first card aligned with the page container's left edge */
const TRACK_PAD_LEFT =
  'max(clamp(20px, 4vw, 64px), calc((100vw - 1440px) / 2 + clamp(20px, 4vw, 64px)))';

/**
 * S3 — Process strip: 200vh ScrollTrigger pin driving a horizontal track of 4
 * 60vw cards, progress hairline, per-card numeral hollow→solid on center cross.
 */
export default function ProcessStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(1);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2}`, // 200vh pinned scroll
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        track,
        {
          x: () => -(track.scrollWidth - window.innerWidth),
          ease: 'none',
        },
        0,
      );

      if (progressRef.current) {
        tl.fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none' },
          0,
        );
      }

      /* numeral rotate/fill + phase label as each card crosses viewport center */
      const cards = gsap.utils.toArray<HTMLElement>('.svc-step-card');
      cards.forEach((card, i) => {
        const numeral = card.querySelector('.svc-step-num');
        ScrollTrigger.create({
          trigger: card,
          containerAnimation: tl,
          start: 'center center',
          end: 'max',
          toggleClass: numeral ? { targets: numeral, className: 'is-live' } : undefined,
          onEnter: () => setPhase(i + 1),
          onLeaveBack: () => setPhase(Math.max(1, i)),
        });
      });

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[100dvh] overflow-hidden bg-black">
      <div className="absolute inset-x-0 top-0 z-10 pt-24">
        <div className="mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,64px)]">
          <PageLabel>PROCESS — 03.2</PageLabel>
        </div>
      </div>

      <div className="flex h-full items-center">
        <div
          ref={trackRef}
          className="flex items-center gap-6 will-change-transform"
          style={{ paddingLeft: TRACK_PAD_LEFT }}
        >
          {STEPS.map((step, i) => (
            <div key={step.id} className="svc-step-card w-[60vw] shrink-0">
              <div
                aria-hidden
                style={antonStyle}
                className="svc-step-num select-none text-[12vw] uppercase leading-[0.86]"
              >
                0{i + 1}
              </div>
              <p
                style={{ ...monoStyle, color: COLORS.g600 }}
                className="mt-6 text-[11px] uppercase tracking-[0.3em]"
              >
                {step.id}
              </p>
              <h3 style={antonStyle} className="mt-2 text-[3rem] uppercase leading-[0.9]">
                {step.title}
              </h3>
              <p
                style={{ ...groteskStyle, color: COLORS.g800 }}
                className="mt-3 max-w-[40ch] text-[14px] leading-[1.6]"
              >
                {step.desc}
              </p>
            </div>
          ))}
          {/* end spacer so the last card travels past viewport center */}
          <div aria-hidden className="w-[30vw] shrink-0" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 pb-12">
        <div className="mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,64px)]">
          <p style={{ ...monoStyle, color: COLORS.g700 }} className="mb-3 text-[11px] tracking-[0.05em]">
            PHASE 0{phase} / 04
          </p>
          <div className="relative h-px w-full" style={{ background: COLORS.g300 }}>
            <div
              ref={progressRef}
              className="absolute inset-0 origin-left bg-white"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

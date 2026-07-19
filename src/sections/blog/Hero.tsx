import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LandingHeroFrame from '@/components/LandingHeroFrame';
import { COLORS, EASE, PageLabel, antonStyle, monoStyle } from './ui';

/** S1 — Blog hero: 100dvh, bottom-left, FIELD / NOTES, parallax -60px. */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden md:min-h-[82dvh]"
    >
      <LandingHeroFrame
        number="04"
        status="FIELD NOTES / UPDATED WHEN IT MOVES"
        coordinate="ISSUE 04 / SIGNAL ACTIVE"
        signal={
          <div className="relative h-28 w-44 overflow-hidden border border-white/[0.18] bg-g100">
            <img
              src="/blog-scan.jpg"
              alt=""
              className="h-full w-full object-cover grayscale opacity-65"
            />
            <span className="absolute inset-x-0 bottom-0 bg-black/80 px-2 py-1.5 font-mono text-[9px] tracking-[0.12em] text-white">
              LATEST DISPATCH
            </span>
          </div>
        }
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,64px)] pb-16 md:pb-20">
        <div className="mb-8">
          <PageLabel>BLOG — 04</PageLabel>
        </div>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.h1
            style={{ ...antonStyle, y, lineHeight: 0.86, letterSpacing: '-0.01em' }}
            className="text-[clamp(3.5rem,12vw,13rem)] uppercase"
          >
            <motion.span
              className="block"
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0% 0)' }}
              transition={{ duration: 0.8, ease: EASE, delay: 0 }}
            >
              FIELD
            </motion.span>
            <motion.span
              className="blg-hollow block"
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0% 0)' }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.12 }}
            >
              NOTES
            </motion.span>
          </motion.h1>
          <p
            style={{ ...monoStyle, color: COLORS.g700 }}
            className="shrink-0 pb-2 text-[11px] tracking-[0.05em]"
          >
            DISPATCHES FROM THE LAB / UPDATED WHEN IT MOVES
          </p>
        </div>
      </div>
    </section>
  );
}

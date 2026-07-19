import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LandingHeroFrame from '@/components/LandingHeroFrame';
import { COLORS, EASE, FONT, PageLabel, antonStyle, monoStyle } from './ui';

const READOUT = '05 CAPABILITIES / 04 PHASES / 03 MODELS';

/** S1 — Services hero: 100dvh, bottom-left headline, typed readout, SCROLL indicator. */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  /* headline parallax -60px over first 100vh */
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);

  /* readout types in char-by-char, 0.02s per char, 0.5s delay */
  const [typed, setTyped] = useState('');
  useEffect(() => {
    let i = 0;
    let iv: ReturnType<typeof setInterval> | undefined;
    const t0 = setTimeout(() => {
      iv = setInterval(() => {
        i += 1;
        setTyped(READOUT.slice(0, i));
        if (i >= READOUT.length && iv) clearInterval(iv);
      }, 20);
    }, 500);
    return () => {
      clearTimeout(t0);
      if (iv) clearInterval(iv);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden md:min-h-[82dvh]"
    >
      <LandingHeroFrame
        number="03"
        status="SYSTEMS / MOTION / PROTOTYPES"
        coordinate="05 CAPABILITIES / 04 PHASES"
        signal={
          <div className="w-48 border-l border-kblue pl-4">
            {['DIRECTION', 'PROTOTYPING', 'SYSTEMS'].map((item, index) => (
              <div
                key={item}
                className="flex items-center justify-between border-b border-white/[0.14] py-2 font-mono text-[9px] tracking-[0.12em] text-g700"
              >
                <span>{item}</span>
                <span className={index === 0 ? 'text-kblue' : 'text-white'}>0{index + 1}</span>
              </div>
            ))}
          </div>
        }
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,64px)] pb-16 md:pb-20">
        <div className="mb-8">
          <PageLabel>SERVICES — 03</PageLabel>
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
              WHAT WE
            </motion.span>
            <motion.span
              className="svc-hollow block"
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0% 0)' }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.12 }}
            >
              DELIVER
            </motion.span>
          </motion.h1>
          <p
            style={{ ...monoStyle, color: COLORS.g700 }}
            className="shrink-0 pb-2 text-[11px] tracking-[0.05em]"
            aria-label={READOUT}
          >
            {typed}
            <span aria-hidden className="opacity-0">{READOUT.slice(typed.length)}</span>
          </p>
        </div>
      </div>

      {/* Bottom-center SCROLL indicator */}
      <div className="pointer-events-none absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2">
        <span
          style={{ ...monoStyle, color: COLORS.g600, fontFamily: FONT.mono }}
          className="text-[10px] uppercase tracking-[0.3em]"
        >
          SCROLL
        </span>
        <motion.span
          aria-hidden
          className="block h-6 w-px origin-top bg-white"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </section>
  );
}

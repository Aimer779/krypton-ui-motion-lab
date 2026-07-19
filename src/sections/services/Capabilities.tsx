import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { COLORS, EASE, FONT, PageLabel, TagCapsule, antonStyle, groteskStyle, monoStyle } from './ui';

type Capability = {
  title: string;
  description: string;
  tags: string[];
};

const CAPABILITIES: Capability[] = [
  {
    title: 'MOTION SYSTEMS',
    description:
      'Designing reusable animation languages: easings, durations, choreographies documented like a type scale.',
    tags: ['EASING TOKENS', 'CHOREOGRAPHY', 'DOCS'],
  },
  {
    title: 'CREATIVE DEVELOPMENT',
    description:
      'Production React/Canvas builds that hold 60fps on mid-tier phones.',
    tags: ['REACT', 'GSAP', 'CANVAS 2D'],
  },
  {
    title: 'INTERACTION DESIGN',
    description:
      'Cursor physics, scroll narratives, hover states with intent.',
    tags: ['PROTOTYPING', 'MICRO-INTERACTIONS', 'SCROLLTELLING'],
  },
  {
    title: 'WEBGL & SHADERS',
    description:
      'Displacement, dithering, chromatic aberration — one hero shader per project, never a stack.',
    tags: ['GLSL', 'THREE.JS', 'POST-FX'],
  },
  {
    title: 'BRAND KINETICS',
    description:
      'Logos and wordmarks engineered to move from day one.',
    tags: ['KINETIC ID', 'TYPE IN MOTION', 'SPRITES'],
  },
];

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const bodyVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
};

const bodyChildVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

/** S2 — Capability accordion. One open at a time, height 0→auto, header hover invert. */
export default function Capabilities() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="py-[clamp(96px,14vh,160px)]">
      <div className="mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,64px)]">
        <div className="mb-12">
          <PageLabel>CAPABILITIES — 03.1</PageLabel>
        </div>

        <motion.ul
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -20% 0px' }}
          className="border-b"
          style={{ borderColor: COLORS.hairline }}
        >
          {CAPABILITIES.map((cap, i) => {
            const open = openIndex === i;
            return (
              <motion.li
                key={cap.title}
                variants={itemVariants}
                className="border-t"
                style={{ borderColor: COLORS.hairline }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  aria-expanded={open}
                  className="group flex w-full cursor-pointer items-center gap-6 px-2 py-6 text-left transition-colors svc-t250 hover:bg-white md:px-4"
                >
                  <span
                    style={{ ...monoStyle, color: COLORS.g700 }}
                    className="w-8 shrink-0 text-[12px] transition-colors svc-t250 group-hover:text-black"
                  >
                    0{i + 1}
                  </span>
                  <span
                    style={antonStyle}
                    className="flex-1 text-[clamp(2rem,5vw,4.5rem)] uppercase leading-[0.9] text-white transition-colors svc-t250 group-hover:text-black"
                  >
                    {cap.title}
                  </span>
                  <span
                    aria-hidden
                    className="relative block h-6 w-6 shrink-0 transition-transform duration-300"
                    style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
                  >
                    <span className="absolute left-1/2 top-1/2 h-[2px] w-5 -translate-x-1/2 -translate-y-1/2 bg-white transition-colors svc-t250 group-hover:bg-black" />
                    <span className="absolute left-1/2 top-1/2 h-5 w-[2px] -translate-x-1/2 -translate-y-1/2 bg-white transition-colors svc-t250 group-hover:bg-black" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        variants={bodyVariants}
                        initial="hidden"
                        animate="show"
                        className="flex flex-col gap-8 px-2 pb-10 pt-2 md:flex-row md:items-end md:justify-between md:px-4 md:pl-16"
                      >
                        <div className="max-w-[56ch]">
                          <motion.p
                            variants={bodyChildVariants}
                            style={{ ...groteskStyle, color: COLORS.g800 }}
                            className="text-[15px] leading-[1.6]"
                          >
                            {cap.description}
                          </motion.p>
                          <motion.div variants={bodyChildVariants} className="mt-6 flex flex-wrap gap-2">
                            {cap.tags.map((tag) => (
                              <TagCapsule key={tag}>{tag}</TagCapsule>
                            ))}
                          </motion.div>
                        </div>
                        <motion.span
                          aria-hidden
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, ease: EASE }}
                          style={{ ...antonStyle, color: COLORS.g100, fontFamily: FONT.anton }}
                          className="hidden select-none text-[10vw] leading-[0.8] md:block"
                        >
                          0{i + 1}
                        </motion.span>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}

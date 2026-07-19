import { motion } from 'framer-motion';
import { CapsuleButton, COLORS, EASE, PageLabel, antonStyle, monoStyle } from './ui';
import { TAGS } from './posts';

const ALL = 'ALL';

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: EASE } },
};

type Props = {
  activeTag: string;
  onChange: (tag: string) => void;
};

/** S5 — Tag index (filters archive grid) + CTA. */
export default function TagIndex({ activeTag, onChange }: Props) {
  return (
    <section className="py-[clamp(96px,14vh,160px)]">
      <div className="mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,64px)]">
        <div className="mb-10">
          <PageLabel>INDEX — 04.3</PageLabel>
        </div>

        <motion.div
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -20% 0px' }}
          className="flex flex-wrap gap-3"
        >
          {[ALL, ...TAGS].map((tag) => {
            const active = activeTag === tag;
            return (
              <motion.button
                key={tag}
                variants={tagVariants}
                type="button"
                onClick={() => onChange(tag)}
                aria-pressed={active}
                style={{ ...monoStyle, borderColor: active ? '#ffffff' : COLORS.g400 }}
                className={`relative cursor-pointer rounded-full border px-[14px] py-[5px] text-[10px] uppercase tracking-[0.05em] transition-colors blg-t250 ${
                  active ? 'text-black' : 'text-[#999999] hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="blg-tag-active"
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                )}
                <span className="relative z-10">{tag}</span>
              </motion.button>
            );
          })}
        </motion.div>

        <div className="mt-32 flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ duration: 0.9, ease: EASE }}
            style={{ ...antonStyle, lineHeight: 0.9 }}
            className="text-center text-[7vw] uppercase"
          >
            HAVE A TOPIC THAT MOVES?
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
            className="mt-12"
          >
            <CapsuleButton to="/contact" arrow>
              WRITE TO US
            </CapsuleButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

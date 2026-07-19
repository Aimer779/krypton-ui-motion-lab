import { motion } from 'framer-motion';
import { CapsuleButton, EASE, antonStyle } from './ui';

const lineReveal = {
  hidden: { clipPath: 'inset(0 0 100% 0)' },
  show: (i: number) => ({
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 0.8, ease: EASE, delay: i * 0.1 },
  }),
};

/** S5 — CTA: TELL US WHAT MUST MOVE + GET A QUOTE → /contact */
export default function Cta() {
  return (
    <section className="py-[140px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-[clamp(20px,4vw,64px)]">
        <h2
          style={{ ...antonStyle, lineHeight: 0.9 }}
          className="text-center text-[8vw] uppercase"
        >
          <motion.span
            custom={0}
            variants={lineReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            className="block"
          >
            TELL US WHAT
          </motion.span>
          <motion.span
            custom={1}
            variants={lineReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            className="svc-hollow svc-hollow-fill block"
          >
            MUST MOVE
          </motion.span>
        </h2>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '0px 0px -20% 0px' }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
          className="mt-12"
        >
          <CapsuleButton to="/contact" arrow>
            GET A QUOTE
          </CapsuleButton>
        </motion.div>
      </div>
    </section>
  );
}

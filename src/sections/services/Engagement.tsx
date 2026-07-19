import { useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import type { KeyboardEvent } from 'react';
import { COLORS, EASE, PageLabel, antonStyle, groteskStyle, monoStyle } from './ui';

type Model = {
  key: 'sprint' | 'project' | 'retainer';
  name: string;
  duration: string;
  desc: string;
  price: string;
  highlighted?: boolean;
};

const MODELS: Model[] = [
  {
    key: 'sprint',
    name: 'SPRINT',
    duration: '2 WEEKS',
    desc: 'One experiment, prototyped and shipped.',
    price: 'FROM $12K',
  },
  {
    key: 'project',
    name: 'PROJECT',
    duration: '6–10 WEEKS',
    desc: 'Full site or product motion system.',
    price: 'FROM $60K',
    highlighted: true,
  },
  {
    key: 'retainer',
    name: 'RETAINER',
    duration: 'MONTHLY',
    desc: 'The lab on call. Continuous motion ops.',
    price: 'FROM $15K/MO',
  },
];

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 56 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

/** S4 — Engagement models. Click navigates to /contact?model=... */
export default function Engagement() {
  const navigate = useNavigate();

  const go = (key: Model['key']) => navigate(`/contact?model=${key}`);
  const onKeyDown = (key: Model['key']) => (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      go(key);
    }
  };

  return (
    <section className="py-[clamp(96px,14vh,160px)]">
      <div className="mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,64px)]">
        <div className="mb-12">
          <PageLabel>ENGAGEMENT — 03.3</PageLabel>
        </div>

        <motion.div
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -20% 0px' }}
          className="grid grid-cols-1 md:grid-cols-3"
        >
          {MODELS.map((model, i) => {
            const hi = Boolean(model.highlighted);
            return (
              <motion.div
                key={model.key}
                variants={cardVariants}
                whileHover={hi ? { y: -8 } : undefined}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                role="button"
                tabIndex={0}
                aria-label={`${model.name} — ${model.duration} — ${model.price}. Start a ${model.name.toLowerCase()} inquiry.`}
                onClick={() => go(model.key)}
                onKeyDown={onKeyDown(model.key)}
                className={[
                  'group relative flex cursor-pointer flex-col border px-8 py-10 transition-colors svc-t250',
                  i > 0 ? 'max-md:border-t-0 md:-ml-px' : '',
                  hi ? 'svc-card-hi bg-white text-black' : 'hover:bg-white hover:text-black',
                ].join(' ')}
                style={{ borderColor: hi ? '#ffffff' : COLORS.hairline }}
              >
                {hi && (
                  <span
                    style={monoStyle}
                    className="svc-rec-tag mb-8 inline-flex w-fit items-center rounded-full px-[14px] py-[5px] text-[10px] uppercase tracking-[0.05em] text-white"
                  >
                    RECOMMENDED
                  </span>
                )}
                <h3 style={antonStyle} className="text-[2.5rem] uppercase leading-[0.9]">
                  {model.name}
                </h3>
                <p
                  style={{ ...monoStyle, color: hi ? COLORS.g500 : COLORS.g700 }}
                  className="mt-3 text-[11px] tracking-[0.05em] transition-colors svc-t250 group-hover:text-black"
                >
                  {model.duration}
                </p>
                <p
                  style={{ ...groteskStyle, color: hi ? '#333333' : COLORS.g800 }}
                  className="mt-6 text-[14px] leading-[1.6] transition-colors svc-t250 group-hover:text-black"
                >
                  {model.desc}
                </p>
                <p style={monoStyle} className="mt-auto pt-10 text-[12px] tracking-[0.05em]">
                  {model.price}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

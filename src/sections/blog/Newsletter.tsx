import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CapsuleButton, COLORS, EASE, antonStyle, monoStyle } from './ui';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUCCESS_TEXT = 'TRANSMISSION RECEIVED — CHECK YOUR INBOX';

type Status = 'idle' | 'sending' | 'done';

/** S4 — Newsletter: GET THE DISPATCH. Busy 0.8s → glitch-burst success swap. */
export default function Newsletter() {
  const [status, setStatus] = useState<Status>('idle');
  const [email, setEmail] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dots, setDots] = useState(1);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* cycling ellipsis on the busy label */
  useEffect(() => {
    if (status !== 'sending') return;
    const iv = setInterval(() => setDots((d) => (d % 3) + 1), 250);
    return () => clearInterval(iv);
  }, [status]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!EMAIL_RE.test(email.trim())) {
      /* restart the shake animation even on repeated invalid submits */
      setInvalid(false);
      requestAnimationFrame(() => requestAnimationFrame(() => setInvalid(true)));
      return;
    }
    setInvalid(false);
    setStatus('sending');
    timerRef.current = setTimeout(() => setStatus('done'), 800);
  };

  return (
    <section
      className="border-y py-[120px]"
      style={{ borderColor: COLORS.hairline }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -20% 0px' }}
        transition={{ duration: 0.9, ease: EASE }}
        className="mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,64px)]"
      >
        <h2
          style={{ ...antonStyle, lineHeight: 0.9 }}
          className="text-center text-[6vw] uppercase"
        >
          GET THE DISPATCH
        </h2>
        <p
          style={{ ...monoStyle, color: COLORS.g700 }}
          className="mt-4 text-center text-[11px] tracking-[0.05em]"
        >
          ONE EMAIL PER EXPERIMENT. NO NOISE. UNSUBSCRIBE = ONE CLICK.
        </p>

        <div className="mx-auto mt-12 min-h-[54px] max-w-[560px]">
          <AnimatePresence mode="wait">
            {status !== 'done' ? (
              <motion.form
                key="form"
                noValidate
                onSubmit={submit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-4 sm:flex-row"
              >
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@studio.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (invalid) setInvalid(false);
                  }}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  style={{
                    ...monoStyle,
                    background: COLORS.ink,
                    borderColor: invalid ? COLORS.red : focused ? COLORS.white : COLORS.g400,
                    caretColor: COLORS.blue,
                    color: COLORS.white,
                  }}
                  className={`w-full flex-1 rounded-[2px] border px-5 py-3.5 text-[13px] outline-none transition-colors blg-t250 placeholder:text-[#555555] ${
                    invalid ? 'blg-shake' : ''
                  }`}
                />
                <CapsuleButton type="submit" busy={status === 'sending'}>
                  {status === 'sending' ? `SENDING${'.'.repeat(dots)}` : 'TRANSMIT'}
                </CapsuleButton>
              </motion.form>
            ) : (
              <motion.p
                key="done"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                style={monoStyle}
                className="flex min-h-[54px] items-center justify-center text-center text-[13px] uppercase tracking-[0.15em] text-white"
              >
                <span className="blg-glitch" data-text={SUCCESS_TEXT}>
                  {SUCCESS_TEXT}
                </span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { BlogPost } from './posts';
import { EASE, ImgWithFallback, TagCapsule, antonStyle, groteskStyle, monoStyle } from './ui';

type Props = {
  post: BlogPost;
  onClose: () => void;
  onNext: () => void;
};

/**
 * Reading overlay — full-screen article. Slides up 0.55s, Esc closes,
 * body scroll locks while open (data-lenis-prevent keeps wheel local).
 */
export default function ReadingOverlay({ post, onClose, onNext }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  /* scroll lock */
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = prev;
    };
  }, []);

  /* reset scroll when the article changes (NEXT DISPATCH) */
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [post.id]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ duration: 0.55, ease: EASE }}
      className="fixed inset-0 z-[90] bg-black"
    >
      <button
        type="button"
        onClick={onClose}
        style={groteskStyle}
        className="group absolute right-7 top-5 z-10 inline-flex cursor-pointer items-center gap-2 text-[12px] font-bold uppercase tracking-[0.35em] text-white transition-colors blg-t250 hover:text-[#1a3cff]"
      >
        CLOSE
        <span aria-hidden className="inline-block transition-transform duration-300 group-hover:rotate-90">
          ×
        </span>
      </button>

      <div ref={scrollRef} data-lenis-prevent className="h-full overflow-y-auto overscroll-contain">
        <article className="mx-auto w-full max-w-[920px] px-[clamp(20px,4vw,64px)] pb-32 pt-24">
          <div className="flex flex-wrap items-center gap-4">
            <TagCapsule>{post.tag}</TagCapsule>
            <span style={{ ...monoStyle, color: '#999999' }} className="text-[11px] tracking-[0.05em]">
              {post.meta}
            </span>
          </div>

          <h2
            style={{ ...antonStyle, lineHeight: 0.95 }}
            className="mt-6 text-[clamp(2rem,5vw,4.5rem)] uppercase"
          >
            {post.title}
          </h2>

          <div className="mt-10 overflow-hidden">
            <ImgWithFallback
              src={post.image}
              alt={post.title}
              className="aspect-video w-full object-cover grayscale"
            />
          </div>

          <div className="mt-12 space-y-8">
            {post.body.slice(0, 2).map((para) => (
              <p
                key={para.slice(0, 24)}
                style={{ ...groteskStyle, color: '#bbbbbb' }}
                className="max-w-[62ch] text-[15px] leading-[1.8]"
              >
                {para}
              </p>
            ))}
          </div>

          <blockquote
            style={antonStyle}
            className="blg-quote-hollow my-16 max-w-[16ch] text-[3rem] uppercase leading-[0.95]"
          >
            {post.pullQuote}
          </blockquote>

          <div className="space-y-8">
            {post.body.slice(2).map((para) => (
              <p
                key={para.slice(0, 24)}
                style={{ ...groteskStyle, color: '#bbbbbb' }}
                className="max-w-[62ch] text-[15px] leading-[1.8]"
              >
                {para}
              </p>
            ))}
          </div>

          <footer
            className="mt-16 flex justify-end border-t pt-8"
            style={{ borderColor: 'rgba(255,255,255,0.12)' }}
          >
            <button
              type="button"
              onClick={onNext}
              style={groteskStyle}
              className="inline-flex cursor-pointer items-center gap-2 text-[12px] font-bold uppercase tracking-[0.25em] text-white transition-colors blg-t250 hover:text-[#1a3cff]"
            >
              NEXT DISPATCH <span aria-hidden>→</span>
            </button>
          </footer>
        </article>
      </div>
    </motion.div>
  );
}

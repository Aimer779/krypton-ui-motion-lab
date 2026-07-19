import { motion } from 'framer-motion';
import type { KeyboardEvent } from 'react';
import type { BlogPost } from './posts';
import { COLORS, EASE, ImgWithFallback, PageLabel, TagCapsule, antonStyle, groteskStyle, monoStyle } from './ui';

const textVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const textChildVariants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

type Props = {
  post: BlogPost;
  onOpen: (post: BlogPost) => void;
};

/** S2 — Featured post: 55% image / 45% text, clip reveal, opens reading overlay. */
export default function FeaturedPost({ post, onOpen }: Props) {
  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen(post);
    }
  };

  return (
    <section className="py-[clamp(96px,14vh,160px)]">
      <div className="mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,64px)]">
        <div className="mb-12">
          <PageLabel>LATEST — 04.1</PageLabel>
        </div>

        <article
          role="button"
          tabIndex={0}
          aria-label={`Read dispatch: ${post.title}`}
          data-cursor="READ"
          onClick={() => onOpen(post)}
          onKeyDown={onKeyDown}
          className="group grid cursor-pointer grid-cols-1 border-y md:grid-cols-[55%_45%]"
          style={{ borderColor: COLORS.hairline }}
        >
          <motion.div
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative overflow-hidden"
          >
            <ImgWithFallback
              src={post.image}
              alt={post.title}
              className="aspect-video h-full w-full object-cover grayscale transition-transform blg-t600 blg-ease-power3 group-hover:scale-105"
            />
          </motion.div>

          <motion.div
            variants={textVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            className="flex flex-col justify-center gap-5 px-6 py-10 md:px-12 md:py-16"
          >
            <motion.div variants={textChildVariants}>
              <TagCapsule>{post.tag}</TagCapsule>
            </motion.div>
            <motion.h2
              variants={textChildVariants}
              style={antonStyle}
              className="text-[clamp(2rem,4vw,3.8rem)] uppercase leading-[0.95] transition-colors blg-t250 group-hover:text-[#1a3cff]"
            >
              {post.title}
            </motion.h2>
            <motion.p
              variants={textChildVariants}
              style={{ ...groteskStyle, color: COLORS.g800 }}
              className="line-clamp-2 max-w-[52ch] text-[14px] leading-[1.6]"
            >
              {post.excerpt}
            </motion.p>
            <motion.p
              variants={textChildVariants}
              style={{ ...monoStyle, color: COLORS.g700 }}
              className="text-[11px] tracking-[0.05em]"
            >
              {post.meta}
            </motion.p>
            <motion.span
              variants={textChildVariants}
              style={groteskStyle}
              className="mt-2 inline-flex w-fit items-center gap-2 text-[12px] font-bold uppercase tracking-[0.25em] text-white transition-colors blg-t250 group-hover:text-[#1a3cff]"
            >
              READ DISPATCH <span aria-hidden>↗</span>
            </motion.span>
          </motion.div>
        </article>
      </div>
    </section>
  );
}

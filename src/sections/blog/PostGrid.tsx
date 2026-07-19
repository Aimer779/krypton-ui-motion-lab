import { AnimatePresence, motion } from 'framer-motion';
import type { KeyboardEvent } from 'react';
import type { BlogPost } from './posts';
import { COLORS, EASE, ImgWithFallback, PageLabel, TagCapsule, antonStyle, monoStyle } from './ui';

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 56 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

type Props = {
  posts: BlogPost[];
  activeTag: string;
  onOpen: (post: BlogPost) => void;
};

/** S3 — Archive grid: 3 columns, FLIP filtering, hover RGB flicker, opens overlay. */
export default function PostGrid({ posts, activeTag, onOpen }: Props) {
  const onCardKeyDown = (post: BlogPost) => (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen(post);
    }
  };

  return (
    <section className="pb-[clamp(96px,14vh,160px)]">
      <div className="mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,64px)]">
        <div className="mb-12">
          <PageLabel>ARCHIVE — 04.2</PageLabel>
        </div>

        <motion.div
          layout
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -20% 0px' }}
          className="grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {posts.map((post) => (
              <motion.article
                key={post.id}
                layout
                variants={cardVariants}
                exit={{ opacity: 0, y: 24, transition: { duration: 0.25, ease: 'easeIn' } }}
                role="button"
                tabIndex={0}
                aria-label={`Read dispatch: ${post.title}`}
                data-cursor="READ"
                onClick={() => onOpen(post)}
                onKeyDown={onCardKeyDown(post)}
                className="blg-card group cursor-pointer"
              >
                <span
                  aria-hidden
                  className="mb-4 block h-px w-full origin-left scale-x-0 bg-white transition-transform blg-t400 ease-out group-hover:scale-x-100"
                />
                <div className="overflow-hidden">
                  <ImgWithFallback
                    src={post.image}
                    alt={post.title}
                    className="blg-card-img aspect-[3/2] w-full object-cover grayscale transition-transform blg-t600 blg-ease-power3 group-hover:scale-[1.06]"
                  />
                </div>
                <div className="mt-5">
                  <TagCapsule>{post.tag}</TagCapsule>
                </div>
                <h3
                  style={antonStyle}
                  className="mt-3 line-clamp-2 text-[1.6rem] uppercase leading-[1.05] transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#1a3cff]"
                >
                  {post.title}
                </h3>
                <p
                  style={{ ...monoStyle, color: COLORS.g700 }}
                  className="mt-3 text-[10px] tracking-[0.05em]"
                >
                  {post.meta}
                </p>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {posts.length === 0 && (
          <p
            style={{ ...monoStyle, color: COLORS.g600, borderColor: COLORS.g400 }}
            className="border border-dashed px-6 py-16 text-center text-[11px] uppercase tracking-[0.3em]"
          >
            NO DISPATCHES FILED UNDER {activeTag} — THE LAB IS STILL RUNNING THAT EXPERIMENT.
          </p>
        )}
      </div>
    </section>
  );
}

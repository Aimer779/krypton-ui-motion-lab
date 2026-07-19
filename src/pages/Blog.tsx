import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Hero from '@/sections/blog/Hero';
import FeaturedPost from '@/sections/blog/FeaturedPost';
import PostGrid from '@/sections/blog/PostGrid';
import Newsletter from '@/sections/blog/Newsletter';
import TagIndex from '@/sections/blog/TagIndex';
import ReadingOverlay from '@/sections/blog/ReadingOverlay';
import { ARCHIVE_POSTS, FEATURED_POST, POSTS } from '@/sections/blog/posts';
import type { BlogPost } from '@/sections/blog/posts';
import Footer from '@/components/Footer';

/** Scoped, page-specific styles (prefixed blg-) — global system styles live in index.css */
const BLOG_CSS = `
  /* exact transition timings from blog.md (Tailwind arbitrary durations were ambiguous) */
  .blg-t250 {
    transition-duration: 250ms;
  }
  .blg-t400 {
    transition-duration: 400ms;
  }
  .blg-t600 {
    transition-duration: 600ms;
  }
  .blg-ease-power3 {
    transition-timing-function: cubic-bezier(0.33, 1, 0.68, 1);
  }
  .blg-hollow {
    color: transparent;
    -webkit-text-stroke: 2px #ffffff;
  }
  .blg-quote-hollow {
    color: transparent;
    -webkit-text-stroke: 1.5px #ffffff;
  }
  /* invalid email shake: x ±6px, steps(3) */
  @keyframes blg-shake {
    0%   { transform: translateX(0); }
    25%  { transform: translateX(-6px); }
    50%  { transform: translateX(6px); }
    75%  { transform: translateX(-6px); }
    100% { transform: translateX(0); }
  }
  .blg-shake {
    animation: blg-shake 0.32s steps(3) 1;
  }
  /* single 0.4s glitch burst on the newsletter success line */
  .blg-glitch {
    position: relative;
    display: inline-block;
  }
  .blg-glitch::before,
  .blg-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    opacity: 0;
    pointer-events: none;
  }
  .blg-glitch::before {
    color: #00e5ff;
    animation: blg-glitch-a 0.4s steps(2) 1;
  }
  .blg-glitch::after {
    color: #ff2a2a;
    animation: blg-glitch-b 0.4s steps(2) 1;
  }
  @keyframes blg-glitch-a {
    0%   { opacity: 0.9; transform: translate(-3px, 0); clip-path: inset(0 0 62% 0); }
    50%  { opacity: 0.9; transform: translate(3px, 0);  clip-path: inset(48% 0 12% 0); }
    100% { opacity: 0;   transform: translate(0, 0);    clip-path: inset(50% 0 50% 0); }
  }
  @keyframes blg-glitch-b {
    0%   { opacity: 0.9; transform: translate(3px, 0);  clip-path: inset(58% 0 0 0); }
    50%  { opacity: 0.9; transform: translate(-3px, 0); clip-path: inset(10% 0 56% 0); }
    100% { opacity: 0;   transform: translate(0, 0);    clip-path: inset(50% 0 50% 0); }
  }
  /* 1-frame RGB-split flicker on archive card image hover (0.2s) */
  @keyframes blg-rgb {
    0%, 100% {
      filter: grayscale(1);
    }
    50% {
      filter: grayscale(1)
        drop-shadow(-2px 0 0 rgba(255, 42, 42, 0.7))
        drop-shadow(2px 0 0 rgba(0, 229, 255, 0.7));
    }
  }
  .blg-card:hover .blg-card-img {
    animation: blg-rgb 0.2s steps(1) 1;
  }
  @media (prefers-reduced-motion: reduce) {
    .blg-glitch::before,
    .blg-glitch::after {
      display: none;
    }
    .blg-shake,
    .blg-card:hover .blg-card-img {
      animation: none;
    }
  }
`;

/**
 * BLOG — 04. Field notes: featured dispatch, filterable archive grid,
 * reading overlay, newsletter capsule. Chrome comes from Layout.
 */
export default function Blog() {
  const [activeTag, setActiveTag] = useState('ALL');
  const [openPostId, setOpenPostId] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'BLOG — 04 | KRYPTON UI';
  }, []);

  const filteredPosts = useMemo(
    () =>
      activeTag === 'ALL'
        ? ARCHIVE_POSTS
        : ARCHIVE_POSTS.filter((post) => post.tags.includes(activeTag)),
    [activeTag],
  );

  const openPost = (post: BlogPost) => setOpenPostId(post.id);
  const currentPost = POSTS.find((post) => post.id === openPostId) ?? null;
  const goNext = () => {
    if (!currentPost) return;
    const idx = POSTS.findIndex((post) => post.id === currentPost.id);
    setOpenPostId(POSTS[(idx + 1) % POSTS.length].id);
  };

  return (
    <main className="min-h-[100dvh] bg-black text-white antialiased">
      <style>{BLOG_CSS}</style>
      <Hero />
      <FeaturedPost post={FEATURED_POST} onOpen={openPost} />
      <PostGrid posts={filteredPosts} activeTag={activeTag} onOpen={openPost} />
      <Newsletter />
      <TagIndex activeTag={activeTag} onChange={setActiveTag} />

      <AnimatePresence>
        {currentPost && (
          <ReadingOverlay
            key="reading-overlay"
            post={currentPost}
            onClose={() => setOpenPostId(null)}
            onNext={goNext}
          />
        )}
      </AnimatePresence>
          <Footer />
    </main>
  );
}

import { useEffect } from 'react';
import Footer from '@/components/Footer';
import Hero from '@/sections/services/Hero';
import Capabilities from '@/sections/services/Capabilities';
import ProcessStrip from '@/sections/services/ProcessStrip';
import Engagement from '@/sections/services/Engagement';
import Cta from '@/sections/services/Cta';

/** Scoped, page-specific styles (prefixed svc-) — global system styles live in index.css */
const SERVICES_CSS = `
  /* exact transition durations from design.md (Tailwind arbitrary durations were ambiguous) */
  .svc-t250 {
    transition-duration: 250ms;
  }
  .svc-hollow {
    color: transparent;
    -webkit-text-stroke: 2px #ffffff;
  }
  .svc-hollow-fill {
    transition: color 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .svc-hollow-fill:hover {
    color: #ffffff;
  }
  .svc-step-num {
    color: transparent;
    -webkit-text-stroke: 2px #ffffff;
    transform: rotate(-6deg);
    transition:
      transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
      color 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .svc-step-num.is-live {
    color: #ffffff;
    transform: rotate(0deg);
  }
  .svc-rec-tag {
    background-color: #1a3cff;
  }
  @keyframes svc-tag-flicker {
    0%   { background-color: #1a3cff; }
    45%  { background-color: #000000; }
    100% { background-color: #1a3cff; }
  }
  .svc-card-hi:hover .svc-rec-tag {
    animation: svc-tag-flicker 0.5s cubic-bezier(0.16, 1, 0.3, 1) 1;
  }
  @media (prefers-reduced-motion: reduce) {
    .svc-step-num,
    .svc-hollow-fill {
      transition: none;
    }
    .svc-card-hi:hover .svc-rec-tag {
      animation: none;
    }
  }
`;

/**
 * SERVICES — 03. Capability accordion, 200vh pinned process strip,
 * engagement models. Chrome (TopBar/MenuDrawer/Footer) comes from Layout.
 */
export default function Services() {
  useEffect(() => {
    document.title = 'SERVICES — 03 | KRYPTON UI';
  }, []);

  return (
    <main className="min-h-[100dvh] bg-black text-white antialiased">
      <style>{SERVICES_CSS}</style>
      <Hero />
      <Capabilities />
      <ProcessStrip />
      {/* 40px overlap slide-over on pin release */}
      <div className="relative z-10 -mt-10 bg-black">
        <Engagement />
        <Cta />
      </div>
          <Footer />
    </main>
  );
}

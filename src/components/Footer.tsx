import { Link } from 'react-router'
import { NAV_ITEMS, SOCIALS } from '@/lib/nav'
import { scrollToTop } from '@/lib/lenis'

/**
 * §7.6 Footer (sub-pages only) — giant outline wordmark, 3-column info strip,
 * socials / copyright / back to top row.
 */
export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.12] bg-black">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,4vw,64px)]">
        {/* 3-column strip */}
        <div className="grid grid-cols-1 gap-10 py-16 md:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-g700">Sitemap</p>
            <ul className="mt-4 space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="font-sans text-[13px] font-medium uppercase tracking-[0.1em] text-g800 transition-colors hover:text-kblue"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-g700">
              New business
            </p>
            <a
              href="mailto:hello@krypton.ui"
              className="mt-4 inline-block font-sans text-[13px] font-medium text-g800 transition-colors hover:text-kblue"
            >
              hello@krypton.ui
            </a>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-g700">
              Brooklyn, NY
            </p>
            <p className="mt-4 font-mono text-[11px] tracking-[0.05em] text-g800">
              40.6782° N / 73.9442° W
            </p>
          </div>
        </div>

        {/* giant outline wordmark */}
        <div className="relative select-none border-t border-white/[0.12] pt-10">
          <div className="relative inline-block">
            <span className="block font-display text-[16vw] uppercase leading-[0.86] tracking-[-0.01em] text-transparent transition-colors duration-500 [-webkit-text-stroke:1.5px_var(--g400)] hover:text-white">
              KRYPTON UI
            </span>
          </div>
        </div>

        {/* bottom row */}
        <div className="flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {SOCIALS.map((s) => (
              <a
                key={s}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="font-sans text-[13px] font-medium text-g800 transition-all duration-200 hover:-translate-y-0.5 hover:text-kblue"
              >
                {s}
              </a>
            ))}
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-g700">
            © 2025 KRYPTON UI — ALL RIGHTS RESERVED
          </p>
          <button
            type="button"
            onClick={() => scrollToTop(1.2)}
            className="rounded-full border-[1.5px] border-white px-6 py-2.5 font-sans text-xs font-bold uppercase tracking-[0.25em] text-white transition-colors duration-200 hover:bg-white hover:text-black"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}

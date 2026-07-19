import { Link } from 'react-router'
import { useUI } from '@/context/UIContext'

/**
 * §7.1 TopBar — fixed top z-50, mix-blend-difference (auto-inverts over the
 * white menu drawer). Left: KRYPTON UI wordmark → /. Right: Menu + toggle.
 */
export default function Navbar() {
  const { toggleMenu } = useUI()
  return (
    <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
      <div className="flex items-center justify-between px-7 py-5 text-white">
        <Link
          to="/"
          className="font-sans text-xs font-bold uppercase tracking-[0.35em] text-white"
        >
          KRYPTON UI
        </Link>
        <button
          type="button"
          onClick={toggleMenu}
          className="group relative flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.35em] text-white"
          aria-label="Toggle menu"
        >
          <span className="relative">
            Menu
            <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-300 ease-out group-hover:scale-x-100" />
          </span>
          <span
            aria-hidden="true"
            className="inline-block text-sm leading-none transition-transform duration-300 ease-out group-hover:rotate-45"
          >
            +
          </span>
        </button>
      </div>
    </header>
  )
}

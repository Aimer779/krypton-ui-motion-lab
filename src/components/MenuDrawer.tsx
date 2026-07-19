import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { useUI } from '@/context/UIContext'
import { NAV_ITEMS, SOCIALS } from '@/lib/nav'

const EASE_EXPO = [0.16, 1, 0.3, 1] as [number, number, number, number]

/**
 * §7.2 MenuDrawer — white panel sliding in from the right. Esc / overlay click
 * close. Nav items fly in with a jitter stagger; two full-width row states
 * travel vertically like a reel on hover and reverse on pointer leave.
 */
export default function MenuDrawer() {
  const { menuOpen, closeMenu } = useUI()
  const location = useLocation()
  const [foldedItem, setFoldedItem] = useState<string | null>(null)

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    if (!menuOpen) setFoldedItem(null)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, closeMenu])

  // close drawer on route change
  useEffect(() => {
    closeMenu()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname])

  return (
    <AnimatePresence>
      {menuOpen && (
        <>
          <motion.div
            key="menu-overlay"
            className="fixed inset-0 z-[55] bg-black/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={closeMenu}
          />
          <motion.aside
            key="menu-panel"
            className="fixed right-0 top-0 z-[60] flex h-[100dvh] w-[min(560px,44vw)] flex-col rounded-bl-[16px] bg-white text-black shadow-drawer max-md:w-screen max-md:rounded-bl-none"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <motion.span
              data-menu-exit-trail=""
              aria-hidden="true"
              className="pointer-events-none absolute right-full top-0 h-full w-[14px] origin-right bg-kblue max-md:hidden"
              initial={{ opacity: 0, scaleX: 0.5, x: 0 }}
              animate={{ opacity: 0, scaleX: 0.5, x: 0 }}
              exit={{
                opacity: [0, 1, 0.96, 0],
                scaleX: [0.5, 2.6, 2.2, 0.7],
                x: [0, -12, -8, 18],
              }}
              transition={{ duration: 0.68, times: [0, 0.14, 0.62, 1], ease: EASE_EXPO }}
              style={{ boxShadow: '-18px 0 38px rgba(26, 60, 255, 0.78)' }}
            />

            {/* header row */}
            <div className="flex items-center justify-end px-7 py-5">
              <button
                type="button"
                onClick={closeMenu}
                className="group flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.35em] text-black"
                autoFocus
              >
                Close
                <span
                  aria-hidden="true"
                  className="inline-block text-sm leading-none transition-transform duration-300 group-hover:rotate-90"
                >
                  ×
                </span>
              </button>
            </div>

            {/* nav items — top third */}
            <nav className="mt-[6vh] flex flex-col px-7">
              {NAV_ITEMS.map((item, i) => {
                const active = location.pathname === item.path
                const folded = foldedItem === item.path
                return (
                  <motion.div
                    key={item.path}
                    initial={{ x: 64, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 64, opacity: 0, transition: { duration: 0.2 } }}
                    transition={{ delay: 0.12 + i * 0.06, duration: 0.5, ease: EASE_EXPO }}
                  >
                    <div
                      style={{
                        animation: `jitter-x 0.2s steps(3) ${0.42 + i * 0.06}s 1 both`,
                      }}
                    >
                      <Link
                        to={item.path}
                        className="menu-roll-row relative block"
                        onPointerEnter={() => setFoldedItem(item.path)}
                        onPointerLeave={() => {
                          setFoldedItem((current) => (current === item.path ? null : current))
                        }}
                        onFocus={() => setFoldedItem(item.path)}
                        onBlur={() => {
                          setFoldedItem((current) => (current === item.path ? null : current))
                        }}
                      >
                        {/* Two stacked row states travel together inside the clipped viewport. */}
                        <motion.span
                          className="menu-roll-track"
                          initial={false}
                          animate={{ y: folded ? 'calc(-50% - 1px)' : '0%' }}
                          transition={{ duration: 0.45, ease: EASE_EXPO }}
                        >
                          <span className="menu-roll-face menu-roll-front">
                            {active && (
                              <span className="mr-3 mt-[0.55em] inline-block h-1.5 w-1.5 shrink-0 bg-black" />
                            )}
                            <span className="inline-block">
                              <span className="font-display text-[clamp(2.5rem,4.2vw,4.5rem)] uppercase leading-[0.95] tracking-[-0.01em] text-black">
                                {item.label}
                              </span>
                              <span className="ml-2 align-top font-mono text-[11px] tracking-[0.05em] text-kblue">
                                {item.num}
                              </span>
                            </span>
                          </span>

                          <span aria-hidden="true" className="menu-roll-face menu-roll-back">
                            {active && (
                              <span className="mr-3 mt-[0.55em] inline-block h-1.5 w-1.5 shrink-0 bg-white" />
                            )}
                            <span className="inline-block">
                              <span className="font-display text-[clamp(2.5rem,4.2vw,4.5rem)] uppercase leading-[0.95] tracking-[-0.01em] text-white">
                                {item.label}
                              </span>
                              <span className="ml-2 align-top font-mono text-[11px] tracking-[0.05em] text-white">
                                {item.num}
                              </span>
                            </span>
                          </span>
                        </motion.span>
                      </Link>
                    </div>
                  </motion.div>
                )
              })}
            </nav>

            {/* footer */}
            <div className="mt-auto px-7 pb-40">
              <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#222222]">
                Socials
              </p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                {SOCIALS.map((s) => (
                  <a
                    key={s}
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="font-sans text-[15px] font-medium text-black transition-all duration-200 hover:-translate-y-0.5 hover:text-kblue"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PillNav from '@/components/PillNav'
import { useUI } from '@/context/UIContext'
import Reel from '@/experiments/Reel'
import Flow from '@/experiments/Flow'
import Depth from '@/experiments/Depth'
import Glitch from '@/experiments/Glitch'
import GridExperiment from '@/experiments/Grid'
import Split from '@/experiments/Split'
import XRay from '@/experiments/XRay'
import Chaos from '@/experiments/Chaos'
import Hyper from '@/experiments/Hyper'

const SECTIONS = [Reel, Flow, Depth, Glitch, GridExperiment, Split, XRay, Chaos, Hyper]

function parseHash(): number {
  const m = window.location.hash.match(/^#0?([1-9])$/)
  return m ? parseInt(m[1], 10) : 1
}

const EXIT_EASE = [0.55, 0.085, 0.68, 0.53] as [number, number, number, number] // power2.in
const BOOT_EASE = [0.55, 0.055, 0.675, 0.19] as [number, number, number, number] // power3.in

/**
 * §0 Stage & section switcher — non-scrolling 100dvh lab. One AnimatePresence
 * (mode="wait") wraps the active experiment; PillNav / arrows / digits switch.
 */
export default function Home() {
  const [active, setActive] = useState<number>(() => parseHash())
  const [bootPhase, setBootPhase] = useState<'flicker' | 'slide' | 'done'>('flicker')
  const [hintTick, setHintTick] = useState(0)
  const { menuOpen, toggleMenu } = useUI()
  const activeRef = useRef(active)
  const transitioning = useRef(false)
  const interacted = useRef(false)

  useEffect(() => {
    activeRef.current = active
  }, [active])

  /* boot sequence: flicker 0.6s → slide up 0.5s → unmount */
  useEffect(() => {
    const t1 = setTimeout(() => setBootPhase('slide'), 650)
    const t2 = setTimeout(() => setBootPhase('done'), 1250)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  const setSection = useCallback((n: number) => {
    n = ((n - 1 + 9) % 9) + 1
    if (transitioning.current || n === activeRef.current) return
    transitioning.current = true
    setTimeout(() => {
      transitioning.current = false
    }, 400)
    interacted.current = true
    setActive(n)
    window.history.replaceState(null, '', `#${String(n).padStart(2, '0')}`)
  }, [])

  /* deep-link / hashchange */
  useEffect(() => {
    const onHash = () => setSection(parseHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [setSection])

  /* keyboard: arrows cycle, 1-9 jump, M toggles menu */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'm' || e.key === 'M') {
        toggleMenu()
        return
      }
      if (menuOpen) return // drawer traps focus
      if (e.key === 'ArrowRight') setSection(activeRef.current + 1)
      else if (e.key === 'ArrowLeft') setSection(activeRef.current - 1)
      else if (/^[1-9]$/.test(e.key)) setSection(parseInt(e.key, 10))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, toggleMenu, setSection])

  /* first-visit hint: nudge adjacent pill after 6s idle, once per session */
  useEffect(() => {
    const t = setTimeout(() => {
      if (!interacted.current) setHintTick(1)
    }, 6000)
    return () => clearTimeout(t)
  }, [])

  const ActiveSection = SECTIONS[active - 1]

  return (
    <div id="home-stage" className="relative -mt-16 h-[100dvh] w-full overflow-hidden bg-black">
      <h1 className="sr-only">KRYPTON UI — Motion Laboratory</h1>

      <AnimatePresence mode="wait">
        {bootPhase === 'done' && (
          <motion.div
            key={active}
            className="dim-on-menu absolute inset-0"
            initial={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
            animate={{
              opacity: 1,
              scale: 1,
              filter: 'blur(0px)',
              transition: { duration: 0.3, ease: 'easeOut' },
            }}
            exit={{
              opacity: 0,
              scale: 0.97,
              filter: 'blur(8px)',
              transition: { duration: 0.35, ease: EXIT_EASE },
            }}
          >
            <ActiveSection />
          </motion.div>
        )}
      </AnimatePresence>

      <PillNav active={active} onSelect={setSection} hintTick={hintTick} />

      {/* boot overlay */}
      <AnimatePresence>
        {bootPhase !== 'done' && (
          <motion.div
            key="boot"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black"
            initial={{ y: 0 }}
            animate={bootPhase === 'slide' ? { y: '-100%' } : { y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.5, ease: BOOT_EASE }}
          >
            <span
              className="font-sans text-[11px] font-bold uppercase tracking-[0.35em] text-white"
              style={{ animation: 'boot-flicker 0.6s steps(1) both' }}
            >
              KRYPTON UI
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

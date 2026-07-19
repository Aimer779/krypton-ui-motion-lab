import { motion } from 'framer-motion'
import { useUI } from '@/context/UIContext'
import { EXPERIMENTS } from '@/lib/nav'
import { cn } from '@/lib/utils'

interface PillNavProps {
  /** 1-based active experiment index */
  active: number
  onSelect: (n: number) => void
  /** one-shot nudge on the pill adjacent to the active one */
  hintTick: number
}

/**
 * §7.3 PillNav — fixed bottom capsule nav, 9 experiments. Active item gets a
 * white capsule via layoutId spring. Floats above the menu drawer while open.
 */
export default function PillNav({ active, onSelect, hintTick }: PillNavProps) {
  const { menuOpen } = useUI()
  const hintIndex = (active % EXPERIMENTS.length) + 1 // adjacent pill (next, wraps)

  return (
    <motion.nav
      aria-label="Experiments"
      className="fixed inset-x-0 bottom-24 z-[70] flex justify-center px-3"
      initial={false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      style={{ pointerEvents: menuOpen ? 'none' : 'auto' }}
    >
      <div className="flex max-w-[calc(100vw-24px)] gap-0.5 overflow-x-auto rounded-full border border-white/10 bg-ink/70 p-1.5 backdrop-blur-md no-scrollbar">
        {EXPERIMENTS.map((exp, i) => {
          const n = i + 1
          const isActive = n === active
          return (
            <motion.button
              key={exp.num}
              type="button"
              onClick={() => onSelect(n)}
              animate={
                hintTick > 0 && n === hintIndex
                  ? { y: [0, -3, 0, -3, 0] }
                  : { y: 0 }
              }
              transition={
                hintTick > 0 && n === hintIndex
                  ? { duration: 0.6, times: [0, 0.25, 0.5, 0.75, 1] }
                  : { duration: 0.2 }
              }
              className={cn(
                'group relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.05em] transition-colors duration-200',
                isActive
                  ? 'text-black'
                  : 'text-g600 hover:text-white focus-visible:text-white',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="pill-active"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                />
              )}
              {!isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 scale-[0.96] rounded-full bg-g300 opacity-0 transition-[opacity,transform] duration-200 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                />
              )}
              <span className="relative z-10">
                {exp.num}. {exp.name}
              </span>
            </motion.button>
          )
        })}
      </div>
    </motion.nav>
  )
}

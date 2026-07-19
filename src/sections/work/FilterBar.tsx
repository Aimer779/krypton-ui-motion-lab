import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { FILTERS } from '@/sections/work/data'
import type { Filter } from '@/sections/work/data'

const EASE_EXPO = [0.16, 1, 0.3, 1] as [number, number, number, number]

interface FilterBarProps {
  active: Filter
  onChange: (filter: Filter) => void
}

/**
 * S1 filters row — sticky under the TopBar (56px) once the hero scrolls past,
 * z-40, bg black, hairline bottom. Capsule chips; the active chip is a white
 * solid capsule swapped between chips with a layoutId spring (400/32).
 * Load: y 24→0, opacity 0→1, stagger 0.06s, delay 0.5s.
 */
export default function FilterBar({ active, onChange }: FilterBarProps) {
  return (
    <div className="sticky top-14 z-40 border-b border-white/[0.12] bg-black">
      <div className="no-scrollbar mx-auto flex max-w-[1440px] gap-2 overflow-x-auto px-[clamp(20px,4vw,64px)] py-4">
        {FILTERS.map((filter, i) => {
          const isActive = filter === active
          return (
            <motion.button
              key={filter}
              type="button"
              onClick={() => onChange(filter)}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.06, duration: 0.6, ease: EASE_EXPO }}
              className={cn(
                'relative shrink-0 rounded-full border px-5 py-2',
                'font-sans text-[11px] font-medium uppercase tracking-[0.2em]',
                'transition-colors duration-200',
                isActive ? 'border-white text-black' : 'border-g400 text-g700 hover:text-white',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="work-filter-active"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{filter}</span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

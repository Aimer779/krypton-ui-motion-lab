import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const COLS = [
  { idx: '01', kw: 'SPEED', tag: 'UNMATCHED FORCE', sys: 'SYSTEM.ROUTE.01' },
  { idx: '02', kw: 'POWER', tag: 'SEAMLESS MOTION', sys: 'SYSTEM.ROUTE.02' },
  { idx: '03', kw: 'FLOW', tag: 'PERFECT TIMING', sys: 'SYSTEM.ROUTE.03' },
  { idx: '04', kw: 'STYLE', tag: 'RAW ENERGY', sys: 'SYSTEM.ROUTE.04' },
]

/**
 * 05. GRID — dark horizontal accordion. The live panel expands while the
 * remaining panels collapse into labelled rails. Content stays bound to its
 * own panel instead of cycling independently.
 */
export default function GridExperiment() {
  const [activeCol, setActiveCol] = useState(1)

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <div className="grid-accordion h-full">
        {COLS.map((column, index) => {
          const active = index === activeCol

          return (
            <motion.section
              key={column.idx}
              className={cn('grid-accordion-panel', active && 'is-active')}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{
                delay: index * 0.08,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ transformOrigin: 'bottom' }}
              onPointerEnter={() => setActiveCol(index)}
              onClick={() => setActiveCol(index)}
              onFocus={() => setActiveCol(index)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setActiveCol(index)
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`${column.idx} ${column.kw}`}
              aria-pressed={active}
            >
              <span className="grid-panel-index">{column.idx}</span>
              <span aria-hidden="true" className="grid-panel-number">
                {column.idx}
              </span>
              <span className="grid-panel-rail-label">{column.kw}</span>

              <div className="grid-panel-content">
                <h2 className="grid-panel-title">{column.kw}</h2>
                <span aria-hidden="true" className="grid-panel-rule" />

                <div className="grid-panel-meta">
                  <span>{column.tag}</span>
                  <span>{column.sys}</span>
                </div>
              </div>
            </motion.section>
          )
        })}
      </div>
    </div>
  )
}

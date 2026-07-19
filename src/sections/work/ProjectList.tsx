import { memo, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimationFrame, useMotionValue } from 'framer-motion'
import type { Project } from '@/sections/work/data'
import { isFinePointer, prefersReducedMotion } from '@/lib/motion'

const EASE_POWER4_OUT = [0.165, 0.84, 0.44, 1] as [number, number, number, number]
const EASE_POWER3_OUT = [0.215, 0.61, 0.355, 1] as [number, number, number, number]

/** exact 0.25s hover invert (inline style — the arbitrary duration class is ambiguous in Tailwind) */
const HOVER_DURATION = { transitionDuration: '250ms' } as const

const PREVIEW_W = 320
const PREVIEW_H = 200

interface FloatingPreviewProps {
  /** currently hovered project — drives visibility/scale */
  project: Project | null
  /** last hovered project — keeps the image rendered during fade-out */
  shown: Project | null
}

/**
 * S2 floating preview — fixed 320×200 panel that chases the cursor
 * (lerp 0.12), tilted ±3° by horizontal velocity. Fades/scales in on row
 * hover (opacity 0→1, scale 0.85→1, 0.3s power3.out). Desktop only.
 */
const FloatingPreview = memo(function FloatingPreview({ project, shown }: FloatingPreviewProps) {
  const active = project !== null
  const activeRef = useRef(active)

  const targetX = useMotionValue(0)
  const targetY = useMotionValue(0)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotate = useMotionValue(0)

  useEffect(() => {
    activeRef.current = active
  }, [active])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      targetX.set(e.clientX - PREVIEW_W / 2)
      targetY.set(e.clientY - PREVIEW_H / 2)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [targetX, targetY])

  /* snap to the cursor when a hover starts so the panel never flies in */
  useEffect(() => {
    if (active) {
      x.set(targetX.get())
      y.set(targetY.get())
    }
  }, [active, x, y, targetX, targetY])

  useAnimationFrame(() => {
    if (!activeRef.current) return
    const prevX = x.get()
    const nextX = prevX + (targetX.get() - prevX) * 0.12
    const nextY = y.get() + (targetY.get() - y.get()) * 0.12
    const tilt = Math.max(-3, Math.min(3, (targetX.get() - prevX) * 0.06))
    rotate.set(rotate.get() + (tilt - rotate.get()) * 0.12)
    x.set(nextX)
    y.set(nextY)
  })

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[45] overflow-hidden border border-white/[0.12] bg-ink"
      style={{ x, y, rotate, width: PREVIEW_W, height: PREVIEW_H }}
      initial={false}
      animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.85 }}
      transition={{ duration: 0.3, ease: EASE_POWER3_OUT }}
      aria-hidden="true"
    >
      {shown && (
        <motion.img
          key={shown.image}
          src={shown.image}
          alt=""
          className="h-full w-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        />
      )}
    </motion.div>
  )
})

interface ProjectListProps {
  projects: Project[]
  onOpen: (project: Project) => void
}

/**
 * S2 project list — full-width hairline rows (index | title | category |
 * year). Rows reveal y 48→0 / opacity 0→1 (0.7s power4.out, stagger 0.07s,
 * trigger at 85%). Filter clicks FLIP-animate (layout); non-matching rows
 * collapse height→0 / opacity→0 in 0.4s. Desktop hover: row inverts to white,
 * title shifts +16px, preview + "VIEW" cursor. Touch: 40% inline thumbnail.
 */
export default function ProjectList({ projects, onOpen }: ProjectListProps) {
  const [fine] = useState(() => isFinePointer())
  const [reduced] = useState(() => prefersReducedMotion())
  const [hovered, setHovered] = useState<Project | null>(null)
  const [shown, setShown] = useState<Project | null>(null)

  /* hide the preview if the hovered row gets filtered out of the list */
  const previewProject = hovered && projects.some((p) => p.id === hovered.id) ? hovered : null

  return (
    <section className="relative">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,4vw,64px)]">
        <div>
          <AnimatePresence>
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                layout="position"
                initial={{ opacity: 0, y: reduced ? 0 : 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                exit={{
                  height: 0,
                  opacity: 0,
                  transition: { duration: 0.4, ease: EASE_POWER4_OUT },
                }}
                transition={{ duration: reduced ? 0 : 0.7, ease: EASE_POWER4_OUT, delay: i * 0.07 }}
                style={HOVER_DURATION}
                className="group overflow-hidden border-t border-white/[0.12] transition-colors first:border-t-0 last:border-b hover:bg-white"
              >
                <div
                  role="button"
                  tabIndex={0}
                  data-cursor="VIEW"
                  onClick={() => onOpen(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onOpen(project)
                    }
                  }}
                  onMouseEnter={() => {
                    setHovered(project)
                    setShown(project)
                  }}
                  onMouseLeave={() => setHovered(null)}
                  className="grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-10 outline-none md:grid-cols-[4rem_1fr_12rem_4rem]"
                >
                  <span
                    style={HOVER_DURATION}
                    className="font-mono text-xs text-g700 transition-colors group-hover:text-black"
                  >
                    {project.index}
                  </span>

                  <span className="flex min-w-0 items-center gap-4">
                    {!fine && (
                      <span className="block w-[40%] shrink-0 overflow-hidden">
                        <img
                          src={project.image}
                          alt=""
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </span>
                    )}
                    <span
                      style={HOVER_DURATION}
                      className="block font-display text-[clamp(2rem,5vw,4.5rem)] uppercase leading-[0.9] tracking-[-0.01em] text-white transition-all group-hover:translate-x-4 group-hover:text-black"
                    >
                      {project.title}
                    </span>
                  </span>

                  <span
                    style={HOVER_DURATION}
                    className="hidden font-mono text-[11px] uppercase tracking-[0.05em] text-g700 transition-colors group-hover:text-black md:block"
                  >
                    {project.category}
                  </span>

                  <span
                    style={HOVER_DURATION}
                    className="text-right font-mono text-xs text-g700 transition-colors group-hover:text-black"
                  >
                    {project.year}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {fine && <FloatingPreview project={previewProject} shown={shown} />}
    </section>
  )
}

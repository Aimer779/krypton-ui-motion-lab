import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import type { Project } from '@/sections/work/data'
import { getLenis } from '@/lib/lenis'
import { prefersReducedMotion } from '@/lib/motion'

const EASE_EXPO = [0.16, 1, 0.3, 1] as [number, number, number, number]

interface ModalContentProps {
  project: Project
  next: Project | null
  onClose: () => void
  onNext: () => void
}

/**
 * Modal body — keyed by project id in the parent so switching projects
 * remounts it: scroll resets to top and all entrance animations replay.
 */
function ModalContent({ project, next, onClose, onNext }: ModalContentProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)

  /* subtle scroll parallax on the hero image (y ±40px scrub) */
  const { scrollYProgress } = useScroll({
    container: scrollRef,
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(scrollYProgress, [0, 1], [-40, 40])

  const meta: [string, string][] = [
    ['CLIENT', project.client],
    ['ROLE', project.role],
    ['YEAR', project.year],
    ['STACK', project.stack],
  ]

  return (
    <div
      ref={scrollRef}
      data-lenis-prevent
      className="h-full overflow-y-auto overscroll-contain"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,4vw,64px)] pb-24 pt-20">
        {/* header — title clip-reveal */}
        <div className="overflow-hidden pr-16">
          <motion.h2
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE_EXPO }}
            className="font-display text-[8vw] uppercase leading-[0.9] tracking-[-0.01em] text-white"
          >
            {project.title}
          </motion.h2>
        </div>

        {/* meta strip — 4 mono cells, hairlines, stagger 0.05s */}
        <motion.div
          className="mt-10 grid grid-cols-2 border border-white/[0.12] md:grid-cols-4"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.05, delayChildren: 0.3 } },
          }}
        >
          {meta.map(([label, value]) => (
            <motion.div
              key={label}
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_EXPO } },
              }}
              className="border-white/[0.12] p-4 max-md:odd:border-r max-md:[&:nth-child(-n+2)]:border-b md:[&:not(:last-child)]:border-r"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-g700">{label}</p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.05em] text-white">
                {value}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* hero image — 16:10 crop, clip-path bottom reveal 0.7s delay 0.2s */}
        <div ref={heroRef} className="relative mt-10 aspect-[16/10] w-full overflow-hidden bg-ink">
          <motion.div
            className="absolute inset-0"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE_EXPO }}
          >
            <motion.img
              src={project.image}
              alt={project.title}
              className="absolute -top-[10%] left-0 h-[120%] w-full object-cover"
              style={{ y: heroY }}
            />
          </motion.div>
        </div>

        {/* body — 2 columns */}
        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <div className="space-y-6">
            {project.copy.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="font-sans text-[15px] leading-[1.6] text-g800">
                {paragraph}
              </p>
            ))}
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-g700">
              Motion notes
            </p>
            <ul className="mt-4 space-y-3">
              {project.notes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-3 font-mono text-xs leading-[1.6] text-g800"
                >
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-white" aria-hidden="true" />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* footer — back to index / next project */}
        <div className="mt-20 flex flex-col gap-10 border-t border-white/[0.12] pt-10 md:flex-row md:items-end md:justify-between">
          <button
            type="button"
            onClick={onClose}
            className="self-start font-sans text-xs font-bold uppercase tracking-[0.35em] text-g700 transition-colors duration-200 hover:text-white"
          >
            ← Back to index
          </button>
          {next && (
            <button
              type="button"
              onClick={onNext}
              data-cursor="OPEN"
              className="group text-left md:text-right"
            >
              <span className="block font-mono text-[10px] uppercase tracking-[0.05em] text-g700">
                Next project
              </span>
              <span className="mt-2 block font-display text-[clamp(1.75rem,4vw,3rem)] uppercase leading-none tracking-[-0.01em] text-white transition-colors duration-200 group-hover:text-kblue">
                {next.title} <span aria-hidden="true">→</span>
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

interface CaseStudyModalProps {
  project: Project | null
  next: Project | null
  onClose: () => void
  onNext: () => void
}

/**
 * S3 case-study modal — full-screen, z-70, slides up y 100%→0 (0.55s expo,
 * close reverses at 0.4s). Esc closes; body scroll locks while open.
 */
export default function CaseStudyModal({ project, next, onClose, onNext }: CaseStudyModalProps) {
  const open = project !== null

  /* Esc + body/Lenis scroll lock while open */
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const lenis = getLenis()
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis?.start()
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-modal"
          className="fixed inset-0 z-[70] bg-black"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%', transition: { duration: 0.4, ease: EASE_EXPO } }}
          transition={{ duration: prefersReducedMotion() ? 0 : 0.55, ease: EASE_EXPO }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — case study`}
        >
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="group absolute right-7 top-5 z-20 flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.35em] text-white"
          >
            Close
            <span
              aria-hidden="true"
              className="inline-block text-sm leading-none transition-transform duration-300 group-hover:rotate-90"
            >
              ×
            </span>
          </button>

          <ModalContent key={project.id} project={project} next={next} onClose={onClose} onNext={onNext} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

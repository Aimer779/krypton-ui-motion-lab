import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import CapsuleButton from '@/components/CapsuleButton'
import { gsap, useGSAP } from '@/sections/about/scroll'
import { MODEL_BUDGET } from '@/sections/contact/model'
import { prefersReducedMotion } from '@/lib/motion'
import { cn } from '@/lib/utils'

const PROJECT_TYPES = ['MOTION SYSTEM', 'FULL SITE', 'EXPERIMENT', 'BRAND KINETICS', 'OTHER'] as const
const BUDGETS = ['$12–30K', '$30–60K', '$60–120K', '$120K+'] as const

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const CHIP_SPRING = { type: 'spring', stiffness: 400, damping: 32 } as const

interface FieldErrors {
  name: boolean
  email: boolean
  brief: boolean
}

const NO_ERRORS: FieldErrors = { name: false, email: false, brief: false }

function ChipRow({
  options,
  value,
  onChange,
  layoutId,
  labelledBy,
}: {
  options: readonly string[]
  value: string | null
  onChange: (v: string) => void
  layoutId: string
  labelledBy: string
}) {
  return (
    <div role="group" aria-labelledby={labelledBy} className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const selected = value === opt
        return (
          <motion.button
            key={opt}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(opt)}
            animate={selected ? { scale: [1.06, 1] } : { scale: 1 }}
            transition={{ duration: 0.12 }}
            className={cn(
              'relative select-none rounded-full border px-[18px] py-2 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors duration-200',
              selected
                ? 'border-white text-black'
                : 'border-g400 text-g800 hover:border-white hover:text-white',
            )}
          >
            {selected && (
              <motion.span
                layoutId={layoutId}
                transition={CHIP_SPRING}
                className="absolute inset-0 rounded-full bg-white"
              />
            )}
            <span className="relative z-10">{opt}</span>
          </motion.button>
        )
      })}
    </div>
  )
}

function FieldShell({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: boolean
  children: ReactNode
}) {
  return (
    <div data-field={id} className="group">
      <div className="flex items-baseline justify-between gap-4">
        <label
          htmlFor={`cf-${id}`}
          className={cn(
            'font-mono text-[10px] uppercase tracking-[0.25em] transition-colors duration-200',
            error ? 'text-kred' : 'text-g700 group-focus-within:text-white',
          )}
        >
          {label}
        </label>
        {error && (
          <span className="anim-label-flicker font-mono text-[10px] uppercase tracking-[0.25em] text-kred">
            Required
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

const inputClass = (error: boolean) =>
  cn(
    'mt-3 w-full rounded-[2px] border bg-ink px-[18px] py-[14px] font-sans text-[15px] text-white caret-kblue transition-colors duration-200 placeholder:text-g600 focus:outline-none',
    error ? 'border-kred' : 'border-g400 focus:border-white',
  )

/**
 * contact.md S2-left — inquiry form: text fields, single-select chip rows
 * (layoutId pill, 120ms pop), ?model= budget preselect + lock hint, stepped
 * shake validation, busy → cross-fade to glitch-burst confirmation.
 */
export default function InquiryForm({ model }: { model: string | null }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const doneTitleRef = useRef<HTMLHeadingElement>(null)
  const busyTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [brief, setBrief] = useState('')
  const [projectType, setProjectType] = useState<string | null>(null)
  const [budget, setBudget] = useState<string | null>(() =>
    model && MODEL_BUDGET[model] ? MODEL_BUDGET[model] : null,
  )
  const [prevModel, setPrevModel] = useState(model)
  const [errors, setErrors] = useState<FieldErrors>(NO_ERRORS)
  const [phase, setPhase] = useState<'idle' | 'busy' | 'done'>('idle')
  const [dots, setDots] = useState('')

  const locked = model != null && MODEL_BUDGET[model] != null

  /* ?model=sprint|project|retainer → preselect matching budget chip
     (adjust state during render when the param changes) */
  if (model !== prevModel) {
    setPrevModel(model)
    if (model && MODEL_BUDGET[model]) setBudget(MODEL_BUDGET[model])
  }

  /* busy state cycling ellipsis */
  useEffect(() => {
    if (phase !== 'busy') return
    const id = setInterval(() => setDots((d) => (d.length >= 3 ? '' : d + '.')), 220)
    return () => clearInterval(id)
  }, [phase])

  /* confirmation: one 0.4s glitch burst */
  useEffect(() => {
    if (phase !== 'done' || prefersReducedMotion()) return
    const tl = gsap.timeline({ delay: 0.45 })
    const el = doneTitleRef.current
    if (el) {
      tl.set(el, { x: -3, textShadow: '2px 0 0 rgba(255,42,42,0.85), -2px 0 0 rgba(0,229,255,0.85)' }, 0)
        .set(el, { x: 3, textShadow: '-3px 0 0 rgba(255,42,42,0.85), 3px 0 0 rgba(0,229,255,0.85)' }, 0.1)
        .set(el, { x: -2, textShadow: '1px 0 0 rgba(255,42,42,0.85), -1px 0 0 rgba(0,229,255,0.85)' }, 0.2)
        .set(el, { x: 2 }, 0.3)
        .set(el, { x: 0, textShadow: 'none' }, 0.4)
    }
    return () => {
      tl.kill()
    }
  }, [phase])

  useEffect(
    () => () => {
      if (busyTimer.current) clearTimeout(busyTimer.current)
    },
    [],
  )

  /* fields entrance stagger */
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const fields = gsap.utils.toArray<HTMLElement>('[data-field]', rootRef.current)
      gsap.fromTo(
        fields,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power4.out',
          stagger: 0.06,
          scrollTrigger: { trigger: rootRef.current, start: 'top 80%', once: true },
        },
      )
    },
    { scope: rootRef },
  )

  /** invalid field shake: x ±6px in discrete steps */
  const shake = (field: keyof FieldErrors) => {
    const el = rootRef.current?.querySelector(`[data-field="${field}"]`)
    if (!el || prefersReducedMotion()) return
    gsap
      .timeline()
      .set(el, { x: -6 }, 0)
      .set(el, { x: 6 }, 0.06)
      .set(el, { x: -6 }, 0.12)
      .set(el, { x: 0 }, 0.18)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (phase !== 'idle') return
    const errs: FieldErrors = {
      name: !name.trim(),
      email: !EMAIL_RE.test(email.trim()),
      brief: !brief.trim(),
    }
    setErrors(errs)
    const bad = (Object.keys(errs) as (keyof FieldErrors)[]).filter((k) => errs[k])
    if (bad.length > 0) {
      bad.forEach(shake)
      return
    }
    setPhase('busy')
    setDots('')
    busyTimer.current = setTimeout(() => setPhase('done'), 1000)
  }

  const reset = () => {
    setName('')
    setEmail('')
    setBrief('')
    setProjectType(null)
    setBudget(model && MODEL_BUDGET[model] ? MODEL_BUDGET[model] : null)
    setErrors(NO_ERRORS)
    setPhase('idle')
  }

  return (
    <div ref={rootRef}>
      <AnimatePresence mode="popLayout" initial={false}>
        {phase !== 'done' ? (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            className="space-y-8"
          >
            <FieldShell id="name" label="Your name" error={errors.name}>
              <input
                id="cf-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (errors.name) setErrors((p) => ({ ...p, name: false }))
                }}
                className={inputClass(errors.name)}
              />
            </FieldShell>

            <FieldShell id="email" label="Email" error={errors.email}>
              <input
                id="cf-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (errors.email) setErrors((p) => ({ ...p, email: false }))
                }}
                className={inputClass(errors.email)}
              />
            </FieldShell>

            <div data-field="type">
              <p
                id="cf-type-label"
                className="font-mono text-[10px] uppercase tracking-[0.25em] text-g700"
              >
                Project type
              </p>
              <div className="mt-3">
                <ChipRow
                  labelledBy="cf-type-label"
                  options={PROJECT_TYPES}
                  value={projectType}
                  onChange={setProjectType}
                  layoutId="chip-project-type"
                />
              </div>
            </div>

            <div data-field="budget">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p
                  id="cf-budget-label"
                  className="font-mono text-[10px] uppercase tracking-[0.25em] text-g700"
                >
                  Budget
                </p>
                {locked && (
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-g600">
                    MODEL LOCKED: {model.toUpperCase()} — EDITABLE
                  </p>
                )}
              </div>
              <div className="mt-3">
                <ChipRow
                  labelledBy="cf-budget-label"
                  options={BUDGETS}
                  value={budget}
                  onChange={setBudget}
                  layoutId="chip-budget"
                />
              </div>
            </div>

            <FieldShell id="brief" label="The brief" error={errors.brief}>
              <textarea
                id="cf-brief"
                rows={5}
                value={brief}
                placeholder="Tell us what must move, and by when."
                onChange={(e) => {
                  setBrief(e.target.value)
                  if (errors.brief) setErrors((p) => ({ ...p, brief: false }))
                }}
                className={cn(inputClass(errors.brief), 'resize-y')}
              />
            </FieldShell>

            <div data-field="submit">
              <CapsuleButton
                type="submit"
                arrow={phase === 'idle'}
                disabled={phase === 'busy'}
                className="max-md:w-full"
                ariaLabel="Transmit brief"
              >
                {phase === 'busy' ? `TRANSMITTING${dots}` : 'TRANSMIT BRIEF'}
              </CapsuleButton>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.4 } }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
          >
            <h3
              ref={doneTitleRef}
              className="font-display text-[clamp(2.5rem,6vw,7rem)] uppercase leading-[0.95] text-white"
            >
              TRANSMISSION RECEIVED
            </h3>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.05em] text-g700">
              WE REPLY WITHIN 48 HOURS — STANDBY.
            </p>
            <div className="mt-10">
              <CapsuleButton onClick={reset} ariaLabel="Send another brief">
                SEND ANOTHER
              </CapsuleButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

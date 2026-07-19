import { cn } from '@/lib/utils'

interface PageLabelProps {
  text: string
  className?: string
}

/**
 * §7.7 PageLabel — mono 11px g700, flanked by two 24px hairlines.
 */
export default function PageLabel({ text, className }: PageLabelProps) {
  return (
    <p
      className={cn(
        'flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.05em] text-g700',
        className,
      )}
    >
      <span className="inline-block h-px w-6 bg-white/20" aria-hidden="true" />
      {text}
      <span className="inline-block h-px w-6 bg-white/20" aria-hidden="true" />
    </p>
  )
}

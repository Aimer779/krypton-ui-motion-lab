import { cn } from '@/lib/utils'

interface PageLabelProps {
  text: string
  className?: string
}

/** §7.7 PageLabel — mono 11px g700, flanked by two 24px hairlines. */
export default function PageLabel({ text, className }: PageLabelProps) {
  return (
    <p
      className={cn(
        'flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.05em] text-g700',
        className,
      )}
    >
      <span aria-hidden="true" className="inline-block h-px w-6 shrink-0 bg-white/20" />
      <span>{text}</span>
      <span aria-hidden="true" className="inline-block h-px w-6 shrink-0 bg-white/20" />
    </p>
  )
}

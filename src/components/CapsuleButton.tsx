import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface CapsuleButtonProps {
  children: ReactNode
  onClick?: () => void
  /** show ↗ arrow that slides in on hover */
  arrow?: boolean
  disabled?: boolean
  className?: string
  type?: 'button' | 'submit'
  ariaLabel?: string
}

/**
 * §7.4 — capsule button: 1.5px white border, 999px radius, inverts on hover,
 * scale 0.95 on tap. Disabled = dashed border + g600 text.
 */
export default function CapsuleButton({
  children,
  onClick,
  arrow = false,
  disabled = false,
  className,
  type = 'button',
  ariaLabel,
}: CapsuleButtonProps) {
  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      onClick={disabled ? undefined : onClick}
      whileTap={disabled ? undefined : { scale: 0.95 }}
      transition={{ duration: 0.1 }}
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] px-9 py-3.5',
        'font-sans text-xs font-bold uppercase tracking-[0.25em]',
        'transition-colors duration-200 ease-out select-none',
        disabled
          ? 'border-dashed border-g600 text-g600'
          : 'border-white bg-transparent text-white hover:bg-white hover:text-black',
        className,
      )}
    >
      <span>{children}</span>
      {arrow && !disabled && (
        <span
          aria-hidden="true"
          className="-translate-x-1.5 opacity-0 transition-all duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100"
        >
          ↗
        </span>
      )}
    </motion.button>
  )
}

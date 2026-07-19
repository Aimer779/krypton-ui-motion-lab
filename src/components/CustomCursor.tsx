import { useEffect, useRef, useState } from 'react'

/**
 * §6 — custom crosshair cursor: 12px white crosshair + 3px center dot,
 * mix-blend-mode difference, lerp 0.18 follow. Expands to a 40px circle with a
 * label (data-cursor="VIEW"/"OPEN") over clickable rows. Hidden on touch.
 */
export default function CustomCursor() {
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches,
  )
  const rootRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled) return
    const el = rootRef.current
    if (!el) return
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const target = { x: pos.x, y: pos.y }
    let raf = 0
    let visible = false

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX
      target.y = e.clientY
      if (!visible) {
        visible = true
        el.style.opacity = '1'
      }
    }
    const onOver = (e: MouseEvent) => {
      const t = (e.target as HTMLElement | null)?.closest?.('[data-cursor]')
      setLabel(t ? t.getAttribute('data-cursor') : null)
    }
    const onLeave = () => {
      visible = false
      el.style.opacity = '0'
    }
    const loop = () => {
      pos.x += (target.x - pos.x) * 0.18
      pos.y += (target.y - pos.y) * 0.18
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed left-0 top-0 z-[100] opacity-0 mix-blend-difference"
      style={{ transition: 'opacity 0.2s' }}
      aria-hidden="true"
    >
      {label ? (
        /* expanded 40px circle with label */
        <div className="flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white">
          <span className="font-sans text-[7px] font-bold uppercase tracking-[0.2em] text-white">
            {label}
          </span>
        </div>
      ) : (
        /* 12px crosshair + 3px dot */
        <div className="relative h-3 w-3 -translate-x-1/2 -translate-y-1/2">
          <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-white" />
          <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-white" />
          <span className="absolute left-1/2 top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
        </div>
      )}
    </div>
  )
}

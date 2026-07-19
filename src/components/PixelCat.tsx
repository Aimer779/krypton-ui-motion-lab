import { memo, useEffect, useMemo, useState } from 'react'
import type { CSSProperties } from 'react'

/**
 * KRYPTON UI pixel cat — 16×16 pixel grid.
 * '.'=transparent  '#'=black outline  'w'=white fill  'e'=eye (black)
 * Sitting cat, pointed ears, curled tail, facing right.
 */
const CAT_ROWS: string[] = [
  '................',
  '......#...#.....',
  '.....###.###....',
  '.....#w###w##...',
  '.....#wewwwe##..',
  '.....#wwwwww##..',
  '.....#wwwwww#...',
  '....##wwwwww#...',
  '....#wwwwwww#...',
  '...##wwwwwww#...',
  '...#wwwwww#w#...',
  '..##wwwwww#w#...',
  '#.#wwwwwww#w#...',
  '###wwwwwww#w#...',
  '##############..',
  '................',
]

interface PixelCatProps {
  /** edge length of one logical pixel in px (default 2 → 32×32 cat) */
  pixel?: number
  /** enable idle breathing (scaleY yoyo) — default true */
  breathe?: boolean
  /** enable random blink — default true */
  blink?: boolean
  className?: string
  style?: CSSProperties
}

/**
 * White pixel-art mascot. Idle = breathing body group + random 120ms blinks
 * every 3.5–5s. Parents move/hop the cat by animating the wrapper.
 */
function PixelCatInner({ pixel = 2, breathe = true, blink = true, className, style }: PixelCatProps) {
  const [blinking, setBlinking] = useState(false)

  useEffect(() => {
    if (!blink) return
    let timeout: ReturnType<typeof setTimeout>
    let unmounted = false
    const schedule = () => {
      timeout = setTimeout(() => {
        if (unmounted) return
        setBlinking(true)
        setTimeout(() => !unmounted && setBlinking(false), 120)
        schedule()
      }, 3500 + Math.random() * 1500)
    }
    schedule()
    return () => {
      unmounted = true
      clearTimeout(timeout)
    }
  }, [blink])

  const rects = useMemo(() => {
    const out: { x: number; y: number; c: string; eye: boolean }[] = []
    CAT_ROWS.forEach((row, y) => {
      row.split('').forEach((ch, x) => {
        if (ch === '.') return
        if (ch === 'e') out.push({ x, y, c: '#000000', eye: true })
        else out.push({ x, y, c: ch === 'w' ? '#ffffff' : '#000000', eye: false })
      })
    })
    return out
  }, [])

  const size = 16 * pixel
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      className={className}
      style={{ display: 'block', ...style }}
      aria-hidden="true"
    >
      <g
        style={
          breathe
            ? {
                transformOrigin: '50% 100%',
                animation: 'cat-breathe 2.4s ease-in-out infinite',
              }
            : undefined
        }
      >
        {rects.map((r, i) => (
          <rect
            key={i}
            x={r.x * pixel}
            y={r.y * pixel}
            width={pixel}
            height={pixel}
            fill={r.eye && blinking ? '#ffffff' : r.c}
          />
        ))}
      </g>
    </svg>
  )
}

const PixelCat = memo(PixelCatInner)
export default PixelCat

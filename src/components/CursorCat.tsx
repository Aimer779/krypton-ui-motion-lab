import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'

const FRAME_SIZE = 64
const COLUMNS = 8
const ROWS = 4
const CAT_MARGIN = FRAME_SIZE / 2 + 4
const TRAIL_WINDOW = 130
const ALERT_MS = 180
const START_RADIUS = 88
const STOP_RADIUS = 46
const ARRIVE_RADIUS = 210
const MAX_SPEED = 0.82 // px/ms
const ACCELERATION = 0.003 // px/ms²
const BRAKE = 0.0048 // px/ms²
const POINTER_DEADZONE = 4
const DIRECTION_HYSTERESIS = (10 * Math.PI) / 180
const IDLE_DELAY_MIN = 2800
const IDLE_DELAY_RANGE = 2200
const SCRATCH_FRAME_MS = 140
const SCRATCH_DURATION = SCRATCH_FRAME_MS * 9
const TIRED_DURATION = 900
const SLEEP_FRAME_MS = 520
const SLEEP_DURATION_MIN = 6000
const SLEEP_DURATION_RANGE = 4000
const ROW_ANGLES = [
  Math.PI / 2,
  (3 * Math.PI) / 4,
  Math.PI,
  (-3 * Math.PI) / 4,
  -Math.PI / 2,
  -Math.PI / 4,
  0,
  Math.PI / 4,
]

type TrailSample = { x: number; y: number; time: number }
type Mode = 'idle' | 'alert' | 'chase'
type IdleAction = 'sit' | 'scratch' | 'tired' | 'sleep'
type IdleSpecial = 'scratch' | 'sleep'

// Cells from adryd325/oneko.js's original 8 x 4 oneKo sprite sheet.
// Direction order: down, down-left, left, up-left, up, up-right, right, down-right.
const WALK_CELLS = [
  [
    [6, 3],
    [7, 2],
  ],
  [
    [5, 3],
    [6, 1],
  ],
  [
    [4, 2],
    [4, 3],
  ],
  [
    [1, 0],
    [1, 1],
  ],
  [
    [1, 2],
    [1, 3],
  ],
  [
    [0, 2],
    [0, 3],
  ],
  [
    [3, 0],
    [3, 1],
  ],
  [
    [5, 1],
    [5, 2],
  ],
] as const
const IDLE_CELL = [3, 3] as const
const ALERT_CELL = [7, 3] as const
const SCRATCH_CELLS = [
  [5, 0],
  [6, 0],
  [7, 0],
] as const
const TIRED_CELL = [3, 2] as const
const SLEEP_CELLS = [
  [2, 0],
  [2, 1],
] as const

/** Sprite rows: down, down-left, left, up-left, up, up-right, right, down-right. */
function directionRow(dx: number, dy: number): number {
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI
  if (angle >= -22.5 && angle < 22.5) return 6
  if (angle >= 22.5 && angle < 67.5) return 7
  if (angle >= 67.5 && angle < 112.5) return 0
  if (angle >= 112.5 && angle < 157.5) return 1
  if (angle >= 157.5 || angle < -157.5) return 2
  if (angle >= -157.5 && angle < -112.5) return 3
  if (angle >= -112.5 && angle < -67.5) return 4
  return 5
}

function angularDistance(a: number, b: number) {
  return Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)))
}

function directionRowWithHysteresis(dx: number, dy: number, current: number): number {
  const angle = Math.atan2(dy, dx)
  if (angularDistance(angle, ROW_ANGLES[current]) <= Math.PI / 8 + DIRECTION_HYSTERESIS) {
    return current
  }
  return directionRow(dx, dy)
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function spriteCell(
  direction: number,
  mode: Mode,
  idleAction: IdleAction,
  idleActionStartedAt: number,
  moving: boolean,
  distance: number,
  now: number,
) {
  let cell: readonly [number, number] = IDLE_CELL
  if (moving) {
    cell = WALK_CELLS[direction][Math.floor(distance / 32) % 2]
  } else if (mode === 'alert') {
    cell = ALERT_CELL
  } else if (mode === 'idle' && idleAction === 'scratch') {
    cell = SCRATCH_CELLS[Math.floor((now - idleActionStartedAt) / SCRATCH_FRAME_MS) % 3]
  } else if (mode === 'idle' && idleAction === 'tired') {
    cell = TIRED_CELL
  } else if (mode === 'idle' && idleAction === 'sleep') {
    cell = SLEEP_CELLS[Math.floor((now - idleActionStartedAt) / SLEEP_FRAME_MS) % 2]
  }
  return { column: cell[0], row: cell[1] }
}

export default function CursorCat() {
  const { pathname } = useLocation()
  const catRef = useRef<HTMLDivElement>(null)
  const [finePointer] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches,
  )
  const active = finePointer && pathname === '/'

  useEffect(() => {
    const cat = catRef.current
    if (!cat || !active) {
      if (cat) cat.style.opacity = '0'
      return
    }
    const initialPosition = {
      x: clamp(window.innerWidth * 0.22, CAT_MARGIN, window.innerWidth - CAT_MARGIN),
      y: clamp(window.innerHeight * 0.72, CAT_MARGIN, window.innerHeight - CAT_MARGIN),
    }

    const position = { ...initialPosition }
    const target = { ...position }
    const velocity = { x: 0, y: 0 }
    const headingVelocity = { x: 0, y: 0 }
    let trail: TrailSample[] = []
    let mode: Mode = 'idle'
    let alertUntil = 0
    let row = 0
    let distanceWalked = 0
    let movedLastFrame = 0
    let raf = 0
    let lastFrameAt = performance.now()
    let idleAction: IdleAction = 'sit'
    let idleActionStartedAt = lastFrameAt
    let idleActionUntil = lastFrameAt + IDLE_DELAY_MIN + Math.random() * IDLE_DELAY_RANGE
    let nextIdleSpecial: IdleSpecial = 'scratch'

    cat.style.opacity = '1'

    const scheduleIdle = (now: number) => {
      idleAction = 'sit'
      idleActionStartedAt = now
      idleActionUntil = now + IDLE_DELAY_MIN + Math.random() * IDLE_DELAY_RANGE
    }

    const enterIdle = (now: number) => {
      mode = 'idle'
      scheduleIdle(now)
    }

    const updateIdleAction = (now: number) => {
      if (now < idleActionUntil) return

      if (idleAction === 'sit') {
        idleActionStartedAt = now
        if (nextIdleSpecial === 'scratch') {
          idleAction = 'scratch'
          idleActionUntil = now + SCRATCH_DURATION
          nextIdleSpecial = 'sleep'
        } else {
          idleAction = 'tired'
          idleActionUntil = now + TIRED_DURATION
        }
        return
      }

      if (idleAction === 'tired') {
        idleAction = 'sleep'
        idleActionStartedAt = now
        idleActionUntil = now + SLEEP_DURATION_MIN + Math.random() * SLEEP_DURATION_RANGE
        nextIdleSpecial = 'scratch'
        return
      }

      scheduleIdle(now)
    }

    const setTarget = (event: PointerEvent) => {
      const sample = {
        x: clamp(event.clientX, CAT_MARGIN, window.innerWidth - CAT_MARGIN),
        y: clamp(event.clientY, CAT_MARGIN, window.innerHeight - CAT_MARGIN),
        time: performance.now(),
      }
      trail.push(sample)
      const cutoff = sample.time - TRAIL_WINDOW
      while (trail.length > 1 && trail[0].time < cutoff) trail.shift()

      const oldest = trail[0]
      const sampleSpan = Math.max(1, sample.time - oldest.time)
      const pointerTravel = Math.hypot(sample.x - oldest.x, sample.y - oldest.y)
      const pointerSpeed = pointerTravel / sampleSpan

      target.x = sample.x
      target.y = sample.y
      const gap = Math.hypot(target.x - position.x, target.y - position.y)
      const intentionalMove = trail.length === 1 || pointerTravel >= POINTER_DEADZONE
      if (mode === 'idle' && gap > STOP_RADIUS && intentionalMove) {
        row = directionRowWithHysteresis(target.x - position.x, target.y - position.y, row)
        if (idleAction !== 'sit') scheduleIdle(sample.time)
      }
      if (mode === 'idle' && gap > START_RADIUS && intentionalMove) {
        mode = 'alert'
        scheduleIdle(sample.time)
        headingVelocity.x = 0
        headingVelocity.y = 0
        const reactionScale = clamp(pointerSpeed / 1.2, 0, 1)
        alertUntil = sample.time + ALERT_MS - reactionScale * 60
      }
    }

    const render = (now: number) => {
      const dt = Math.min(50, Math.max(0, now - lastFrameAt))
      lastFrameAt = now

      target.x = clamp(target.x, CAT_MARGIN, window.innerWidth - CAT_MARGIN)
      target.y = clamp(target.y, CAT_MARGIN, window.innerHeight - CAT_MARGIN)

      const dx = target.x - position.x
      const dy = target.y - position.y
      const dist = Math.hypot(dx, dy)

      if (mode === 'alert') {
        if (dist > 0.001) row = directionRowWithHysteresis(dx, dy, row)
        if (now >= alertUntil) {
          if (dist > START_RADIUS) mode = 'chase'
          else enterIdle(now)
        }
      }

      if (mode === 'chase') {
        const arrivalProgress = clamp(
          (dist - STOP_RADIUS) / (ARRIVE_RADIUS - STOP_RADIUS),
          0,
          1,
        )
        const desiredSpeed = MAX_SPEED * arrivalProgress
        const inv = dist > 0.001 ? 1 / dist : 0
        const desiredX = dx * inv * desiredSpeed
        const desiredY = dy * inv * desiredSpeed
        const speed = Math.hypot(velocity.x, velocity.y)
        const turningAgainst = velocity.x * desiredX + velocity.y * desiredY < 0
        const rate = turningAgainst || desiredSpeed < speed ? BRAKE : ACCELERATION
        const maxChange = rate * dt
        const velocityDeltaX = desiredX - velocity.x
        const velocityDeltaY = desiredY - velocity.y
        const velocityDelta = Math.hypot(velocityDeltaX, velocityDeltaY)
        if (velocityDelta > maxChange && velocityDelta > 0) {
          velocity.x += (velocityDeltaX / velocityDelta) * maxChange
          velocity.y += (velocityDeltaY / velocityDelta) * maxChange
        } else {
          velocity.x = desiredX
          velocity.y = desiredY
        }

        const previousX = position.x
        const previousY = position.y
        position.x = clamp(position.x + velocity.x * dt, CAT_MARGIN, window.innerWidth - CAT_MARGIN)
        position.y = clamp(position.y + velocity.y * dt, CAT_MARGIN, window.innerHeight - CAT_MARGIN)
        const movedX = position.x - previousX
        const movedY = position.y - previousY
        movedLastFrame = Math.hypot(movedX, movedY)
        distanceWalked += movedLastFrame

        const headingBlend = 1 - Math.exp(-dt / 70)
        headingVelocity.x += (velocity.x - headingVelocity.x) * headingBlend
        headingVelocity.y += (velocity.y - headingVelocity.y) * headingBlend
        if (Math.hypot(headingVelocity.x, headingVelocity.y) > 0.035) {
          row = directionRowWithHysteresis(headingVelocity.x, headingVelocity.y, row)
        }

        const remaining = Math.hypot(target.x - position.x, target.y - position.y)
        if (remaining <= STOP_RADIUS + 2 && Math.hypot(velocity.x, velocity.y) < 0.05) {
          enterIdle(now)
          velocity.x = 0
          velocity.y = 0
          movedLastFrame = 0
        }
      } else {
        velocity.x = 0
        velocity.y = 0
        movedLastFrame = 0
      }

      if (mode === 'idle') updateIdleAction(now)
      const moving = mode === 'chase' && movedLastFrame > 0.02
      const cell = spriteCell(
        row,
        mode,
        idleAction,
        idleActionStartedAt,
        moving,
        distanceWalked,
        now,
      )
      cat.style.transform = `translate3d(${position.x - FRAME_SIZE / 2}px, ${position.y - FRAME_SIZE / 2}px, 0)`
      cat.style.backgroundPosition = `${-cell.column * FRAME_SIZE}px ${-cell.row * FRAME_SIZE}px`
      raf = requestAnimationFrame(render)
    }

    window.addEventListener('pointermove', setTarget, { passive: true })
    raf = requestAnimationFrame(render)
    return () => {
      window.removeEventListener('pointermove', setTarget)
      cancelAnimationFrame(raf)
      cat.style.opacity = '0'
    }
  }, [active])

  if (!finePointer) return null

  return (
    <div
      ref={catRef}
      className="pointer-events-none fixed left-0 top-0 z-[85] opacity-0"
      style={{
        width: FRAME_SIZE,
        height: FRAME_SIZE,
        backgroundImage: 'url("/oneko.gif")',
        backgroundRepeat: 'no-repeat',
        backgroundSize: `${FRAME_SIZE * COLUMNS}px ${FRAME_SIZE * ROWS}px`,
        imageRendering: 'pixelated',
        transition: 'opacity 180ms ease',
        willChange: 'transform, background-position, opacity',
      }}
      aria-hidden="true"
    />
  )
}

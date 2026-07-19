import { useRef } from 'react'
import PageLabel from '@/sections/about/PageLabel'
import { gsap, useGSAP } from '@/sections/about/scroll'
import { prefersReducedMotion } from '@/lib/motion'

const TEAM = [
  { img: '/team-1.jpg', name: 'RAY CHEN', role: 'MOTION DIRECTOR' },
  { img: '/team-2.jpg', name: 'MARA VOSS', role: 'CREATIVE TECHNOLOGIST' },
  { img: '/team-3.jpg', name: 'KOJI TANAKA', role: 'PHYSICS ENGINEER' },
  { img: '/team-4.jpg', name: 'ADA LI', role: 'TYPE DESIGNER' },
]

/* monochrome tint recipes for the 2px red/cyan RGB-split ghosts */
const RED_GHOST = 'grayscale(1) sepia(1) saturate(24) hue-rotate(-45deg) brightness(0.85)'
const CYAN_GHOST = 'grayscale(1) sepia(1) saturate(24) hue-rotate(140deg) brightness(0.9)'

function TeamCard({ member }: { member: (typeof TEAM)[number] }) {
  const redRef = useRef<HTMLImageElement>(null)
  const cyanRef = useRef<HTMLImageElement>(null)
  const busy = useRef(false)

  /** brief RGB-split glitch, once per hover enter (0.25s) */
  const onEnter = () => {
    if (prefersReducedMotion() || busy.current) return
    const red = redRef.current
    const cyan = cyanRef.current
    if (!red || !cyan) return
    busy.current = true
    gsap
      .timeline({
        onComplete: () => {
          busy.current = false
        },
      })
      .set([red, cyan], { opacity: 0.8 }, 0)
      .set(red, { x: -2 }, 0)
      .set(cyan, { x: 2 }, 0)
      .set(red, { x: 2 }, 0.08)
      .set(cyan, { x: -2 }, 0.08)
      .set(red, { x: -1 }, 0.16)
      .set(cyan, { x: 1 }, 0.16)
      .set([red, cyan], { opacity: 0, x: 0 }, 0.25)
  }

  return (
    <article data-card className="group" onMouseEnter={onEnter}>
      <div className="relative aspect-[4/5] overflow-hidden bg-ink">
        {/* ink panel + crosshair fallback if the portrait is missing */}
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center font-mono text-base text-g400"
        >
          +
        </span>
        <img
          src={member.img}
          alt={member.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.opacity = '0'
          }}
          className="relative h-full w-full object-cover grayscale transition-transform duration-500 ease-out-cubic group-hover:scale-[1.06]"
        />
        <img
          aria-hidden="true"
          ref={redRef}
          src={member.img}
          alt=""
          loading="lazy"
          style={{ filter: RED_GHOST }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 mix-blend-screen"
        />
        <img
          aria-hidden="true"
          ref={cyanRef}
          src={member.img}
          alt=""
          loading="lazy"
          style={{ filter: CYAN_GHOST }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 mix-blend-screen"
        />
      </div>
      <h3 className="mt-4 font-sans text-base font-bold uppercase tracking-[0.06em] text-white transition-transform duration-300 ease-out group-hover:translate-x-2">
        {member.name}
      </h3>
      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.05em] text-g700 transition-colors duration-300 group-hover:text-white">
        {member.role}
      </p>
    </article>
  )
}

/**
 * about.md S5 — 4-column operator grid. Cards stagger in; hover scales the
 * portrait, fires a 0.25s RGB-split glitch, slides the name, whitens the role.
 */
export default function TeamGrid() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root || prefersReducedMotion()) return
      const cards = gsap.utils.toArray<HTMLElement>('[data-card]', root)
      gsap.fromTo(
        cards,
        { y: 56, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power4.out',
          stagger: 0.1,
          scrollTrigger: { trigger: root, start: 'top 80%', once: true },
        },
      )
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} className="py-[clamp(96px,14vh,160px)]">
      <div className="mx-auto max-w-[1440px] px-[clamp(20px,4vw,64px)]">
        <PageLabel text="THE OPERATORS — 01.3" />
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <TeamCard key={m.name} member={m} />
          ))}
        </div>
      </div>
    </section>
  )
}

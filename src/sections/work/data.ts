export type Category = 'MOTION' | 'INTERFACE' | 'EXPERIMENT'
export type Filter = 'ALL' | Category

export const FILTERS: Filter[] = ['ALL', 'MOTION', 'INTERFACE', 'EXPERIMENT']

export interface Project {
  id: string
  index: string
  title: string
  category: Category
  year: string
  image: string
  client: string
  role: string
  stack: string
  copy: [string, string]
  notes: string[]
}

/**
 * S2 project index — list order matches the generated assets
 * (work-kinetic.jpg … work-hyper.jpg).
 */
export const PROJECTS: Project[] = [
  {
    id: 'kinetic-type-engine',
    index: '01',
    title: 'KINETIC TYPE ENGINE',
    category: 'MOTION',
    year: '2025',
    image: '/work-kinetic.jpg',
    client: 'SELF-INITIATED',
    role: 'DESIGN + MOTION',
    stack: 'GSAP / CANVAS / VITE',
    copy: [
      'A self-initiated kinetic typography engine built for gallery-scale projection. A single sentence — set in Anton, cut to the bone — is driven by a per-letter physics solver that turns type into a mechanical instrument.',
      'The system samples pointer velocity at 120Hz and converts it into staggered letter impulses, letting one word behave like a struck drum skin. Installed at three festivals, it is now the backbone of our REEL experiment.',
    ],
    notes: [
      'Letter-level spring solver, 120Hz sampled',
      'Velocity → impulse mapping, power4 release curves',
      'Zero-asset pipeline: pure DOM + GSAP timelines',
      'Long-exposure stills captured for the print edition',
    ],
  },
  {
    id: 'brutal-commerce',
    index: '02',
    title: 'BRUTAL COMMERCE',
    category: 'INTERFACE',
    year: '2024',
    image: '/work-brutal.jpg',
    client: 'MONO SUPPLY CO.',
    role: 'UX / UI / MOTION',
    stack: 'REACT / FRAMER MOTION / VITE',
    copy: [
      'A storefront for a monochrome goods label that treats brutalism as a feature, not a bug. Product pages are raw spec sheets: hairline grids, mono readouts, and type set so large it becomes the navigation.',
      'Every state change is a hard cut — no fade runs past 200ms and no easing lands softer than power3. Conversion rose 38% after launch; the client asked us to make it “even less friendly”.',
    ],
    notes: [
      'FLIP cart transitions, layoutId-shared capsule states',
      'Skeletons replaced by hard-cut monochrome placeholders',
      'Checkout flow compressed to a single scrolling sheet',
    ],
  },
  {
    id: 'depth-field',
    index: '03',
    title: 'DEPTH FIELD',
    category: 'EXPERIMENT',
    year: '2024',
    image: '/work-depth.jpg',
    client: 'GALLERY NORD',
    role: 'CREATIVE DEVELOPMENT',
    stack: 'CSS 3D / GSAP / SCROLLTRIGGER',
    copy: [
      'An exhibition microsite that prints each artwork on a transparent layer and stacks five of them in real CSS 3D space. Scrolling pushes the camera through the stack while focus pulls shift the depth of field.',
      'The piece holds 60fps on integrated graphics by animating transforms only — five layers, five tweens, zero repaints. It later became our DEPTH lab experiment.',
    ],
    notes: [
      'Five-layer parallax, scrubbed with ScrollTrigger',
      'Focus pull via animated blur + scale, GPU-only',
      'Perspective locked to 1200px for an orthographic feel',
    ],
  },
  {
    id: 'glitch-broadcast-sys',
    index: '04',
    title: 'GLITCH BROADCAST SYS.',
    category: 'MOTION',
    year: '2023',
    image: '/work-glitch.jpg',
    client: 'SIGNAL TV',
    role: 'MOTION SYSTEM',
    stack: 'CANVAS 2D / GSAP / STEPS EASING',
    copy: [
      'A broadcast identity system for a late-night music channel. Idents are generated live: the wordmark is torn into horizontal slices and reassembled with RGB-split offsets on a steps() clock.',
      'Thirty unique idents ship as code, not video — each one a seeded random sequence, reproducible frame-for-frame from the four-digit ID shown in the corner of the screen.',
    ],
    notes: [
      'Slice tearing driven by a seeded PRNG, reproducible',
      'Chromatic split limited to a 2px red/cyan fringe',
      'Digital jitter on steps(3–6), never smooth easing',
    ],
  },
  {
    id: 'modular-specimen',
    index: '05',
    title: 'MODULAR SPECIMEN',
    category: 'INTERFACE',
    year: '2023',
    image: '/work-grid.jpg',
    client: 'TYPEFOUNDRY NEUE',
    role: 'DESIGN ENGINEERING',
    stack: 'REACT / CSS GRID / VITE',
    copy: [
      'An interactive type specimen for a foundry’s modular family. Four strict columns, crosshair registration marks, and numerals set at poster scale — the grid itself is the interface.',
      'Designers re-compose the specimen live: weights snap across the grid, metrics read out in mono, and every layout exports as a print-ready PDF at exact registration.',
    ],
    notes: [
      '12-unit modular grid with crosshair snap points',
      'Weight interpolation previewed at 200% zoom',
      'Print export honours hairline registration marks',
    ],
  },
  {
    id: 'hyper-dash-v2',
    index: '06',
    title: 'HYPER DASH V2',
    category: 'EXPERIMENT',
    year: '2022',
    image: '/work-hyper.jpg',
    client: 'SELF-INITIATED',
    role: 'PROTOTYPE / HUD',
    stack: 'CANVAS / LENIS / GSAP',
    copy: [
      'A cockpit-style dashboard that asks how fast an interface can read before it becomes noise. Outlined numerals, mono micro-labels and 4px status squares are the only components allowed.',
      'Version two cut the palette to black, white and two signal colours, then pushed every readout through a Lenis-smoothed inertia model so the whole HUD breathes at highway speed.',
    ],
    notes: [
      'HUD type set in outline stroke only, 2px',
      'Red/cyan reserved for 4px status squares',
      'Inertia model sampled from real telemetry logs',
    ],
  },
]

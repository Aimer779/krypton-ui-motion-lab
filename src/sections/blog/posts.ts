export interface BlogPost {
  id: string;
  /** primary tag, displayed as capsule */
  tag: string;
  /** all tags used by the archive filter */
  tags: string[];
  title: string;
  excerpt: string;
  meta: string;
  image: string;
  pullQuote: string;
  body: string[];
}

export const TAGS = [
  'MOTION THEORY',
  'TECHNIQUE',
  'SPRITES',
  'PROCESS',
  'TYPOGRAPHY',
  'PHYSICS',
  'WEBGL',
  'OFF-DUTY',
] as const;

export const POSTS: BlogPost[] = [
  {
    id: 'easing-is-opinion',
    tag: 'MOTION THEORY',
    tags: ['MOTION THEORY', 'PHYSICS'],
    title: 'EASING IS OPINION: A FIELD GUIDE TO CURVES THAT MEAN SOMETHING',
    excerpt:
      'Why we treat curves as arguments, not decorations — and the four easing families that survive a 60hz phone in bad light.',
    meta: '2025.11.02 — 8 MIN READ — BY MARA VOSS',
    image: '/blog-curves.jpg',
    pullQuote: 'A CURVE IS A POINT OF VIEW RENDERED IN TIME.',
    body: [
      "Every interface you've ever loved lied to you about time. It compressed it, stretched it, gave it a spine. Easing is the lie we tell on purpose — and like every good lie, it reveals what we believe.",
      'Most teams reach for the defaults. ease-in-out: the beige of motion. A curve that says nothing, commits to nothing, and offends no one. We keep a shorter list — four families that carry meaning. The snap of expo, the honesty of linear, the breath of sine, the argument of steps.',
      'Expo is conviction. It leaves slowly and arrives violently, like a decision made in private and announced in public. We use it for entrances, because anything that walks onto a stage should mean it. Steps is the opposite: no interpolation, no apology. Digital things are allowed to be digital.',
      'The test we run is simple. Strip the animation to two keyframes and a curve, then watch it on a 60hz phone in bad light. If the curve still communicates weight, intent and direction, it stays. If it merely decorates, it dies in the repo.',
      'A motion spec is not a mood board. It is a set of opinions about time, written in cubic-bezier, enforced in code review. Your easing tokens are your tone of voice. Choose the ones you would defend.',
    ],
  },
  {
    id: 'sprite-cat-256',
    tag: 'SPRITES',
    tags: ['SPRITES', 'TECHNIQUE'],
    title: 'OUR CAT IS 256 PIXELS AND OUTPERFORMS YOUR HERO VIDEO',
    excerpt:
      'Two colors, sixteen frames, zero codecs. What a 16×16 mascot taught us about honest performance budgets.',
    meta: '2025.09.14 — 5 MIN READ',
    image: '/blog-sprite.jpg',
    pullQuote: 'CONSTRAINT IS THE ONLY HONEST RENDERING BUDGET.',
    body: [
      'Our mascot is 16 by 16 pixels. Two hundred and fifty-six squares, two colors, one attitude. It loads before your hero video finishes asking the CDN for permission.',
      'The video team wanted 4K. The performance budget wanted 4KB. The cat won because it could blink at 60fps on a phone from 2019 — no codec, no buffering, no excuses. Constraint did not limit the character; constraint is the character.',
      'A sprite sheet is choreography at its most honest. Every frame is drawn, nothing is interpolated. When the cat hops from one headline to the next, that is eight frames of intent — the same discipline we demand from a twelve-second scroll sequence.',
      'There is a lesson here for every brand system: if your identity cannot survive 16 pixels and two colors, it is not an identity yet. It is decoration with a logo attached.',
    ],
  },
  {
    id: 'glitch-clip-path',
    tag: 'TECHNIQUE',
    tags: ['TECHNIQUE'],
    title: 'GLITCH WITHOUT CANVAS: CLIP-PATH BURSTS IN 40 LINES',
    excerpt:
      'Zero WebGL, zero rAF, zero guilt. Tearing type apart with two pseudo-elements and a steps() curve.',
    meta: '2025.07.30 — 6 MIN READ',
    image: '/blog-scan.jpg',
    pullQuote: 'BREAK THE LAYOUT ON PURPOSE, OR THE LAYOUT WILL BREAK YOU.',
    body: [
      'The best glitch effect we shipped this year contains zero canvas, zero WebGL and zero requestAnimationFrame. Forty lines of clip-path, two pseudo-elements and a steps() timing function.',
      'Clip-path is the underrated chainsaw of CSS. inset() slices an element into horizontal bands; animating those insets with steps() instead of a curve turns a smooth wipe into a tear. The GPU never breaks a sweat, because compositors were born for exactly this.',
      'Chromatic aberration is just displacement with confidence. Duplicate the text twice, tint one copy cyan and one red, offset them two pixels in opposite directions, and clip each to a different band. Your eyes do the rest — they have been trained by every broken screen they have ever seen.',
      'The discipline is in the dosage. A glitch that runs constantly is a screensaver. We fire ours for 400 milliseconds on state change — success, error, transition. Burst, then silence. The user should wonder if they really saw it.',
    ],
  },
  {
    id: 'laser-cut-wordmark',
    tag: 'PROCESS',
    tags: ['PROCESS', 'TYPOGRAPHY'],
    title: 'WE LASER-CUT OUR WORDMARK TO FEEL ITS WEIGHT',
    excerpt:
      'Before our wordmark moved on screens, it moved on a table. Half our easing tokens started as 3mm acrylic.',
    meta: '2025.06.11 — 4 MIN READ',
    image: '/blog-ink.jpg',
    pullQuote: 'WE HAD TO HOLD THE WORDMARK BEFORE WE COULD MOVE IT.',
    body: [
      'Before our wordmark moved on screens, it moved on a table. We cut it from 3mm white acrylic, letter by letter, and spent a week pushing it around a black workbench.',
      'You learn things with your hands that design tools will never tell you. The K is top-heavy. The Y wants to fall backwards. Two letters that kern perfectly at 1200 pixels argue with each other at 120 millimeters. Weight is a kerning value you can feel.',
      'We filmed the letters sliding, colliding, snapping into register — then measured the footage frame by frame. Half the easings in our motion tokens started life as a piece of acrylic decelerating on matte black laminate.',
      'Every project now starts with a physical afternoon. Paper, tape, a knife, a camera. Motion designed from memory moves like memory. Motion designed from mass moves like it means something.',
    ],
  },
];

export const FEATURED_POST = POSTS[0];
export const ARCHIVE_POSTS = POSTS.slice(1);

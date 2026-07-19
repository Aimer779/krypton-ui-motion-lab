export interface NavItem {
  label: string
  num: string
  path: string
}

/** Menu drawer order/numbering mirrors design.md §8 */
export const NAV_ITEMS: NavItem[] = [
  { label: 'ABOUT US', num: '01', path: '/about' },
  { label: 'OUR WORK', num: '02', path: '/work' },
  { label: 'SERVICES', num: '03', path: '/services' },
  { label: 'BLOG', num: '04', path: '/blog' },
  { label: 'CONTACT US', num: '05', path: '/contact' },
]

export const SOCIALS = ['Instagram', 'LinkedIn', 'X', 'Awwwards']

export const EXPERIMENTS = [
  { num: '01', name: 'REEL' },
  { num: '02', name: 'FLOW' },
  { num: '03', name: 'DEPTH' },
  { num: '04', name: 'GLITCH' },
  { num: '05', name: 'GRID' },
  { num: '06', name: 'SPLIT' },
  { num: '07', name: 'X-RAY' },
  { num: '08', name: 'CHAOS' },
  { num: '09', name: 'HYPER' },
] as const

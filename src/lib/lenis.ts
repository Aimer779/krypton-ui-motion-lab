import Lenis from 'lenis'

/**
 * Site-wide Lenis singleton. Created by Layout for scrollable sub-pages;
 * destroyed on the non-scrolling home lab.
 */
let lenis: Lenis | null = null

export function createLenis(): Lenis {
  destroyLenis()
  lenis = new Lenis({ autoRaf: true, lerp: 0.1 })
  return lenis
}

export function destroyLenis() {
  lenis?.destroy()
  lenis = null
}

export function getLenis(): Lenis | null {
  return lenis
}

export function scrollToTop(duration = 1.2) {
  if (lenis) {
    lenis.scrollTo(0, { duration })
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

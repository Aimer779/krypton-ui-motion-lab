import Footer from '@/components/Footer'
import AboutHero from '@/sections/about/AboutHero'
import Manifesto from '@/sections/about/Manifesto'
import StatsStrip from '@/sections/about/StatsStrip'
import Principles from '@/sections/about/Principles'
import TeamGrid from '@/sections/about/TeamGrid'
import MarqueeCTA from '@/sections/about/MarqueeCTA'
import { useScrollSync } from '@/sections/about/scroll'

/**
 * about.md — brutalist editorial scroll page: hero, manifesto scrub reveal,
 * count-up stats, invertible principle rows, glitch-hover team grid,
 * marquee + CTA. Lenis smooth scroll comes from Layout.
 */
export default function About() {
  useScrollSync()
  return (
    <div className="dim-on-menu bg-black">
      <AboutHero />
      <Manifesto />
      <StatsStrip />
      <Principles />
      <TeamGrid />
      <MarqueeCTA />
      <Footer />
    </div>
  )
}

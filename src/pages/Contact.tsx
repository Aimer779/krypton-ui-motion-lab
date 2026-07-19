import { useSearchParams } from 'react-router'
import Footer from '@/components/Footer'
import ContactHero from '@/sections/contact/ContactHero'
import InquiryForm from '@/sections/contact/InquiryForm'
import { MODEL_BUDGET } from '@/sections/contact/model'
import InfoColumn from '@/sections/contact/InfoColumn'
import CoordinatesPanel from '@/sections/contact/CoordinatesPanel'
import WordmarkCTA from '@/sections/contact/WordmarkCTA'
import { useScrollSync } from '@/sections/about/scroll'

/**
 * contact.md — inquiry page: typographic form with chip selectors and
 * ?model= preselect, studio info column, coordinates HUD band, wordmark CTA.
 * Lenis smooth scroll comes from Layout.
 */
export default function Contact() {
  useScrollSync()
  const [searchParams] = useSearchParams()
  const raw = searchParams.get('model')?.toLowerCase() ?? null
  const model = raw && MODEL_BUDGET[raw] ? raw : null

  return (
    <div className="dim-on-menu bg-black">
      <ContactHero />
      <section className="border-t border-white/[0.12]">
        <div className="mx-auto grid max-w-[1440px] gap-16 px-[clamp(20px,4vw,64px)] py-[120px] lg:grid-cols-[3fr_2fr]">
          <InquiryForm model={model} />
          <InfoColumn />
        </div>
      </section>
      <CoordinatesPanel model={model} />
      <WordmarkCTA />
      <Footer />
    </div>
  )
}

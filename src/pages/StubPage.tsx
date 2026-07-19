import Footer from '@/components/Footer'

interface StubPageProps {
  title: string
  num: string
}

/**
 * Placeholder sub-page — page agents replace these with the real designs.
 * Keeps the route, the chrome offset and the shared footer exercised.
 */
export default function StubPage({ title, num }: StubPageProps) {
  return (
    <div className="dim-on-menu min-h-[100dvh] bg-black">
      <div className="mx-auto flex min-h-[70dvh] max-w-[1440px] flex-col justify-center px-[clamp(20px,4vw,64px)] py-24">
        <p className="flex items-center gap-4 font-mono text-[11px] tracking-[0.05em] text-g700">
          <span className="inline-block h-px w-6 bg-white/20" />
          SECTION.{title} — {num}
          <span className="inline-block h-px w-6 bg-white/20" />
        </p>
        <h1 className="mt-8 font-display text-[clamp(3.5rem,12vw,13rem)] uppercase leading-[0.86] tracking-[-0.01em] text-white">
          {title}
        </h1>
        <p className="mt-8 max-w-md font-sans text-base leading-[1.6] text-g800">
          This section is under construction in the lab. Switch experiments from
          the home lab or check back soon.
        </p>
      </div>
      <Footer />
    </div>
  )
}

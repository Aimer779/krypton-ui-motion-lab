import type { ReactNode } from 'react'

type LandingHeroFrameProps = {
  number: string
  status: string
  coordinate: string
  signal: ReactNode
}

/** Shared editorial HUD for the five primary landing-page heroes. */
export default function LandingHeroFrame({
  number,
  status,
  coordinate,
  signal,
}: LandingHeroFrameProps) {
  return (
    <div
      data-landing-hero-frame={number}
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:80px_80px]" />

      <div className="absolute inset-x-[clamp(20px,4vw,64px)] top-24 mx-auto max-w-[1440px]">
        <div className="flex items-center justify-between border-y border-white/[0.12] py-3 font-mono text-[9px] uppercase tracking-[0.18em] text-g700 sm:text-[10px]">
          <span>SECTION {number} / 05</span>
          <span>{status}</span>
        </div>
      </div>

      <span className="absolute left-[clamp(20px,4vw,64px)] top-[14%] select-none font-display text-[clamp(14rem,29vw,36rem)] leading-none tracking-[-0.06em] text-white/[0.045] md:left-[11vw]">
        {number}
      </span>

      <div className="absolute left-0 right-0 top-[42%] h-px bg-kblue/55">
        <span className="absolute left-[clamp(20px,4vw,64px)] top-[-5px] block h-[9px] w-[9px] rotate-45 border border-kblue bg-black" />
        <span className="absolute right-[clamp(20px,4vw,64px)] top-3 font-mono text-[9px] tracking-[0.16em] text-kblue">
          {coordinate}
        </span>
      </div>

      <div className="absolute right-[clamp(20px,6vw,96px)] top-[24%] hidden md:block">
        {signal}
      </div>
    </div>
  )
}

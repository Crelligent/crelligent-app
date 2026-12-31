import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Cpu, Orbit, Target } from 'lucide-react'

const FRONTIER_PILLARS = [
  {
    num: '01',
    tag: 'Space Exploration & SpaceTech',
    title: 'Orbital & Ground Infrastructure',
    description:
      'Equipping African space agencies, CubeSat teams, and enterprise operators with ground-station telemetry, satellite Earth Observation fused with CEN/ESA edge nodes, and PRISM anomaly intelligence.',
    stack: 'ESRE OS · PRISM · CEN · OCD',
    gradient: 'from-[#38bdf8] via-[#3b82f6] to-[#8b5cf6]',
    accent: 'text-[#38bdf8]',
    icon: Orbit,
  },
  {
    num: '02',
    tag: 'Nanotechnology & Materials',
    title: 'Lab-Grade Cleanroom Foundation',
    description:
      'Providing affordable environmental (ESA) and circuit-level power stability (SEM) telemetry for African cleanrooms and materials labs, while co-commercializing applied nano-coatings and nano-filtration.',
    stack: 'ESA · SEM · PRISM · Foundry',
    gradient: 'from-[#22c55e] via-[#10b981] to-[#38bdf8]',
    accent: 'text-[#22c55e]',
    icon: Cpu,
  },
  {
    num: '03',
    tag: 'Deep-Tech · Robotics · Energy',
    title: 'Resources & Commercialization Engine',
    description:
      'Closing Africa’s Lab-to-Market Valley of Death by giving researchers, university tech-transfer offices, and deep-tech founders the Velodesk WTP Validator, Foundry architecture, and investor-grade proof.',
    stack: 'Velodesk · Foundry · ESRE OS',
    gradient: 'from-[#8b5cf6] via-[#ec4899] to-[#3b82f6]',
    accent: 'text-[#a78bfa]',
    icon: Target,
  },
]

export function FrontierSection() {
  return (
    <section
      id="frontier"
      className="py-24 px-6 bg-[#0a0a0a] border-y border-white/5 relative overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 right-0 w-[560px] h-[560px] bg-[#38bdf8]/[0.06] blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[480px] h-[480px] bg-[#22c55e]/[0.05] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div className="max-w-3xl">
            <div className="section-label mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Crelligent Frontier
            </div>
            <h2 className="heading-lg mb-4">
              Building the foundation for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-[#22c55e] to-[#8b5cf6]">
                Africa&apos;s breakthroughs in Space, Nanotechnology &amp; Deep-Tech.
              </span>
            </h2>
            <p
              className="text-gray-400 font-light leading-relaxed max-w-2xl"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Africa does not lack scientific talent — it lacks the shared resources, telemetry
              infrastructure, and commercialization foundation required to turn frontier research into
              global breakthroughs. Crelligent Frontier supplies that backbone.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/frontier"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-black text-xs font-semibold uppercase tracking-widest hover:bg-gray-200 transition"
            >
              Explore Frontier
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white text-xs font-medium uppercase tracking-widest hover:bg-white/10 transition"
            >
              Partner With Frontier
            </Link>
          </div>
        </div>

        {/* Widescreen Orbital Telemetry & Antenna Array Showcase */}
        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#050505] mb-10 group">
          <div className="relative aspect-[16/9] max-h-[520px] w-full overflow-hidden">
            <Image
              src="/images/frontier-orbital-telemetry.jpg"
              alt="Crelligent Frontier — Space-to-Ground Orbital Telemetry and Ground-Station Antenna Arrays across Africa"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-85" />
            <div className="absolute bottom-5 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#38bdf8] mb-1">
                  Resources · Infrastructure · Operating Foundation
                </div>
                <p className="text-sm sm:text-base text-white/90 font-light max-w-xl">
                  From orbital ground-station arrays and cleanroom sensing to deep-tech venture
                  validation — engineered so African innovators can build at the frontier.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 backdrop-blur-md px-3.5 py-1.5 font-mono text-[11px] text-emerald-300 shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Space · Nano · Deep-Tech
              </span>
            </div>
          </div>
        </div>

        {/* 3 Frontier Pillar Cards */}
        <div className="grid md:grid-cols-3 gap-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
          {FRONTIER_PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <Link
                key={pillar.num}
                href="/frontier"
                className="relative rounded-xl overflow-hidden p-[1px] group h-full block"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${pillar.gradient} opacity-30 group-hover:opacity-100 transition-opacity duration-500`}
                />
                <div className="relative bg-[#050505] rounded-xl p-7 h-full z-10 w-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className={`font-mono text-xs font-semibold tracking-widest ${pillar.accent}`}
                      >
                        {pillar.num} · {pillar.tag}
                      </span>
                      <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center">
                        <Icon className={`w-4 h-4 ${pillar.accent}`} />
                      </div>
                    </div>

                    <h3 className="text-2xl font-[300] tracking-wide text-white mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-white font-[200] leading-loose opacity-80 mb-6">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-gray-400">{pillar.stack}</span>
                    <ArrowRight
                      className={`w-4 h-4 ${pillar.accent} transition-transform group-hover:translate-x-1`}
                    />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

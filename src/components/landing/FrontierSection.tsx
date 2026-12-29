import Link from 'next/link'
import { ArrowRight, Cpu, Orbit, Target } from 'lucide-react'

const FRONTIER_PILLARS = [
  {
    num: '01',
    tag: 'SpaceTech & Earth Observation',
    title: 'Space-to-Ground Intelligence',
    description:
      'Fuse satellite imagery and radar feeds with Crelligent CEN/ESA ground sensors for agriculture, pipelines, mining, and CubeSat anomaly telemetry via PRISM.',
    stack: 'ESRE OS · PRISM · CEN · OCD',
    gradient: 'from-[#38bdf8] via-[#3b82f6] to-[#8b5cf6]',
    accent: 'text-[#38bdf8]',
    icon: Orbit,
  },
  {
    num: '02',
    tag: 'Nanotechnology & Materials',
    title: 'Cleanroom & Applied Nano',
    description:
      'Protect high-value lab batches with 24/7 ESA environmental & SEM power-quality watchdogs, and co-commercialize applied nano-coatings and nano-filtration with university labs.',
    stack: 'ESA · SEM · PRISM · Foundry',
    gradient: 'from-[#22c55e] via-[#10b981] to-[#38bdf8]',
    accent: 'text-[#22c55e]',
    icon: Cpu,
  },
  {
    num: '03',
    tag: 'Robotics · Energy · Biotech',
    title: 'Deep-Tech Commercialization',
    description:
      'Solve the Lab-to-Market Valley of Death by equipping university tech-transfer offices and deep-tech hubs with Velodesk Pre-Launch WTP Validation and 7-Signal PMF scoring.',
    stack: 'Velodesk · Foundry · ESRE OS',
    gradient: 'from-[#8b5cf6] via-[#ec4899] to-[#3b82f6]',
    accent: 'text-[#a78bfa]',
    icon: Target,
  },
]

export function FrontierSection() {
  return (
    <section className="py-24 px-6 bg-[#0a0a0a] border-y border-white/5 relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 right-0 w-[560px] h-[560px] bg-[#38bdf8]/[0.05] blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[480px] h-[480px] bg-[#22c55e]/[0.04] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div className="max-w-3xl">
            <div className="section-label mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Crelligent Frontier
            </div>
            <h2 className="heading-lg mb-4">
              Extending our Operating System into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-[#22c55e] to-[#8b5cf6]">
                Space, Nanotechnology &amp; Deep-Tech.
              </span>
            </h2>
            <p
              className="text-gray-400 font-light leading-relaxed max-w-2xl"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              We don&apos;t burn capital competing with sovereign agencies on raw R&amp;D. We supply the
              edge telemetry, operational brain, and commercialization engine that emerging-tech
              ventures cannot scale without.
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
              Scope a Pilot
            </Link>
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
                      <span className={`font-mono text-xs font-semibold tracking-widest ${pillar.accent}`}>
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

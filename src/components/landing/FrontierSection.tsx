import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  BatteryCharging,
  Bot,
  Cpu,
  Dna,
  Globe,
  Leaf,
  Orbit,
  Radio,
} from 'lucide-react'

const FRONTIER_PILLARS = [
  {
    num: '01',
    tag: 'Space Exploration',
    title: 'Orbital & Ground Infrastructure',
    description:
      'Ground-station telemetry, CubeSat health monitoring, and Space-to-Ground Earth Observation fused with CEN/ESA edge nodes.',
    stack: 'ESRE OS · PRISM · CEN · OCD',
    gradient: 'from-[#38bdf8] via-[#3b82f6] to-[#8b5cf6]',
    accent: 'text-[#38bdf8]',
    icon: Orbit,
  },
  {
    num: '02',
    tag: 'Nanotechnology',
    title: 'Cleanroom & Applied Nano',
    description:
      '24/7 environmental and power-stability telemetry for African materials labs, plus university-licensed nano-coatings and filtration.',
    stack: 'ESA · SEM · PRISM · Foundry',
    gradient: 'from-[#22c55e] via-[#10b981] to-[#38bdf8]',
    accent: 'text-[#22c55e]',
    icon: Cpu,
  },
  {
    num: '03',
    tag: 'Clean Energy & Storage',
    title: 'Microgrids & Energy Intelligence',
    description:
      'Circuit-level solar, battery, and green-hydrogen monitoring with inverter anomaly alerts and automated load intelligence.',
    stack: 'SEM · CEN · PRISM',
    gradient: 'from-[#f59e0b] via-[#fbbf24] to-[#22c55e]',
    accent: 'text-[#fbbf24]',
    icon: BatteryCharging,
  },
  {
    num: '04',
    tag: 'Robotics & Drones',
    title: 'Autonomous Fleet Systems',
    description:
      'Fleet telemetry, anomaly detection, and mission command for medical delivery, precision agriculture, mining, and pipeline drones.',
    stack: 'PRISM · OCD · ESRE OS',
    gradient: 'from-[#ec4899] via-[#a855f7] to-[#3b82f6]',
    accent: 'text-[#f472b6]',
    icon: Bot,
  },
  {
    num: '05',
    tag: 'Biotech & MedTech',
    title: 'GMP Cleanrooms & Cold-Chain',
    description:
      'Continuous pharmaceutical and vaccine cold-chain compliance plus Velodesk commercialization proof for African biotech spinouts.',
    stack: 'ESA · PRISM · Velodesk',
    gradient: 'from-[#14b8a6] via-[#22c55e] to-[#38bdf8]',
    accent: 'text-[#2dd4bf]',
    icon: Dna,
  },
  {
    num: '06',
    tag: 'Sovereign AI & Edge',
    title: 'Offline-Capable Edge Compute',
    description:
      'Low-power on-device AI built for unstable grids, African industrial & local-language datasets, and agentic OS orchestration.',
    stack: 'CEN · ESRE OS · Core',
    gradient: 'from-[#8b5cf6] via-[#6366f1] to-[#38bdf8]',
    accent: 'text-[#a78bfa]',
    icon: Globe,
  },
  {
    num: '07',
    tag: 'Climate & Water Tech',
    title: 'Audit-Grade Carbon MRV',
    description:
      'Satellite Earth Observation fused with ESA ground sensors to unlock verified African carbon markets and smart water security.',
    stack: 'ESRE OS · ESA · PRISM',
    gradient: 'from-[#10b981] via-[#34d399] to-[#0ea5e9]',
    accent: 'text-[#34d399]',
    icon: Leaf,
  },
  {
    num: '08',
    tag: 'Next-Gen Comms & Quantum',
    title: 'Sovereign Comms & Sensing',
    description:
      'Satellite-terrestrial hybrid connectivity, ground-station telemetry, and subsurface mineral & water sensing commercialization.',
    stack: 'PRISM · OCD · Foundry',
    gradient: 'from-[#3b82f6] via-[#06b6d4] to-[#8b5cf6]',
    accent: 'text-[#60a5fa]',
    icon: Radio,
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
                Africa&apos;s breakthroughs across 8 Frontier Arenas.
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
                  From orbital ground-station arrays and cleanroom sensing to clean energy, robotics,
                  biotech, sovereign AI, and carbon MRV — engineered for African breakthroughs.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 backdrop-blur-md px-3.5 py-1.5 font-mono text-[11px] text-emerald-300 shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                8 Active Frontier Arenas
              </span>
            </div>
          </div>
        </div>

        {/* 8 Frontier Arena Cards (4x2 on Desktop, 2x4 on Tablet) */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {FRONTIER_PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <Link
                key={pillar.num}
                href="/frontier"
                className="relative rounded-xl overflow-hidden p-[1px] group h-full block"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${pillar.gradient} opacity-25 group-hover:opacity-100 transition-opacity duration-500`}
                />
                <div className="relative bg-[#050505] rounded-xl p-6 h-full z-10 w-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`font-mono text-[10px] font-semibold uppercase tracking-widest ${pillar.accent}`}
                      >
                        {pillar.num} · {pillar.tag}
                      </span>
                      <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0">
                        <Icon className={`w-4 h-4 ${pillar.accent}`} />
                      </div>
                    </div>

                    <h3 className="text-lg font-[400] tracking-wide text-white mb-2.5 leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-[13px] text-white font-[200] leading-relaxed opacity-75 mb-5">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-white/[0.08] flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-gray-400">{pillar.stack}</span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 ${pillar.accent} transition-transform group-hover:translate-x-1 shrink-0`}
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

import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Navigation } from '@/components/shared/Navigation'
import { Footer } from '@/components/shared/Footer'
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  Orbit,
  Radio,
  Target,
  Zap,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Crelligent Frontier — Africa’s Infrastructure for Space, Nano & Deep-Tech',
  description:
    'Building the resources, telemetry infrastructure, and operating foundation for Africa to achieve breakthroughs across space exploration, nanotechnology, clean energy, robotics, biotech, sovereign AI, climate MRV, and next-gen communications.',
}

const ARCHITECTURE_LAYERS = [
  {
    step: 'LAYER 01',
    title: 'Edge Sensing & Hardware',
    stack: 'CEN · ESA · SEM · CEP · OCD',
    description:
      'Industrial-grade environmental, power-quality, and machine-level telemetry engineered to survive unstable grids, cleanrooms, and remote field deployments.',
    icon: Cpu,
  },
  {
    step: 'LAYER 02',
    title: 'Anomaly & Operations Brain',
    stack: 'PRISM · ESRE OS (L1–L5)',
    description:
      'Real-time anomaly detection and 5-layer enterprise operating intelligence that fuse satellite feeds, cleanroom sensors, and financial/operational KPIs.',
    icon: Radio,
  },
  {
    step: 'LAYER 03',
    title: 'Deep-Tech Commercialization',
    stack: 'Velodesk · Crelligent Foundry',
    description:
      'Pre-launch Willingness-to-Pay validation, 7-Signal PMF scoring, and venture co-building so breakthrough science never dies in the Lab-to-Market Valley of Death.',
    icon: Target,
  },
]

const FRONTIER_DOMAINS = [
  {
    num: '01',
    badge: 'SPACE EXPLORATION & SPACETECH',
    title: 'Downstream Space-to-Ground Intelligence & Mission Telemetry',
    accent: 'text-sky-400',
    border: 'border-sky-500/25',
    bg: 'from-sky-500/[0.08]',
    summary:
      'Over 75% of the global space economy lives in downstream data and ground infrastructure, not launch vehicles. Crelligent bridges orbital data with physical ground operations.',
    plays: [
      {
        heading: 'Space-to-Ground ESRE OS',
        detail:
          'Fuse satellite Earth Observation & SAR imagery (Sentinel, Planet, Spire) with Crelligent CEN/ESA ground sensors for precision agriculture, oil & gas pipeline leak detection, mining, and maritime logistics.',
      },
      {
        heading: 'CubeSat & Ground-Station Telemetry (PRISM + OCD)',
        detail:
          'Affordable real-time anomaly detection and mission-health command displays for university CubeSat teams, smallsat operators, and national space agencies (NASRDA, SANSA).',
      },
    ],
    stack: ['ESRE OS', 'PRISM', 'CEN', 'OCD'],
  },
  {
    num: '02',
    badge: 'NANOTECHNOLOGY & ADVANCED MATERIALS',
    title: 'Cleanroom Telemetry & Applied Nano Commercialization',
    accent: 'text-emerald-400',
    border: 'border-emerald-500/25',
    bg: 'from-emerald-500/[0.08]',
    summary:
      'Nanotech labs rarely fail on physics — they fail on microscopic process drift and commercial distribution. Crelligent provides both the watchdog and the market bridge.',
    plays: [
      {
        heading: 'Cleanroom & Lab Watchdog (ESA + SEM + PRISM)',
        detail:
          'Continuous monitoring of temperature, humidity, air particulates, and circuit-level voltage spikes so nano-fabrication, pharma, and materials labs stop losing high-value batches to silent drift.',
      },
      {
        heading: 'License-and-Commercialize Applied Nano (Foundry)',
        detail:
          'Partner with university materials labs to commercialize high-demand applied nanotech across Africa — anti-dust solar nano-coatings (yield verified by SEM), nano-membrane water filtration, and cold-chain thermal packaging.',
      },
    ],
    stack: ['ESA', 'SEM', 'PRISM', 'Foundry'],
  },
  {
    num: '03',
    badge: 'CLEAN ENERGY, MICROGRIDS & ENERGY STORAGE',
    title: 'Circuit-Level Telemetry for Decentralized Power & Storage',
    accent: 'text-amber-400',
    border: 'border-amber-500/25',
    bg: 'from-amber-500/[0.08]',
    summary:
      'Reliable power is Africa’s #1 economic multiplier. As the continent leapfrogs straight to decentralized solar, battery storage, and green hydrogen, Crelligent delivers the telemetry brain.',
    plays: [
      {
        heading: 'Smart Microgrid & Battery Health (SEM + CEN + PRISM)',
        detail:
          'Non-invasive circuit-level monitoring across solar arrays, inverters, generators, and battery banks — flagging cell degradation, voltage anomalies, and theft in real time.',
      },
      {
        heading: 'Automated Load & ESG Yield Intelligence',
        detail:
          'Optimize energy dispatch and produce bankable, audit-ready power and carbon performance data for IPPs, mini-grid developers, and green infrastructure financiers.',
      },
    ],
    stack: ['SEM', 'CEN', 'PRISM', 'ESRE OS'],
  },
  {
    num: '04',
    badge: 'AUTONOMOUS ROBOTICS & DRONE SYSTEMS',
    title: 'Fleet Telemetry & Mission Command for Autonomous Operations',
    accent: 'text-pink-400',
    border: 'border-pink-500/25',
    bg: 'from-pink-500/[0.08]',
    summary:
      'Across vast African terrains, autonomous drones and industrial robotics unlock medical delivery, precision agriculture, mining, and pipeline inspection — when backed by resilient command infrastructure.',
    plays: [
      {
        heading: 'Fleet Health & Anomaly Watchdog (PRISM + OCD)',
        detail:
          'Monitor battery telemetry, actuator drift, flight-path anomalies, and maintenance windows from a unified Operations Command Display.',
      },
      {
        heading: 'Autonomous Dispatch & Regulatory Governance (ESRE OS)',
        detail:
          'Integrate mission scheduling, compliance logs, and unit-economics tracking so robotics operators scale from single pilots to continent-wide fleets.',
      },
    ],
    stack: ['PRISM', 'OCD', 'CEP', 'ESRE OS'],
  },
  {
    num: '05',
    badge: 'BIOTECHNOLOGY & COLD-CHAIN MEDTECH',
    title: 'GMP Cleanroom Compliance & Biotech Commercialization',
    accent: 'text-teal-400',
    border: 'border-teal-500/25',
    bg: 'from-teal-500/[0.08]',
    summary:
      'Africa’s push toward local vaccine production, pharmaceutical manufacturing, and genomics requires unbroken cold-chain integrity and disciplined lab-to-market execution.',
    plays: [
      {
        heading: '24/7 Cleanroom & Cold-Chain Assurance (ESA + PRISM)',
        detail:
          'Continuous thermal, humidity, and air-quality telemetry across pharma plants, biobanks, and medical cold chains to eliminate spoilage and prove GMP compliance.',
      },
      {
        heading: 'Biotech & MedTech Venture Validation (Velodesk)',
        detail:
          'Equip African life-science spinouts and diagnostics teams with Pre-Launch WTP Validation and investor data rooms to accelerate institutional funding.',
      },
    ],
    stack: ['ESA', 'PRISM', 'Velodesk', 'Foundry'],
  },
  {
    num: '06',
    badge: 'SOVEREIGN AI & EDGE COMPUTE',
    title: 'Offline-Capable Edge AI Built for African Realities',
    accent: 'text-violet-400',
    border: 'border-violet-500/25',
    bg: 'from-violet-500/[0.08]',
    summary:
      'Cloud-only AI breaks down under intermittent connectivity and unstable power. Crelligent engineers resilient edge intelligence rooted in African industrial and informal-economy realities.',
    plays: [
      {
        heading: 'Resilient Edge Inference (CEN + ESRE OS)',
        detail:
          'Run local anomaly detection, industrial telemetry, and agentic workflows directly at the edge over unstable power and low-bandwidth cellular or LoRa links.',
      },
      {
        heading: 'African Industrial & Informal-Economy Datasets (Core)',
        detail:
          'Combine Crelligent Core behavioral intelligence with enterprise L1–L5 telemetry to power domain-specific AI models tailored to African markets.',
      },
    ],
    stack: ['CEN', 'ESRE OS', 'Core', 'PRISM'],
  },
  {
    num: '07',
    badge: 'CLIMATE TECH, WATER SECURITY & CARBON MRV',
    title: 'Audit-Grade Measurement, Reporting & Verification (MRV)',
    accent: 'text-emerald-300',
    border: 'border-emerald-400/25',
    bg: 'from-emerald-400/[0.08]',
    summary:
      'Unlocking billions in global climate finance and high-integrity carbon markets for Africa requires tamper-proof, continuous proof from both orbit and the ground.',
    plays: [
      {
        heading: 'Space-to-Ground Carbon MRV (ESRE OS + ESA)',
        detail:
          'Fuse satellite vegetation/land-use data with ground-level environmental sensors to produce audit-grade carbon credit verification and climate-resilience metrics.',
      },
      {
        heading: 'Smart Water & Agricultural Resource Telemetry',
        detail:
          'Instrument water treatment, irrigation, and industrial conservation systems to cut waste and prove measurable environmental impact.',
      },
    ],
    stack: ['ESRE OS', 'ESA', 'PRISM', 'CEN'],
  },
  {
    num: '08',
    badge: 'NEXT-GEN COMMUNICATIONS & QUANTUM SENSING',
    title: 'Sovereign Connectivity & Deep-Science Commercialization',
    accent: 'text-blue-400',
    border: 'border-blue-500/25',
    bg: 'from-blue-500/[0.08]',
    summary:
      'Preparing Africa for the next decade of satellite-terrestrial hybrid communications and non-invasive subsurface mineral and water sensing.',
    plays: [
      {
        heading: 'Hybrid Ground-Station & Network Telemetry (PRISM + OCD)',
        detail:
          'Real-time signal health, interference anomaly alerts, and uptime governance for satellite-terrestrial backhaul and remote rural connectivity nodes.',
      },
      {
        heading: 'University Deep-Physics Licensing & Venture Studio (Foundry)',
        detail:
          'Partner with African physics, telecoms, and engineering faculties to validate commercial demand on Velodesk and spin out sovereign sensing technologies.',
      },
    ],
    stack: ['PRISM', 'OCD', 'Velodesk', 'Foundry'],
  },
]

const ROADMAP = [
  {
    phase: 'PHASE 01',
    horizon: '0 – 12 Months',
    title: 'Picks, Shovels & Cashflow Wedge',
    points: [
      'Deploy ESA + SEM + PRISM into industrial plants, solar farms, cold chains, and university cleanrooms.',
      'Embed Velodesk Pre-Launch WTP Validation inside deep-tech accelerators and university tech-transfer offices.',
      'Generate immediate SaaS + hardware revenue while building proprietary telemetry datasets.',
    ],
  },
  {
    phase: 'PHASE 02',
    horizon: '12 – 24 Months',
    title: 'Space-to-Ground & Applied Nano JVs',
    points: [
      'Integrate live satellite Earth Observation APIs into ESRE OS for enterprise Space-to-Ground intelligence.',
      'Sign 1–2 university licensing joint ventures for applied nano-coatings (solar yield) or nano-filtration.',
      'Launch CubeSat & ground-station telemetry pilots with regional space agencies and engineering faculties.',
    ],
  },
  {
    phase: 'PHASE 03',
    horizon: '24+ Months',
    title: 'Crelligent Frontier Ventures',
    points: [
      'Spin out co-built deep-tech ventures validated on Velodesk and operated on ESRE OS from Day 1.',
      'Own vertical IP, specialized edge hardware, and institutional equity stakes without pure-R&D burn.',
      'Establish Crelligent as Africa’s premier bridge between frontier science and industrial execution.',
    ],
  },
]

export default function FrontierPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      <Navigation />

      <main className="flex-1 pt-28 pb-24">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-white/[0.07]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(700px 380px at 80% 10%, rgba(56, 189, 248, 0.14), transparent 70%), radial-gradient(560px 340px at 15% 90%, rgba(34, 197, 94, 0.09), transparent 70%)',
            }}
          />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-16 md:py-24">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300 mb-6">
              <Orbit className="w-3.5 h-3.5" />
              Crelligent Frontier · Deep-Tech &amp; Emerging Systems
            </div>

            <h1 className="max-w-4xl text-4xl font-light tracking-tight font-outfit text-white sm:text-6xl leading-[1.08] mb-6">
              The Infrastructure &amp; Foundation for Africa&apos;s Breakthroughs in{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-emerald-300 to-indigo-400 font-normal">
                Space, Nanotechnology &amp; Deep-Tech.
              </span>
            </h1>

            <p className="max-w-2xl text-base sm:text-lg text-gray-400 leading-relaxed mb-10">
              Crelligent Frontier exists to provide the resources, telemetry infrastructure, and
              commercialization foundation required for African researchers, institutions, and
              founders to achieve world-class breakthroughs across space exploration, nanotechnology,
              robotics, and emerging systems.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Link
                href="/onboarding"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-gray-200 transition"
              >
                Scope a Frontier Pilot
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://velodesk.crelligent.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white hover:bg-white/[0.09] transition"
              >
                Validate Deep-Tech Demand on Velodesk
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#050505]">
              <div className="relative aspect-[16/9] max-h-[540px] w-full">
                <Image
                  src="/images/frontier-orbital-telemetry.jpg"
                  alt="Crelligent Frontier — Space-to-Ground Orbital Telemetry and Ground-Station Antenna Arrays across Africa"
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover object-center"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
              </div>
            </div>
          </div>
        </section>

        {/* 3-Layer Frontier Stack */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 py-20 border-b border-white/[0.07]">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#22c55e] mb-3">
              The Crelligent Advantage
            </div>
            <h2 className="text-3xl sm:text-4xl font-light font-outfit text-white mb-4">
              Three integrated layers deep-tech ventures cannot scale without
            </h2>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              Instead of burning capital competing with sovereign agencies on raw R&amp;D, Crelligent
              powers the highest-leverage infrastructure beneath every emerging-tech vertical.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARCHITECTURE_LAYERS.map((layer) => {
              const Icon = layer.icon
              return (
                <div
                  key={layer.step}
                  className="rounded-2xl border border-white/10 bg-white/[0.025] p-7 flex flex-col justify-between hover:border-white/20 transition"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-[11px] font-semibold tracking-widest text-gray-400">
                        {layer.step}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-sky-400">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-xl font-medium text-white mb-2 font-outfit">{layer.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed mb-6">{layer.description}</p>
                  </div>
                  <div className="pt-4 border-t border-white/[0.08] font-mono text-xs text-sky-300">
                    {layer.stack}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* 3 Frontier Verticals */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 py-20 border-b border-white/[0.07]">
          <div className="max-w-2xl mb-14">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-400 mb-3">
              Active Frontier Arenas
            </div>
            <h2 className="text-3xl sm:text-4xl font-light font-outfit text-white mb-4">
              Eight Frontier Arenas Where Crelligent Builds Africa&apos;s Backbone
            </h2>
          </div>

          <div className="space-y-8">
            {FRONTIER_DOMAINS.map((domain) => (
              <div
                key={domain.num}
                className={`rounded-3xl border ${domain.border} bg-gradient-to-br ${domain.bg} via-white/[0.02] to-transparent p-7 md:p-10`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className={`font-mono text-xs font-bold tracking-[0.16em] ${domain.accent}`}>
                    {domain.num} · {domain.badge}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {domain.stack.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-[11px] text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-light font-outfit text-white mb-3">
                  {domain.title}
                </h3>
                <p className="max-w-3xl text-sm sm:text-base text-gray-300 leading-relaxed mb-8">
                  {domain.summary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {domain.plays.map((play) => (
                    <div
                      key={play.heading}
                      className="rounded-2xl border border-white/[0.08] bg-[#050505]/75 p-6"
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-white mb-2">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 ${domain.accent}`} />
                        {play.heading}
                      </div>
                      <p className="text-sm text-gray-400 leading-relaxed">{play.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3-Phase Disciplined Roadmap */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 py-20 border-b border-white/[0.07]">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400 mb-3">
              Capital-Disciplined Execution
            </div>
            <h2 className="text-3xl sm:text-4xl font-light font-outfit text-white mb-4">
              How we build frontier leverage without pure-R&amp;D burn
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ROADMAP.map((item) => (
              <div
                key={item.phase}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs font-bold text-emerald-400">{item.phase}</span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 text-[11px] text-gray-300">
                      {item.horizon}
                    </span>
                  </div>
                  <h3 className="text-xl font-medium text-white font-outfit mb-4">{item.title}</h3>
                  <ul className="space-y-3">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-gray-400 leading-relaxed">
                        <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-1" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Institutional & Research Partnership CTA */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 pt-20">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-sky-500/[0.1] via-white/[0.03] to-emerald-500/[0.1] p-8 md:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300 mb-3">
                <Globe className="w-3.5 h-3.5" />
                Research Institutes · Space Agencies · Deep-Tech Accelerators
              </div>
              <h2 className="text-2xl sm:text-4xl font-light font-outfit text-white mb-3">
                Ready to deploy telemetry or commercialize frontier research?
              </h2>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Partner with Crelligent Frontier to pilot Space-to-Ground ESRE OS, monitor critical
                cleanrooms with ESA + PRISM, or equip your deep-tech founders with Velodesk WTP
                validation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black hover:bg-gray-200 transition"
              >
                Partner With Frontier
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/intelligent-systems"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-black/40 px-6 py-3.5 text-sm font-medium text-white hover:bg-white/10 transition"
              >
                <Layers className="w-4 h-4" />
                Explore Hardware Suite
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

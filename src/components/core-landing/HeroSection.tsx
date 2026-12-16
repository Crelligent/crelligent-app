import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCheck, ShieldCheck } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative pt-28 pb-16 lg:pt-32 lg:pb-24 px-6 lg:px-8 bg-[#050505] overflow-hidden border-b border-white/[0.06]">
      {/* Subtle architectural radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[640px] h-[520px] rounded-full bg-emerald-500/[0.06] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[520px] h-[420px] rounded-full bg-blue-500/[0.06] blur-[120px]"
      />

      <div className="max-w-[1280px] mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Crisp Editorial Copy & High-Contrast CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <p
              className="text-[11px] font-medium uppercase tracking-[0.24em] text-emerald-400/90"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Crelligent Core · Informal Economy Intelligence
            </p>

            <h1
              className="text-4xl sm:text-5xl lg:text-[58px] leading-[1.06] font-[300] text-white tracking-[-0.025em]"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Your business runs on memory.{' '}
              <span className="text-white/75">We give it a brain.</span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-zinc-300 font-[300] max-w-xl">
              Crelligent Core turns everyday WhatsApp messages from market traders, wholesalers, and micro-enterprises
              into structured financial ledgers, debtor tracking, and a bankable{' '}
              <span className="text-white font-[400]">ESRE Vitals Score</span>.
            </p>

            <div
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <Link
                href="#traders"
                className="px-7 py-3.5 bg-white hover:bg-zinc-100 text-[#050505] font-medium rounded-full text-sm tracking-wide transition-colors inline-flex items-center justify-center gap-2 shadow-sm"
              >
                Try Live WhatsApp Bot
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#partners"
                className="px-7 py-3.5 bg-white/[0.04] border border-white/15 text-white hover:bg-white/[0.09] font-[400] rounded-full text-sm tracking-wide transition-colors inline-flex items-center justify-center"
              >
                Partner With Us
              </Link>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400 tracking-wide">
              <span>Works on any phone</span>
              <span className="text-white/20">•</span>
              <span>No app download</span>
              <span className="text-white/20">•</span>
              <span>English &amp; Nigerian Pidgin</span>
            </div>
          </div>

          {/* Right Column: Editorial African Merchant Visual + Floating WhatsApp-to-Vitals Overlay */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/12 bg-zinc-900 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] aspect-[4/3]">
              <Image
                src="/core-hero-merchant.jpg"
                alt="Nigerian merchant managing daily inventory and sales on WhatsApp with Crelligent Core"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              {/* Subtle editorial vignette for crisp card contrast */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/15 to-transparent"
              />

              {/* Top-Left Floating WhatsApp Input Card */}
              <div className="hidden sm:block absolute top-4 left-4 max-w-[270px] rounded-xl bg-[#0b141a]/90 backdrop-blur-md border border-white/15 p-3 shadow-xl">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-emerald-400 mb-1.5">
                  <span>WhatsApp · Trader Input</span>
                  <CheckCheck className="w-3.5 h-3.5 text-sky-400" />
                </div>
                <p className="text-xs text-white leading-snug">
                  “I sell 4 bags rice ₦320k transfer. Mama Chidi carry 3 cartons on credit ₦24k.”
                </p>
              </div>

              {/* Bottom Floating ESRE Vitals Intelligence Strip */}
              <div className="absolute inset-x-4 bottom-4 rounded-xl bg-[#0a0d12]/90 backdrop-blur-md border border-white/15 p-4 shadow-2xl">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                        ESRE Vitals Score
                      </p>
                      <p className="text-sm font-medium text-white">
                        742 <span className="text-zinc-400 font-normal">/ 850</span>{' '}
                        <span className="ml-1.5 text-[11px] font-medium text-emerald-400">Resilient</span>
                      </p>
                    </div>
                  </div>

                  <div className="text-right border-l border-white/10 pl-4">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                      Net Cashflow
                    </p>
                    <p className="text-sm font-mono font-semibold text-emerald-400">+₦143,000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

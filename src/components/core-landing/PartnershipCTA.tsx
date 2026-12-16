import Link from 'next/link'
import { ArrowRight, Layers } from 'lucide-react'

export function PartnershipCTA() {
  return (
    <section
      id="contact"
      className="py-24 px-6 lg:px-8 bg-[#090b0f] border-y border-white/[0.06] relative overflow-hidden scroll-mt-20"
    >
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/[0.07] via-transparent to-sky-500/[0.07]" />
      </div>

      <div className="max-w-[800px] mx-auto text-center relative z-10">
        <h2
          className="text-3xl sm:text-5xl lg:text-[56px] font-[300] text-white tracking-tight mb-6 leading-[1.08]"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          The grassroots economy is ready.
          <br />
          Are you?
        </h2>

        <p className="text-lg sm:text-xl text-zinc-300 font-[300] mb-10 leading-relaxed">
          Stop underwriting on guesswork. Partner with Crelligent Core to deploy capital and distribution with real-time
          cashflow visibility and structured ESRE Vitals intelligence.
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          <a
            href="mailto:core@crelligent.com?subject=Crelligent%20Core%20Institutional%20Partnership"
            className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-zinc-100 text-[#050505] font-medium rounded-full text-sm tracking-wide transition-colors shadow-md flex items-center justify-center gap-2 group"
          >
            Contact Institutional Sales
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <Link
            href="#data"
            className="w-full sm:w-auto px-8 py-4 bg-white/[0.04] border border-white/15 text-white hover:bg-white/[0.09] font-[400] rounded-full text-sm tracking-wide transition-all flex items-center justify-center gap-2"
          >
            <Layers className="w-4 h-4" />
            Explore Layer 7 Data Model
          </Link>
        </div>
      </div>
    </section>
  )
}

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function TheVitalsCheck() {
  return (
    <section className="relative py-28 px-6 lg:px-8 bg-[#090b0f] overflow-hidden flex items-center justify-center text-center border-y border-white/[0.06]">
      <div className="absolute inset-0 opacity-25 pointer-events-none flex items-center justify-center">
        <div className="w-[720px] h-[360px] bg-gradient-to-r from-emerald-500/20 to-sky-500/20 blur-[110px] rounded-full" />
      </div>

      <div className="max-w-[780px] mx-auto relative z-10">
        <h2
          className="text-3xl sm:text-5xl lg:text-[54px] font-[300] text-white tracking-tight mb-6 leading-[1.1]"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          How healthy is your business? Let&apos;s check.
        </h2>
        <p className="text-lg sm:text-xl text-zinc-300 font-[300] mb-10 max-w-2xl mx-auto leading-relaxed">
          A free, 3-minute diagnostic tool that tells you exactly where your operations and cash are leaking — and how
          to fix them before they become a crisis.
        </p>
        <Link
          href="/diagnostic"
          className="inline-flex items-center gap-3 px-8 py-4 bg-white hover:bg-zinc-100 text-[#050505] font-medium rounded-full text-sm tracking-wide transition-colors shadow-md group"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          Take the Free AEHI Vitals Check
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  )
}

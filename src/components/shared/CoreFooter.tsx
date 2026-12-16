import Link from 'next/link'
import Image from 'next/image'

export function CoreFooter() {
  return (
    <footer
      className="bg-[#050505] text-white pt-16 pb-10 border-t border-white/10 font-sans"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Column 1: Brand */}
          <div className="space-y-5">
            <Link href="/core" className="flex items-center gap-2.5 group">
              <Image
                src="/logo.png"
                alt="Crelligent Core"
                width={32}
                height={32}
                className="w-8 h-8 opacity-95 group-hover:opacity-100 transition-opacity"
              />
              <div className="flex flex-col">
                <span className="text-white text-lg font-[400] tracking-tight leading-none">Crelligent</span>
                <span className="text-emerald-400 text-[10px] font-semibold tracking-[0.22em] uppercase mt-0.5">
                  Core
                </span>
              </div>
            </Link>
            <div>
              <p className="text-zinc-200 text-sm font-[300] leading-relaxed mb-2">
                Survival intelligence for the grassroots economy.
              </p>
              <p className="text-zinc-400 text-xs font-[300] leading-relaxed">
                A business unit of Crelligent Limited,
                <br />a Chavion Holdings company.
              </p>
            </div>
          </div>

          {/* Column 2: Platform */}
          <div>
            <h4 className="text-white text-sm font-medium tracking-wide mb-5">Platform</h4>
            <ul className="space-y-3 text-sm text-zinc-300 font-[300]">
              <li>
                <Link href="#traders" className="hover:text-emerald-400 transition-colors">
                  Live Vitals Bot Simulator
                </Link>
              </li>
              <li>
                <Link href="#partners" className="hover:text-emerald-400 transition-colors">
                  For MFBs &amp; Distributors
                </Link>
              </li>
              <li>
                <Link href="#data" className="hover:text-emerald-400 transition-colors">
                  The Layer 7 Data Model
                </Link>
              </li>
              <li>
                <Link href="/diagnostic" className="hover:text-emerald-400 transition-colors">
                  Free AEHI Diagnostic
                </Link>
              </li>
              <li>
                <Link href="/aehi" className="hover:text-emerald-400 transition-colors">
                  African Enterprise Health Index
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-white text-sm font-medium tracking-wide mb-5">Contact</h4>
            <ul className="space-y-3 text-sm text-zinc-300 font-[300]">
              <li>
                <a href="mailto:core@crelligent.com" className="hover:text-emerald-400 transition-colors">
                  core@crelligent.com
                </a>
              </li>
              <li>
                <Link href="/" className="hover:text-emerald-400 transition-colors">
                  crelligent.com
                </Link>
              </li>
              <li className="text-zinc-400 pt-1">Lagos, Nigeria</li>
            </ul>
          </div>

          {/* Column 4: Governance & Trust */}
          <div>
            <h4 className="text-white text-sm font-medium tracking-wide mb-5">Governance &amp; Trust</h4>
            <ul className="space-y-3 text-sm text-zinc-300 font-[300]">
              <li className="flex items-center gap-2 text-zinc-200">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                NDPR Compliant Data Architecture
              </li>
              <li>
                <Link href="/aehi/methodology" className="hover:text-emerald-400 transition-colors">
                  ESRE Methodology &amp; Privacy
                </Link>
              </li>
              <li>
                <a
                  href="mailto:core@crelligent.com?subject=Crelligent%20Core%20Data%20Governance%20Enquiry"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Request Trader Data Charter
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-zinc-400 font-[300]">
          <p>© 2026 Crelligent Core · A business unit of Crelligent Limited · All rights reserved</p>
          <p className="text-center lg:text-right">
            Committed to the ethical collection, anonymisation, and consent-based use of informal sector data.
          </p>
        </div>
      </div>
    </footer>
  )
}

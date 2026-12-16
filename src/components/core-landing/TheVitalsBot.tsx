'use client'

import React, { useState } from 'react'
import { WhatsAppSimulator, type ParsedLedgerItem } from '@/components/shared/WhatsAppSimulator'
import { TrendingUp, Wallet, AlertCircle, CheckCircle2 } from 'lucide-react'

const FEATURES = [
  {
    title: 'Record sales via voice or text.',
    body: 'No complex ledgers. Text the bot in English or Nigerian Pidgin — it automatically categorises the item, quantity, payment method, and cash inflow.',
  },
  {
    title: 'Track debtors without the drama.',
    body: '“Mama Nkechi owes me 24k.” Core logs the balance immediately, updates it automatically when she pays back, and sends polite repayment reminders.',
  },
  {
    title: 'Real-time stock & cashflow alerts.',
    body: 'See daily net cashflow and fast-moving inventory velocity before stockouts or silent cash leaks hurt the business.',
  },
  {
    title: 'Build a bankable ESRE Vitals Score.',
    body: 'Consistent daily logging converts informal WhatsApp activity into a verified 0–850 financial identity that MFBs and distributors trust.',
  },
]

function fmtNaira(n: number) {
  const sign = n < 0 ? '-' : ''
  return `${sign}₦${Math.abs(Math.round(n)).toLocaleString('en-NG')}`
}

export function TheVitalsBot() {
  const [ledger, setLedger] = useState<ParsedLedgerItem[]>([])
  const [activeIdx, setActiveIdx] = useState(0)

  const handleParsed = (entry: ParsedLedgerItem) => {
    setLedger((prev) => [entry, ...prev].slice(0, 8))
  }

  const totalSales = ledger
    .filter((e) => e.intent === 'log_sale' || e.intent === 'log_debt_repayment')
    .reduce((sum, e) => sum + e.amount, 0)
  const totalOutflow = ledger
    .filter((e) => e.intent === 'log_restock' || e.intent === 'log_expense')
    .reduce((sum, e) => sum + e.amount, 0)
  const totalDebtors = Math.max(
    0,
    ledger.filter((e) => e.intent === 'log_debtor').reduce((sum, e) => sum + e.amount, 0) -
      ledger.filter((e) => e.intent === 'log_debt_repayment').reduce((sum, e) => sum + e.amount, 0),
  )
  const netCashflow = totalSales - totalOutflow

  return (
    <section
      id="traders"
      className="py-20 lg:py-24 px-6 lg:px-8 bg-[#090b0f] border-b border-white/[0.06] relative scroll-mt-20"
    >
      {/* Also anchor #how-it-works cleanly here */}
      <div id="how-it-works" className="absolute -top-20" aria-hidden="true" />

      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-2xl mb-12">
          <span
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-emerald-400 mb-3 block"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Live Interactive Simulator · ESRE Vitals Bot
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-[300] text-white tracking-tight"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Manage your business. Just by chatting.
          </h2>
          <p className="text-base text-zinc-300 font-[300] mt-3 leading-relaxed">
            Test the live AI engine below — click any sample Nigerian trader message or type your own and watch Core
            structure the financial ledger in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Working WhatsApp Simulator */}
          <div className="lg:col-span-5">
            <WhatsAppSimulator onParsed={handleParsed} />
          </div>

          {/* Right: Live Mini-Ledger + Crisp High-Contrast Feature Cards */}
          <div className="lg:col-span-7 space-y-6">
            {/* Live Structured Output Strip */}
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
              <div className="flex items-center justify-between mb-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-400">
                  Live Structured Ledger Output
                </p>
                <span className="text-[11px] text-emerald-400 font-mono">
                  {ledger.length} {ledger.length === 1 ? 'entry' : 'entries'} logged
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl bg-[#050505] border border-white/8 p-3.5">
                  <div className="flex items-center justify-between text-zinc-400 text-[10px] uppercase tracking-wider mb-1">
                    <span>Sales</span>
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <p className="text-base font-mono font-semibold text-white">{fmtNaira(totalSales)}</p>
                </div>
                <div className="rounded-xl bg-[#050505] border border-white/8 p-3.5">
                  <div className="flex items-center justify-between text-zinc-400 text-[10px] uppercase tracking-wider mb-1">
                    <span>Outflow</span>
                    <Wallet className="w-3.5 h-3.5 text-sky-400" />
                  </div>
                  <p className="text-base font-mono font-semibold text-white">{fmtNaira(totalOutflow)}</p>
                </div>
                <div className="rounded-xl bg-[#050505] border border-white/8 p-3.5">
                  <div className="flex items-center justify-between text-zinc-400 text-[10px] uppercase tracking-wider mb-1">
                    <span>Net Cash</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <p className={`text-base font-mono font-semibold ${netCashflow >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {fmtNaira(netCashflow)}
                  </p>
                </div>
                <div className="rounded-xl bg-[#050505] border border-white/8 p-3.5">
                  <div className="flex items-center justify-between text-zinc-400 text-[10px] uppercase tracking-wider mb-1">
                    <span>Debtors</span>
                    <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                  <p className="text-base font-mono font-semibold text-amber-300">{fmtNaira(totalDebtors)}</p>
                </div>
              </div>

              {ledger.length > 0 && (
                <div className="mt-4 pt-3 border-t border-white/8 space-y-2">
                  {ledger.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-xs bg-[#050505]/80 rounded-lg px-3 py-2 border border-white/6">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/20 shrink-0">
                          {item.intent.replace('log_', '')}
                        </span>
                        <span className="text-zinc-200 truncate capitalize">
                          {item.item}
                          {item.counterparty ? ` · ${item.counterparty}` : ''}
                        </span>
                      </div>
                      <span className="font-mono font-medium text-white ml-3 shrink-0">
                        {item.amount > 0 ? fmtNaira(item.amount) : '—'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 4 High-Contrast Capability Cards (replaces dim opacity-30 scroll blocks) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FEATURES.map((f, i) => (
                <button
                  key={f.title}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  className={`text-left rounded-xl p-5 border transition-all cursor-pointer ${
                    activeIdx === i
                      ? 'bg-white/[0.05] border-emerald-400/40'
                      : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                  }`}
                >
                  <p className="text-[11px] font-mono text-emerald-400/90 mb-2">0{i + 1}</p>
                  <h3
                    className="text-lg font-[400] text-white mb-2 leading-snug"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {f.title}
                  </h3>
                  <p className="text-sm text-zinc-300 font-[300] leading-relaxed">{f.body}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

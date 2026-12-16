'use client'

import { useState } from 'react'
import { Check, Copy, Mail, Printer } from 'lucide-react'

export function CohortShareBox({
  partnerName,
  inviteUrl,
  minGroupSize,
  canPrint = false,
}: {
  partnerName: string
  inviteUrl: string
  minGroupSize: number
  canPrint?: boolean
}) {
  const [copiedLink, setCopiedLink] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const emailTemplate = `Subject: Invitation: Benchmark your enterprise in the African Enterprise Health Index (AEHI)\n\nDear CEO,\n\n${partnerName} has partnered with Crelligent's African Enterprise Health Index (AEHI) to benchmark operating maturity across Nigerian mid-market enterprises.\n\nPlease take the free ESRE OS diagnostic using our private cohort link:\n${inviteUrl}\n\n• You receive your company's private ESRE OS Performance Score across 5 layers immediately.\n• Individual answers and company names are strictly confidential and never shared with ${partnerName} or published.\n• Once at least ${minGroupSize} companies in our cohort participate, ${partnerName} receives an anonymised aggregate baseline to help tailor our support.\n\nWarm regards,\n${partnerName}`

  const copy = async (text: string, which: 'link' | 'email') => {
    try {
      await navigator.clipboard.writeText(text)
      if (which === 'link') {
        setCopiedLink(true)
        setTimeout(() => setCopiedLink(false), 2000)
      } else {
        setCopiedEmail(true)
        setTimeout(() => setCopiedEmail(false), 2000)
      }
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  }

  return (
    <div className="panel bg-aehi-surface print:hidden">
      <p className="t-label text-aehi-text-subtle">Member &amp; portfolio invite kit</p>
      <p className="t-small mt-2 text-aehi-text-muted">
        Share this link with your members or portfolio CEOs. Submissions are automatically tagged to your cohort while keeping
        every company&apos;s individual score strictly confidential.
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <code className="flex-1 overflow-x-auto rounded border border-aehi-line bg-aehi-bg px-3 py-2.5 font-mono text-xs text-aehi-text">
          {inviteUrl}
        </code>
        <button type="button" onClick={() => copy(inviteUrl, 'link')} className="btn btn-primary btn-sm">
          {copiedLink ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          <span>{copiedLink ? 'Copied link' : 'Copy link'}</span>
        </button>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => copy(emailTemplate, 'email')} className="btn btn-secondary btn-sm">
          {copiedEmail ? <Check className="h-4 w-4" aria-hidden="true" /> : <Mail className="h-4 w-4" aria-hidden="true" />}
          <span>{copiedEmail ? 'Copied email invite' : 'Copy CEO invitation email'}</span>
        </button>
        {canPrint && (
          <button type="button" onClick={() => window.print()} className="btn btn-secondary btn-sm">
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print / Save Cohort PDF</span>
          </button>
        )}
      </div>
    </div>
  )
}

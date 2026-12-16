import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Lock, ShieldCheck } from 'lucide-react'
import { EDITION, LAYER_BY_CODE, LAYERS } from '@/data/aehi/edition'
import { getCohortPublic, getCohortReport } from '@/lib/aehi/cohorts'
import { Band, Chip, Eyebrow } from '@/components/aehi/ui/Typography'
import { TextLink } from '@/components/aehi/ui/Links'
import { DiagnosticLink } from '@/components/aehi/ui/DiagnosticLink'
import { CohortShareBox } from '@/components/aehi/cohorts/CohortShareBox'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const cohort = await getCohortPublic(slug)
  if (!cohort) return { title: 'Cohort not found | AEHI', robots: { index: false, follow: false } }
  return {
    title: `${cohort.partnerName} Cohort | AEHI`,
    description: `Participate in the African Enterprise Health Index (AEHI) via ${cohort.partnerName}. Private company score immediately; k-anonymised cohort baseline only.`,
    robots: { index: false, follow: false },
  }
}

export default async function CohortPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ token?: string }>
}) {
  const [{ slug }, resolvedSearch] = await Promise.all([params, searchParams])
  const token = typeof resolvedSearch?.token === 'string' ? resolvedSearch.token.trim() : ''

  // Partner Private Cohort Benchmark Dashboard (authenticated via secret report_token)
  if (token) {
    const report = await getCohortReport(slug, token)
    if (!report) notFound()

    const inviteUrl = `https://crelligent.com/aehi/cohorts/${report.slug}`
    const progressPct = Math.min(100, Math.round((report.enterprisesAssessed / report.minGroupSize) * 100))
    const remaining = Math.max(0, report.minGroupSize - report.enterprisesAssessed)
    const weakest = report.aggregates ? LAYER_BY_CODE[report.aggregates.weakestLayer] : null

    return (
      <>
        <section aria-labelledby="cohort-report-title" className="bg-aehi-bg pb-14 pt-10 lg:pb-20 lg:pt-14">
          <div className="container-x">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
              <div className="lg:col-span-7">
                <Eyebrow>Private Partner Cohort Report · {EDITION.label}</Eyebrow>
                <h1 id="cohort-report-title" className="t-h1 mt-4">
                  {report.partnerName}
                </h1>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Chip variant={report.unlocked ? 'neutral' : 'live'}>
                    {report.unlocked ? 'Baseline unlocked' : `Collecting (${report.enterprisesAssessed} / ${report.minGroupSize})`}
                  </Chip>
                  <span className="t-small text-aehi-text-subtle">
                    k-anonymity floor: {report.minGroupSize} distinct enterprises
                  </span>
                </div>
                <p className="t-lead mt-6">
                  {report.unlocked
                    ? `This private baseline aggregates ${report.enterprisesAssessed} verified enterprises invited through ${report.partnerName}. No individual company is identifiable.`
                    : `Invite ${remaining} more ${remaining === 1 ? 'enterprise' : 'enterprises'} using your cohort link below to unlock your k-anonymised operating health baseline.`}
                </p>
              </div>
              <aside className="lg:col-span-5">
                <CohortShareBox
                  partnerName={report.partnerName}
                  inviteUrl={inviteUrl}
                  minGroupSize={report.minGroupSize}
                  canPrint={report.unlocked}
                />
              </aside>
            </div>
          </div>
        </section>

        {!report.unlocked || !report.aggregates ? (
          <Band tone="deep" labelledBy="progress-title">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-aehi-text-muted">
                <Lock className="h-4 w-4 text-aehi-accent" aria-hidden="true" />
                <span className="t-label">Anonymity threshold pending</span>
              </div>
              <h2 id="progress-title" className="t-h2 mt-3">
                {report.enterprisesAssessed} of {report.minGroupSize} enterprises assessed.
              </h2>
              <div className="mt-6 h-2.5 w-full overflow-hidden rounded-full bg-aehi-line">
                <div
                  className="h-full rounded-full bg-aehi-accent transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="t-body mt-5 text-aehi-text-muted">
                To protect respondent confidentiality, cohort scores remain locked until at least {report.minGroupSize} distinct
                enterprises complete the diagnostic. As soon as enterprise #{report.minGroupSize} submits, this page unlocks
                automatically with your cohort&apos;s median OS Performance Score, interquartile range, and 5-layer constraint profile.
              </p>
            </div>
          </Band>
        ) : (
          <Band tone="deep" labelledBy="baseline-title">
            <Eyebrow>Cohort operating baseline</Eyebrow>
            <h2 id="baseline-title" className="t-h2 mt-3">
              Aggregate ESRE OS Performance ({report.aggregates.n} enterprises)
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-4">
              <div className="panel bg-aehi-surface">
                <p className="t-label text-aehi-text-subtle">Median OS Score</p>
                <p className="t-data mt-2 text-3xl text-aehi-text">{report.aggregates.compositeMedian.toFixed(1)}</p>
                <p className="t-small mt-1 text-aehi-text-subtle">out of 100</p>
              </div>
              <div className="panel bg-aehi-surface">
                <p className="t-label text-aehi-text-subtle">Mean OS Score</p>
                <p className="t-data mt-2 text-3xl text-aehi-text">{report.aggregates.compositeMean.toFixed(1)}</p>
                <p className="t-small mt-1 text-aehi-text-subtle">n = {report.aggregates.n}</p>
              </div>
              <div className="panel bg-aehi-surface">
                <p className="t-label text-aehi-text-subtle">Interquartile Range</p>
                <p className="t-data mt-2 text-3xl text-aehi-text">
                  {report.aggregates.compositeP25.toFixed(0)}–{report.aggregates.compositeP75.toFixed(0)}
                </p>
                <p className="t-small mt-1 text-aehi-text-subtle">25th to 75th percentile</p>
              </div>
              <div className="panel bg-aehi-surface">
                <p className="t-label text-aehi-text-subtle">Primary Constraint</p>
                <p className="t-data mt-2 text-2xl text-aehi-text">{weakest?.code}</p>
                <p className="t-small mt-1 text-aehi-text-subtle">{weakest?.name}</p>
              </div>
            </div>

            <div className="panel mt-10 bg-aehi-surface">
              <h3 className="t-h3">Five-layer operating profile (0–10 scale)</h3>
              <p className="t-small mt-1 text-aehi-text-subtle">
                Mean score across all {report.aggregates.n} enterprises in the {report.partnerName} cohort.
              </p>
              <div className="mt-6 space-y-5">
                {LAYERS.map((layer) => {
                  const score = report.aggregates!.layers[layer.code]
                  const isWeakest = layer.code === report.aggregates!.weakestLayer
                  return (
                    <div key={layer.code} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-center gap-2">
                          <span className="t-data text-sm text-aehi-text-subtle">{layer.code}</span>
                          <span className="font-medium text-aehi-text">{layer.name}</span>
                          <span className="t-small text-aehi-text-subtle">({layer.weightLabel})</span>
                          {isWeakest && <Chip variant="live">Primary constraint</Chip>}
                        </div>
                        <span className="t-data text-sm font-medium text-aehi-text">{score.toFixed(2)} / 10</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-aehi-line">
                        <div
                          className={`h-full rounded-full ${isWeakest ? 'bg-amber-600' : 'bg-aehi-accent'}`}
                          style={{ width: `${Math.min(100, Math.max(0, score * 10))}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </Band>
        )}
      </>
    )
  }

  // Public Member / Portfolio Invite Landing Page
  const cohort = await getCohortPublic(slug)
  if (!cohort) notFound()

  return (
    <section aria-labelledby="invite-title" className="bg-aehi-bg pb-16 pt-10 lg:pb-24 lg:pt-14">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <Eyebrow>Partner Cohort Invitation · {EDITION.label}</Eyebrow>
            <h1 id="invite-title" className="t-h1 mt-5">
              Benchmark your enterprise via {cohort.partnerName}.
            </h1>
            <p className="t-lead mt-6">
              {cohort.partnerName} is inviting its members and portfolio leaders to take part in the inaugural African
              Enterprise Health Index (AEHI). Complete the free diagnostic to see your enterprise&apos;s ESRE OS Performance
              Score straight away.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <DiagnosticLink location={`cohort-${cohort.slug}`} cohortSlug={cohort.slug} fullWidthOnMobile />
              <TextLink href="/aehi/methodology">Read the methodology</TextLink>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="panel bg-aehi-surface">
              <h2 className="t-label text-aehi-text-muted">Confidentiality guarantee</h2>
              <ul className="mt-4 space-y-4">
                {[
                  `Your individual answers and score are shown only to you — never to ${cohort.partnerName}.`,
                  `${cohort.partnerName} receives an aggregate baseline only once at least ${cohort.minGroupSize} enterprises participate.`,
                  'Your anonymised response also strengthens the national Q4 2026 benchmark.',
                ].map((item) => (
                  <li key={item} className="t-small flex gap-3 border-t border-aehi-line pt-3 text-aehi-text">
                    <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-aehi-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

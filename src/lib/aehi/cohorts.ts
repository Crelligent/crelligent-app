/**
 * Server-only Partner Cohort lookups and k-anonymous Cohort Benchmark Reports.
 *
 * Uses SUPABASE_SECRET_KEY (service_role). Individual company rows are never
 * queried or returned here; aggregates unlock only when enterprises_assessed >= min_group_size.
 */
import crypto from 'node:crypto'
import type { LayerCode } from '@/data/aehi/edition'
import { getSupabaseConfig, restFetch } from './supabase'

export interface CohortPublicInfo {
  slug: string
  partnerName: string
  partnerType: string
  minGroupSize: number
}

export interface CohortAggregates {
  n: number
  compositeMean: number
  compositeMedian: number
  compositeP25: number
  compositeP75: number
  layers: Record<LayerCode, number>
  weakestLayer: LayerCode
}

export interface CohortReportData extends CohortPublicInfo {
  enterprisesAssessed: number
  assessmentsCompleted: number
  unlocked: boolean
  aggregates: CohortAggregates | null
}

interface CohortRow {
  slug: string
  partner_name: string
  partner_type: string
  min_group_size: number
  report_token: string
  active: boolean
}

const SLUG_RE = /^[a-z0-9-]{2,48}$/

function safeTokenEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  if (bufA.length !== bufB.length) return false
  return crypto.timingSafeEqual(bufA, bufB)
}

export async function getCohortRow(slug: string): Promise<CohortRow | null> {
  if (!SLUG_RE.test(slug)) return null
  const cfg = getSupabaseConfig()
  if (!cfg) return null

  try {
    const res = await restFetch(
      cfg,
      `aehi_cohorts?slug=eq.${encodeURIComponent(slug)}&active=eq.true&select=slug,partner_name,partner_type,min_group_size,report_token,active&limit=1`,
      { cache: { revalidate: 60, tags: [`aehi-cohort-${slug}`] } },
    )
    if (!res.ok) return null
    const rows = (await res.json()) as CohortRow[]
    return rows?.[0] ?? null
  } catch {
    return null
  }
}

export async function getCohortPublic(slug: string): Promise<CohortPublicInfo | null> {
  const row = await getCohortRow(slug)
  if (!row) return null
  return {
    slug: row.slug,
    partnerName: row.partner_name,
    partnerType: row.partner_type,
    minGroupSize: Math.max(5, row.min_group_size),
  }
}

export async function getCohortReport(slug: string, token: string): Promise<CohortReportData | null> {
  if (!token || !SLUG_RE.test(slug)) return null
  const row = await getCohortRow(slug)
  if (!row || !safeTokenEqual(token.trim(), row.report_token)) return null

  const cfg = getSupabaseConfig()
  if (!cfg) return null

  try {
    const res = await restFetch(cfg, `rpc/aehi_cohort_summary`, {
      method: 'POST',
      body: { p_slug: slug },
      cache: 'no-store',
    })
    if (!res.ok) return null
    const body = (await res.json()) as Record<string, unknown> | null
    if (!body) return null

    const rawAgg = body.aggregates as Record<string, unknown> | null
    const aggregates: CohortAggregates | null =
      body.unlocked === true && rawAgg
        ? {
            n: Number(rawAgg.n),
            compositeMean: Number(rawAgg.composite_mean),
            compositeMedian: Number(rawAgg.composite_median),
            compositeP25: Number(rawAgg.composite_p25),
            compositeP75: Number(rawAgg.composite_p75),
            layers: {
              L1: Number(rawAgg.l1_mean),
              L2: Number(rawAgg.l2_mean),
              L3: Number(rawAgg.l3_mean),
              L4: Number(rawAgg.l4_mean),
              L5: Number(rawAgg.l5_mean),
            },
            weakestLayer: String(rawAgg.weakest_layer) as LayerCode,
          }
        : null

    return {
      slug: row.slug,
      partnerName: row.partner_name,
      partnerType: row.partner_type,
      minGroupSize: Math.max(5, Number(body.min_group_size ?? row.min_group_size)),
      enterprisesAssessed: Number(body.enterprises_assessed ?? 0),
      assessmentsCompleted: Number(body.assessments_completed ?? 0),
      unlocked: Boolean(body.unlocked) && aggregates !== null,
      aggregates,
    }
  } catch {
    return null
  }
}

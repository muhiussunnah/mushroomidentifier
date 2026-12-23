/**
 * Morel price check behind /morel-mushroom-price.
 *
 * Every row is a price read from a seller's page or a dated report on the
 * "checked" date, with its source. Built by tools/morel_price_site_data.py in
 * the content workspace; the research file keeps the exact quotes.
 */
import raw from '@/lib/data/morel-prices.json'

export type Form = 'fresh' | 'dried' | 'frozen'

export type RetailRow = {
  seller: string
  url: string
  product: string
  /** One product line of one seller, so pack sizes of the same product can be compared. */
  line: string
  form: Form
  pack: string
  oz: number
  price: number
  perLb: number
  inStock: boolean | null
  kind: string
  origin: string | null
  /** For example "sale price". */
  note: string | null
}

export type ReportedRow = {
  kind: string
  /** True when the report is an in-person price for morels (store shelf, festival market, a hunter's own figure). */
  local: boolean
  place: string
  date: string
  text: string
  low: number
  high: number
  form: Form
  source: string
  url: string
  published: string
}

export type RuleRow = { state: string; rule: string; source: string; url: string }
export type FactRow = { topic: string; statement: string; source: string; url: string }

export type PriceData = {
  checked: string
  retail: RetailRow[]
  reported: ReportedRow[]
  rules: RuleRow[]
  facts: FactRow[]
  /** Pounds of fresh morels that make one pound dried, when a source states it. */
  dryRatio: { low: number; high: number; source: string; url: string } | null
  /** Fresh morels per pound, when a source states it. */
  perPound: { low: number; high: number; source: string; url: string } | null
}

export const prices = raw as unknown as PriceData

export type Range = { n: number; low: number; median: number; high: number }

export function median(values: number[]): number {
  const a = [...values].sort((x, y) => x - y)
  const mid = Math.floor(a.length / 2)
  return a.length % 2 ? a[mid] : (a[mid - 1] + a[mid]) / 2
}

/** Low, median and high price per pound across online listings of one form. */
export function retailRange(form: Form): Range | null {
  const v = prices.retail.filter((r) => r.form === form).map((r) => r.perLb)
  return v.length ? { n: v.length, low: Math.min(...v), median: median(v), high: Math.max(...v) } : null
}

/** Same, across dated reports of one kind. The median uses the midpoint of each reported range. */
export function reportedRange(match: (r: ReportedRow) => boolean): Range | null {
  const rows = prices.reported.filter(match)
  if (!rows.length) return null
  return {
    n: rows.length,
    low: Math.min(...rows.map((r) => r.low)),
    median: median(rows.map((r) => (r.low + r.high) / 2)),
    high: Math.max(...rows.map((r) => r.high)),
  }
}

export const isPickerPrice = (r: ReportedRow) => r.kind === 'paid to pickers'
export const isLocalSale = (r: ReportedRow) => r.local

/** Exact dollars: whole amounts without cents, everything else with two decimals. */
export const usd = (n: number) => {
  const digits = Number.isInteger(Math.round(n * 100) / 100) ? 0 : 2
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits })
}

/** "$35 to $75.90", or one figure when every price is the same. */
export const span = (r: { low: number; high: number }) => (r.low === r.high ? usd(r.low) : `${usd(r.low)} to ${usd(r.high)}`)

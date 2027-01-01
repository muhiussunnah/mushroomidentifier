/* National Mushroom Day: the date, who lists it, and USDA NASS "Mushrooms" report numbers. Read 2027-01-01.
   Built by tools/gems7_gh_day.py from data/gems7/gh/nd-*.txt, which finds every number in the saved report text before it is written. */
import raw from '@/lib/data/g7-mushroom-day.json'

/** One marketing season (July 1 to June 30). Volumes in 1,000 lb, values in $1,000, as the report prints them. rep = report year used. */
export type Season = { s: string; rep: string; vol: number; price: number; value: number; agVol: number; paVol: number; caVol: number | null; otherVol: number; agValue: number; paValue: number; paShare: number; spVol: number; spValue: number }
export type Kind = { n: string; vol: number; value: number; price: number }
/** u is empty for a page we read but do not link. */
export type Calendar = { n: string; u: string; date: string; origin: string }
export type DayRow = { when: string; what: string; where: string; by: string; n: string; u: string }
export type Report = { title: string; released: string; u: string }

export const DAY = raw as unknown as {
  read: string; month: number; day: number
  reports: Record<string, Report>; reportsPage: string
  seasons: Season[]
  latest: { s: string; from: string; to: string; perDay: number; fresh: number; processed: number; paFresh: number; brown: number; kinds: Kind[]; spPrice: number; organicGrown: number; organicSold: number; fillNext: number; states: string[]; statesBefore: string[] }
  revised: { s: string; firstMil: number; rep: string }
  chester: { s: string; mil: number; share: number; u: string; n: string }
  calendars: Calendar[]; dates: DayRow[]
  links: { press: string; councilMonth: string; ndcMonth: string; japanYear: string; japan: string }
}

/** 636221 (thousand pounds) -> "636" million, one decimal under 100. */
export const mil = (thousands: number) => { const m = thousands / 1000; return m >= 100 ? Math.round(m).toLocaleString('en-US') : (Math.round(m * 10) / 10).toFixed(1) }
/** 921533 (thousand dollars) -> "$922 million" or "$1.10 billion". */
export const usdMil = (thousands: number) => (thousands >= 1_000_000 ? `$${(thousands / 1_000_000).toFixed(2)} billion` : `$${Math.round(thousands / 1000)} million`)
export const pct = (a: number, b: number) => Math.round(((a - b) / b) * 100)

/** What the chart can show. get returns the bar value, show the label printed on the bar. */
export type Metric = { k: string; l: string; unit: string; get: (s: Season) => number; show: (s: Season) => string }
export const METRICS: Metric[] = [
  { k: 'vol', l: 'Pounds sold', unit: 'million pounds, all mushrooms', get: (s) => s.vol, show: (s) => `${mil(s.vol)} M lb` },
  { k: 'value', l: 'Sales value', unit: 'value of sales, all mushrooms', get: (s) => s.value, show: (s) => usdMil(s.value) },
  { k: 'price', l: 'Price', unit: 'average grower price, dollars a pound', get: (s) => s.price, show: (s) => `$${s.price.toFixed(2)}` },
  { k: 'pa', l: 'Pennsylvania', unit: 'Pennsylvania share of Agaricus pounds sold', get: (s) => s.paShare, show: (s) => `${s.paShare.toFixed(1)}%` },
  { k: 'sp', l: 'Specialty', unit: 'value of shiitake, oyster and other specialty sales', get: (s) => s.spValue, show: (s) => usdMil(s.spValue) },
]

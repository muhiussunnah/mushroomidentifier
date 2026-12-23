/**
 * Morel sightings data and the maths behind /morel-mushroom-map.
 *
 * Source: iNaturalist API v1, verifiable observations (photo, date and place)
 * identified as genus Morchella in the United States. Rebuilt with
 * tools/morel_data.py + tools/morel_site_data.py in the content workspace.
 * Counts follow where observers are, so they show timing, not abundance.
 */
import raw from '@/lib/data/morel-map.json'

export type MorelState = {
  name: string
  abbr: string
  d: string
  cx: number
  cy: number
  lat: number
  lon: number
  placeId: number
  /** Records per ISO week 1..53, all years. */
  all: number[]
  /** Records per ISO week 1..53 in the last full season (data.year). */
  y: number[]
  /** Our guide for this state, when one is live. */
  guide?: string
}

export type MorelData = {
  fetched: string
  year: number
  taxonId: number
  research: number
  usAll: number[]
  usY: number[]
  gyromitra: number[]
  verpa: number[]
  byYear: Record<string, number>
  species: { name: string; common: string | null; count: number }[]
  states: MorelState[]
}

export const morel = raw as unknown as MorelData

/** Weeks the map covers: early February to early July. */
export const FIRST_WEEK = 6
export const LAST_WEEK = 27
/** A state needs this many in-window records before we read a season from it. */
export const MIN_RECORDS = 40

export const sum = (a: number[]) => a.reduce((s, n) => s + n, 0)
const windowed = (a: number[]) => a.slice(FIRST_WEEK - 1, LAST_WEEK)

/** Monday of an ISO week. */
export function weekStart(week: number, year: number): Date {
  const jan4 = new Date(Date.UTC(year, 0, 4))
  const monday1 = new Date(jan4.getTime() - ((jan4.getUTCDay() + 6) % 7) * 86400000)
  return new Date(monday1.getTime() + (week - 1) * 7 * 86400000)
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "Apr 12 to 18" or "Apr 26 to May 2" for an ISO week of the given year. */
export function weekLabel(week: number, year: number): string {
  const a = weekStart(week, year)
  const b = new Date(a.getTime() + 6 * 86400000)
  const left = `${MONTHS[a.getUTCMonth()]} ${a.getUTCDate()}`
  const right = a.getUTCMonth() === b.getUTCMonth() ? `${b.getUTCDate()}` : `${MONTHS[b.getUTCMonth()]} ${b.getUTCDate()}`
  return `${left} to ${right}`
}

/** ISO week number of a date. */
export function isoWeek(d: Date): number {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  const day = (t.getUTCDay() + 6) % 7
  t.setUTCDate(t.getUTCDate() - day + 3)
  const firstThursday = new Date(Date.UTC(t.getUTCFullYear(), 0, 4))
  return 1 + Math.round(((t.getTime() - firstThursday.getTime()) / 86400000 - 3 + ((firstThursday.getUTCDay() + 6) % 7)) / 7)
}

export type SeasonStats = {
  total: number
  inWindow: number
  enough: boolean
  /** Week by which 10% of spring records are in. */
  start: number
  /** Week with the most records. */
  peak: number
  /** Week by which 90% of spring records are in. */
  end: number
  /** Fractional week at which half the spring records are in. */
  median: number
}

function percentileWeek(win: number[], share: number): number {
  const target = sum(win) * share
  let run = 0
  for (let i = 0; i < win.length; i++) {
    if (run + win[i] >= target) return FIRST_WEEK + i + (win[i] ? (target - run) / win[i] : 0)
    run += win[i]
  }
  return LAST_WEEK
}

export function seasonStats(weeks: number[], min = MIN_RECORDS): SeasonStats {
  const win = windowed(weeks)
  const inWindow = sum(win)
  const base = { total: sum(weeks), inWindow, enough: inWindow >= min }
  if (!base.enough) return { ...base, start: 0, peak: 0, end: 0, median: 0 }
  const top = Math.max(...win)
  return {
    ...base,
    start: Math.floor(percentileWeek(win, 0.1)),
    peak: FIRST_WEEK + win.indexOf(top),
    end: Math.floor(percentileWeek(win, 0.9)),
    median: percentileWeek(win, 0.5),
  }
}

/** Three-week average, so one busy weekend does not flip a small state's color. */
function smoothed(weeks: number[], week: number): number {
  const at = (w: number) => (w >= 1 && w <= 53 ? weeks[w - 1] : 0)
  return (at(week - 1) + at(week) + at(week + 1)) / 3
}

/**
 * Map level for a state in a week: -1 too few records, 0 quiet, 1 a few,
 * 2 active, 3 peak. Levels are shares of that state's own busiest week.
 */
export function weekLevel(weeks: number[], week: number): -1 | 0 | 1 | 2 | 3 {
  if (sum(windowed(weeks)) < MIN_RECORDS) return -1
  let top = 0
  for (let w = FIRST_WEEK; w <= LAST_WEEK; w++) top = Math.max(top, smoothed(weeks, w))
  const share = top ? smoothed(weeks, week) / top : 0
  if (share < 0.06) return 0
  if (share < 0.3) return 1
  if (share < 0.7) return 2
  return 3
}

export const LEVEL_NAMES = ['Quiet', 'A few records', 'Active', 'Peak weeks'] as const

/** How the season midpoint shifts with latitude, east of the Rockies. */
export function latitudeTrend() {
  const WEST = new Set(['WA', 'OR', 'CA', 'NV', 'ID', 'MT', 'WY', 'UT', 'CO', 'AZ', 'NM', 'AK', 'HI'])
  const pts = morel.states
    .filter((s) => !WEST.has(s.abbr))
    .map((s) => ({ s, st: seasonStats(s.all) }))
    .filter((p) => p.st.enough)
    .map((p) => ({ x: p.s.lat, y: p.st.median }))
  const n = pts.length
  const mx = pts.reduce((a, p) => a + p.x, 0) / n
  const my = pts.reduce((a, p) => a + p.y, 0) / n
  const sxy = pts.reduce((a, p) => a + (p.x - mx) * (p.y - my), 0)
  const sxx = pts.reduce((a, p) => a + (p.x - mx) ** 2, 0)
  const syy = pts.reduce((a, p) => a + (p.y - my) ** 2, 0)
  const weeksPerDegree = sxy / sxx
  const daysPerDegree = weeksPerDegree * 7
  return { n, daysPerDegree, milesPerDay: 69 / daysPerDegree, r2: (sxy * sxy) / (sxx * syy) }
}

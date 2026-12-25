/** Morel season dates and county record counts for the state season pages. Built by tools/county_site_data.py from iNaturalist records. */
import raw from '@/lib/data/morel-counties.json'

export type County = { n: string; d: string; r: number; m: number | null; f: number | null }
export type SeasonState = {
  w: number; h: number; total: number; spring: number
  /** Days of the year by which 10, 25, 50, 75 and 90 percent of the spring records had been made. */
  start: number; q1: number; mid: number; q3: number; end: number
  weeks: number[]
  years: { y: number; n: number; start: number; mid: number; end: number }[]
  species: { t: string; c: string | null; n: number }[]
  counties: County[]
  rule: { rule: string; source: string; url: string } | null
}
export const countyData = raw as unknown as { fetched: string; states: Record<string, SeasonState> }

/** Day of the year (1 = January 1) as "April 27". */
export const dayText = (n: number, short = false) => new Date(Date.UTC(2027, 0, n)).toLocaleDateString('en-US', { month: short ? 'short' : 'long', day: 'numeric', timeZone: 'UTC' })

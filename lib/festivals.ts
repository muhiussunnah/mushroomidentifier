/** US mushroom festivals behind the festival calendar pages. Built by tools/festival_site_data.py; every date links to the page it was read from. */
import raw from '@/lib/data/festivals.json'

export type Span = { start: string; end: string }
export type Festival = {
  name: string
  city: string
  state: string
  focus: string
  d26: Span | null
  /** Set only when the festival itself has published its 2027 date. */
  d27: Span | null
  timing: string | null
  admission: string | null
  url: string
  source: string
  sourceName: string
  note: string | null
}

export const festivalData = raw as unknown as { checked: string; festivals: Festival[] }

export const STATE_NAMES: Record<string, string> = {
  CA: 'California', CO: 'Colorado', GA: 'Georgia', IA: 'Iowa', IL: 'Illinois', IN: 'Indiana', KY: 'Kentucky', MI: 'Michigan', NY: 'New York',
  OR: 'Oregon', PA: 'Pennsylvania', TN: 'Tennessee', TX: 'Texas', VA: 'Virginia', WA: 'Washington', WI: 'Wisconsin',
}

const day = (iso: string) => new Date(`${iso}T00:00:00Z`)
const md = (d: Date, withMonth = true) => d.toLocaleDateString('en-US', { month: withMonth ? 'short' : undefined, day: 'numeric', timeZone: 'UTC' })

/** "May 13 to 16, 2027", "Oct 31, 2027", "Feb 5 to 28, 2027". */
export function spanText(s: Span): string {
  const a = day(s.start)
  const b = day(s.end)
  const year = a.getUTCFullYear()
  if (s.start === s.end) return `${md(a)}, ${year}`
  return a.getUTCMonth() === b.getUTCMonth() ? `${md(a)} to ${md(b, false)}, ${year}` : `${md(a)} to ${md(b)}, ${year}`
}

/** Month (1 to 12) a festival falls in, from its newest confirmed date. */
export const monthOf = (f: Festival) => {
  const s = f.d27 ?? f.d26
  return s ? Number(s.start.slice(5, 7)) : null
}
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

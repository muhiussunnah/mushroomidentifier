/** Date and season helpers for the species maps. No data imports, so the browser bundle stays small. */
export const sum = (a: number[]) => a.reduce((n, x) => n + x, 0)
/** Monday of an ISO week. */
const monday = (week: number, year = 2027) => { const j4 = new Date(Date.UTC(year, 0, 4)); return new Date(j4.getTime() + (((week - 1) * 7) - ((j4.getUTCDay() + 6) % 7)) * 864e5) }
const md = (d: Date, m = true) => d.toLocaleDateString('en-US', { month: m ? 'short' : undefined, day: 'numeric', timeZone: 'UTC' })
export const weekLabel = (w: number) => { const a = monday(w); const b = new Date(a.getTime() + 6 * 864e5); return `${md(a)} to ${md(b, a.getUTCMonth() !== b.getUTCMonth())}` }
export const weekMonth = (w: number) => monday(w).toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' })

/** Smooths a year of weeks over three, wrapping around New Year. */
export const smooth = (a: number[]) => { const n = 52; const b = a.slice(0, n); b[n - 1] += a[52] ?? 0; return b.map((_, i) => (b[(i + n - 1) % n] + b[i] + b[(i + 1) % n]) / 3) }

export type Season = { total: number; enough: boolean; peak: number; from: number; to: number }
/** Busiest week and the stretch around it that holds at least a quarter of the peak level. Works across New Year. */
export function season(a: number[], min = 40): Season {
  const total = sum(a)
  const s = smooth(a)
  const max = Math.max(...s)
  const peak = s.indexOf(max)
  let from = peak; let to = peak
  while (s[(from + 51) % 52] >= max / 4 && (peak - from + 52) % 52 < 50) { from = (from + 51) % 52; if (from === peak) break }
  while (s[(to + 1) % 52] >= max / 4 && (to - peak + 52) % 52 < 50) { to = (to + 1) % 52; if (to === peak) break }
  return { total, enough: total >= min, peak: peak + 1, from: from + 1, to: to + 1 }
}

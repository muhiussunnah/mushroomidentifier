/**
 * Keeps the month in best-of titles current, so nobody has to edit them by hand.
 *
 * A title such as "8 Best Mushroom Growing Kits (Jan. 2027)" shows February from February 1.
 * "10 Best Mycology Books of 2026" and "Best Books by US Region (2026)" move to the new year.
 *
 * - Only titles with the word "best" change. "Morel Season (April 2027)" stays as written.
 * - The month written in the CMS is the earliest one shown, so a title never goes backwards.
 * - This happens while the page renders. The database row, its updated_at, the sitemap date and
 *   dateModified do not move, because a new month alone is not an update to the article.
 */
const SHORT = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.']
const MONTH = /\((Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? (20\d\d)\)/g
const YEAR = /\bof (20\d\d)\b|\((20\d\d)\)/g
const KEYS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Year and month (0 to 11) in New York, where most readers are. */
function today(now: Date): { year: number; month: number } {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric' }).formatToParts(now)
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  return { year: get('year'), month: get('month') - 1 }
}

export function autoMonth(title: string, now?: Date): string
export function autoMonth(title: string | null | undefined, now?: Date): string | null | undefined
export function autoMonth(title: string | null | undefined, now: Date = new Date()) {
  if (!title || !/\bbest\b/i.test(title)) return title
  const t = today(now)
  return title
    .replace(MONTH, (_all, name: string, year: string) => {
      const index = Math.max(Number(year) * 12 + KEYS.indexOf(name), t.year * 12 + t.month)
      return `(${SHORT[index % 12]} ${Math.floor(index / 12)})`
    })
    .replace(YEAR, (all) => all.replace(/20\d\d/, (year) => String(Math.max(Number(year), t.year))))
}

const inJson = (s: string) => JSON.stringify(s).slice(1, -1)

/** The same for a whole post row: title, meta title, and those two titles inside its own JSON-LD. */
export function withAutoMonth<T extends { title?: string | null; meta_title?: string | null; custom_schema?: string | null }>(post: T, now: Date = new Date()): T {
  const next = { ...post }
  for (const key of ['title', 'meta_title'] as const) {
    const before = post[key]
    const after = autoMonth(before, now)
    if (!before || !after || before === after) continue
    next[key] = after
    if (next.custom_schema) next.custom_schema = next.custom_schema.split(inJson(before)).join(inJson(after))
  }
  return next
}

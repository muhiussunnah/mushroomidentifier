'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { card, field, labelCls } from '@/components/tools/ui'

/** One state: season weeks from the weekly morel records, the records per week in the season window, and its state page when live. */
export type SeasonRow = { n: string; ok: boolean; start: number; peak: number; end: number; spring: number; w: number[]; href: string | null }
type Props = { rows: SeasonRow[]; first: number; last: number; min: number; pick: string }

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** ISO week number of a calendar day. */
function isoWeek(y: number, m: number, d: number): number {
  const t = new Date(Date.UTC(y, m, d))
  t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 6) % 7) + 3)
  const jan4 = new Date(Date.UTC(t.getUTCFullYear(), 0, 4))
  return 1 + Math.round(((t.getTime() - jan4.getTime()) / 86400000 - 3 + ((jan4.getUTCDay() + 6) % 7)) / 7)
}
/** "Apr 12 to 18" for an ISO week of a year. */
function weekLabel(week: number, year: number): string {
  const jan4 = new Date(Date.UTC(year, 0, 4))
  const a = new Date(jan4.getTime() - ((jan4.getUTCDay() + 6) % 7) * 86400000 + (week - 1) * 7 * 86400000)
  const b = new Date(a.getTime() + 6 * 86400000)
  return `${MONTHS[a.getUTCMonth()]} ${a.getUTCDate()} to ${a.getUTCMonth() === b.getUTCMonth() ? '' : `${MONTHS[b.getUTCMonth()]} `}${b.getUTCDate()}`
}
const weeksText = (n: number) => `${n} week${n === 1 ? '' : 's'}`
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

/** Pick a state and a day: is that week inside the state's morel season in the records? The date is read in the browser, never on the server. */
export default function MfSeasonNow({ rows, first, last, min, pick }: Props) {
  const [state, setState] = useState(pick)
  const [day, setDay] = useState('')
  useEffect(() => { setDay(iso(new Date())) }, [])
  const r = rows.find((x) => x.n === state) ?? rows[0]
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day)
  const year = parts ? Number(parts[1]) : 0
  const week = parts ? isoWeek(year, Number(parts[2]) - 1, Number(parts[3])) : 0
  const here = week >= first && week <= last ? r.w[week - first] : 0
  const share = r.spring ? Math.round((here / r.spring) * 100) : 0
  const top = Math.max(1, ...r.w)

  let head = ''; let body = ''; let tone: 'on' | 'off' | 'none' = 'none'
  if (!week) { head = 'Reading the date from your device'; body = '' }
  else if (!r.ok) { head = `Too few records to read a season in ${r.n}`; body = `The data holds ${r.spring} spring ${r.spring === 1 ? 'record' : 'records'} from ${r.n}. We read a season only from ${min} or more.` }
  else if (week < r.start) { tone = 'off'; head = `Not yet in ${r.n}`; body = `The first 10% of ${r.n}'s spring records are in by the week of ${weekLabel(r.start, year)}. That is ${weeksText(r.start - week)} after the week you picked. The busiest week is ${weekLabel(r.peak, year)}.` }
  else if (week > r.end) { tone = 'off'; head = `The main season is over in ${r.n}`; body = `90% of ${r.n}'s spring records are in by the week of ${weekLabel(r.end, year)}. The week you picked is ${weeksText(week - r.end)} after that. The season starts again around ${weekLabel(r.start, year + 1)}.` }
  else {
    tone = 'on'; head = week === r.peak ? `Yes, and this is the busiest week in ${r.n}` : `Yes, morels are in season in ${r.n}`
    body = `${share}% of ${r.n}'s spring records fall in this week of the year. ${week < r.peak ? `The busiest week, ${weekLabel(r.peak, year)}, is ${weeksText(r.peak - week)} ahead.` : week > r.peak ? `The busiest week, ${weekLabel(r.peak, year)}, was ${weeksText(week - r.peak)} earlier.` : ''} 90% of records are in by the week of ${weekLabel(r.end, year)}.`
  }

  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card} id="season-now">
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Morel season checker</h3>
      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 mb-4">
        <label className="block text-sm">
          <span className={labelCls} style={{ color: 'var(--text-faint)' }}>State</span>
          <select value={state} onChange={(e) => setState(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={{ ...field, minHeight: 44 }}>
            {rows.map((x) => (<option key={x.n} value={x.n}>{x.n}</option>))}
          </select>
        </label>
        <label className="block text-sm">
          <span className={labelCls} style={{ color: 'var(--text-faint)' }}>Day to check</span>
          <input type="date" value={day} onChange={(e) => setDay(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={{ ...field, minHeight: 44 }} />
        </label>
      </div>
      <div className="rounded-xl p-4" aria-live="polite" style={tone === 'on' ? { border: '1px solid var(--border-hover)', background: 'var(--accent-bg)', color: 'var(--text-primary)' } : { border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
        <div className="font-playfair text-xl font-bold mb-1">{head}</div>
        {body && <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{body}</p>}
        {r.href && <p className="text-sm mt-2"><Link href={r.href} className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{r.n} morel season by county</Link></p>}
      </div>
      {r.ok && (
        <div className="mt-4">
          <div className="flex items-end gap-px" style={{ height: 72 }} role="img" aria-label={`Morel records per week in ${r.n}, early February to early July. First 10% in by week ${r.start}, busiest week ${r.peak}, 90% in by week ${r.end}.`}>
            {r.w.map((n, i) => { const wk = first + i; const inside = wk >= r.start && wk <= r.end; return (
              <div key={wk} className="flex-1 rounded-t" style={{ height: `${Math.max(2, (n / top) * 100)}%`, background: inside ? 'var(--accent)' : 'var(--border-hover)', outline: wk === week ? '2px solid var(--text-primary)' : 'none', outlineOffset: 1 }} />
            ) })}
          </div>
          <div className="flex justify-between text-xs mt-1" style={{ color: 'var(--text-faint)' }}><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span></div>
        </div>
      )}
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>Dark bars run from the week when 10% of a state&apos;s spring records are in to the week when 90% are in. The outlined bar is the week you picked. Records are dated photos on iNaturalist from all years together, so a warm or cold spring can move the real season by a week or two.</p>
    </div>
  )
}

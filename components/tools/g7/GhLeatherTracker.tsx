'use client'

import { useState } from 'react'
import { Note, Panel } from '@/components/tools/g6/GrowUi'
import { LE, day, type News, type StatusKey } from './GhLeatherData'

/* One accent, plus the two allowed signal colors: amber for paused, red for a closed plant. */
const TONE: Record<StatusKey, string> = { selling: 'var(--accent)', development: 'var(--text-primary)', paused: '#8a5a00', restructured: '#b42318', quiet: 'var(--text-faint)' }
const link: React.CSSProperties = { color: 'var(--accent)' }
const when = (n: News) => (n.site ? `Company site, read ${day(n.date)}` : day(n.date))
/** Source name, linked when we link that page. */
const Source = ({ n }: { n: News }) => (n.src[1] ? <a href={n.src[1]} target="_blank" rel="noopener nofollow" className="font-semibold underline underline-offset-2" style={link}>{n.src[0]}</a> : <span>({n.src[0]})</span>)

/** The makers of mushroom leather with their status, filtered by status. Every line is a dated report we opened. */
export default function GhLeatherTracker() {
  const [f, setF] = useState<'all' | StatusKey>('all')
  const rows = LE.companies.filter((c) => f === 'all' || c.status === f)
  const count = (k: StatusKey) => LE.companies.filter((c) => c.status === k).length
  const btn = (k: 'all' | StatusKey, label: string, n: number) => (
    <button key={k} type="button" onClick={() => setF(k)} aria-pressed={f === k} className="px-3 rounded-lg text-sm font-semibold" style={{ minHeight: 44, border: `1px solid ${f === k ? 'var(--accent)' : 'var(--border-hover)'}`, background: f === k ? 'var(--accent-bg)' : 'var(--bg-secondary)', color: 'var(--text-primary)' }}>{label} ({n})</button>
  )
  return (
    <Panel title="Mushroom leather company tracker">
      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Filter companies by status">
        {btn('all', 'All', LE.companies.length)}
        {LE.status.map(([k, l]) => btn(k, l, count(k)))}
      </div>
      <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }} aria-live="polite">Showing {rows.length} of {LE.companies.length} makers. Status is taken from the last report we could open, with its date.</p>
      <div className="space-y-3">
        {rows.map((c) => (
          <div key={c.k} className="rounded-xl p-4" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 mb-1">
              <h4 className="font-playfair text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{c.co}</h4>
              <span className="text-xs font-bold uppercase tracking-wide" style={{ color: TONE[c.status] }}>{c.label}</span>
            </div>
            <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>{c.material}</strong>. {c.country}.</p>
            <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--text-primary)' }}>{when(c.last)}:</strong> {c.last.text} <Source n={c.last} />
            </p>
            {c.earlier.length ? (
              <ul className="text-sm space-y-1 mb-2" style={{ color: 'var(--text-muted)' }}>
                {c.earlier.map((n) => (<li key={n.date + n.src[0]}><strong style={{ color: 'var(--text-primary)' }}>{when(n)}:</strong> {n.text} <Source n={n} /></li>))}
              </ul>
            ) : null}
            <p className="text-xs" style={{ color: 'var(--text-faint)' }}>Named partners and buyers: {c.partners}.</p>
          </div>
        ))}
      </div>
      <Note>A status can change after the date shown. &quot;No recent news&quot; means we found no report, not that the company has closed.</Note>
    </Panel>
  )
}

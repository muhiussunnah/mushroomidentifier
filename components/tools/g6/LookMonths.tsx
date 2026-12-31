'use client'

import { useState } from 'react'

export type MonthRow = { l: string; n: string; bad: boolean; us: number[]; st: Record<string, number[]> }
const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** Month strips for the target and its look-alikes, for the US or one state. */
export default function LookMonths({ rows, states, title }: { rows: MonthRow[]; states: string[]; title: string }) {
  const [place, setPlace] = useState('')
  const get = (r: MonthRow) => (place ? r.st[place] ?? null : r.us)
  const shown = rows.map((r) => ({ r, m: get(r) }))
  const have = shown.filter((x) => x.m && x.m.some(Boolean)); const none = shown.filter((x) => !x.m || !x.m.some(Boolean))
  return (
    <div className="rounded-2xl p-4 md:p-6 my-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
      <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
        <h3 className="font-playfair text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{title}</h3>
        <label className="block text-sm"><span className="block text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}>Place</span>
          <select value={place} onChange={(e) => setPlace(e.target.value)} className="px-3 py-2 rounded-lg text-base font-semibold" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }}><option value="">United States</option>{states.map((s) => (<option key={s} value={s}>{s}</option>))}</select>
        </label>
      </div>
      <div className="space-y-3" aria-live="polite">
        {have.map(({ r, m }, i) => { const max = Math.max(...m!); const best = m!.indexOf(max); const total = m!.reduce((a, b) => a + b, 0); const col = i === 0 && r === rows[0] ? 'var(--accent)' : r.bad ? '#b42318' : 'var(--text-faint)'; return (
          <div key={r.l} className="grid gap-x-3 gap-y-1 sm:grid-cols-[190px_minmax(0,1fr)] items-end">
            <div className="text-sm" style={{ color: 'var(--text-primary)' }}><strong>{r.n}</strong><span className="block text-xs" style={{ color: 'var(--text-muted)' }}>Most in {M[best]}, {total.toLocaleString('en-US')} records</span></div>
            <div role="img" aria-label={`${r.n}: ${M.map((x, j) => `${x} ${m![j]}`).join(', ')}`} className="grid gap-1" style={{ gridTemplateColumns: 'repeat(12, minmax(0, 1fr))' }}>
              {m!.map((v, j) => (<div key={j} className="text-center"><div className="flex items-end" style={{ height: 34, background: 'var(--bg-secondary)' }}><span style={{ width: '100%', height: `${v ? Math.max(6, (v / max) * 100) : 0}%`, background: col }} /></div><span className="text-[10px]" style={{ color: 'var(--text-faint)' }}>{M[j][0]}</span></div>))}
            </div>
          </div>) })}
      </div>
      {none.length > 0 && <p className="text-xs mt-4" style={{ color: 'var(--text-muted)' }}>Too few records here to draw: {none.map((x) => x.r.n).join(', ')}.</p>}
    </div>
  )
}

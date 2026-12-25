'use client'

import { useMemo, useState } from 'react'
import { MONTHS, STATE_NAMES, monthOf, spanText, type Festival } from '@/lib/festivals'

const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'

/** Filterable festival finder. `lockState` hides the state filter on the single-state pages. */
export default function FestivalList({ festivals, lockState }: { festivals: Festival[]; lockState?: boolean }) {
  const [state, setState] = useState('all')
  const [month, setMonth] = useState('all')
  const [focus, setFocus] = useState('all')
  const [only27, setOnly27] = useState(false)
  const states = useMemo(() => Array.from(new Set(festivals.map((f) => f.state))).sort((a, b) => STATE_NAMES[a].localeCompare(STATE_NAMES[b])), [festivals])
  const focuses = useMemo(() => Array.from(new Set(festivals.map((f) => f.focus))).sort(), [festivals])
  const months = useMemo(() => Array.from(new Set(festivals.map(monthOf).filter((m): m is number => m != null))).sort((a, b) => a - b), [festivals])
  const shown = festivals.filter((f) => (state === 'all' || f.state === state) && (month === 'all' || monthOf(f) === Number(month)) && (focus === 'all' || f.focus === focus) && (!only27 || f.d27))

  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Festival finder</h3>
      <div className={`grid gap-3 mb-3 ${lockState ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
        {!lockState && (
          <label className="block text-sm">
            <span className={cap} style={{ color: 'var(--text-faint)' }}>State</span>
            <select value={state} onChange={(e) => setState(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="State">
              <option value="all">All states</option>
              {states.map((s) => (<option key={s} value={s}>{STATE_NAMES[s]}</option>))}
            </select>
          </label>
        )}
        <label className="block text-sm">
          <span className={cap} style={{ color: 'var(--text-faint)' }}>Month</span>
          <select value={month} onChange={(e) => setMonth(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Month">
            <option value="all">Any month</option>
            {months.map((m) => (<option key={m} value={m}>{MONTHS[m - 1]}</option>))}
          </select>
        </label>
        <label className="block text-sm">
          <span className={cap} style={{ color: 'var(--text-faint)' }}>Kind</span>
          <select value={focus} onChange={(e) => setFocus(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Kind of festival">
            <option value="all">Any kind</option>
            {focuses.map((x) => (<option key={x} value={x}>{x.charAt(0).toUpperCase() + x.slice(1)}</option>))}
          </select>
        </label>
      </div>
      <label className="flex items-center gap-2 text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
        <input type="checkbox" checked={only27} onChange={(e) => setOnly27(e.target.checked)} />
        Only festivals with a published 2027 date
      </label>
      <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }} aria-live="polite">{shown.length} of {festivals.length} festivals</p>
      <div className="grid gap-3">
        {shown.map((f) => (
          <div key={f.name} className="rounded-xl p-4" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <a href={f.url} target="_blank" rel="noopener nofollow" className="font-playfair text-lg font-bold underline underline-offset-2" style={{ color: 'var(--text-primary)' }}>{f.name}</a>
              <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{f.city}, {STATE_NAMES[f.state]}</span>
            </div>
            <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--text-primary)' }}>{f.d27 ? spanText(f.d27) : '2027 date not announced'}</strong>
              {!f.d27 && f.d26 ? `. In 2026: ${spanText(f.d26)}` : ''}
              {f.timing ? `. Usual timing: ${f.timing}` : ''}
              {f.admission ? `. Admission: ${f.admission}` : ''}.
            </div>
            {f.note && <div className="text-xs mt-1" style={{ color: 'var(--text-faint)' }}>{f.note}</div>}
          </div>
        ))}
        {!shown.length && <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No festival matches these filters.</p>}
      </div>
    </div>
  )
}

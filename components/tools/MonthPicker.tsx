'use client'

import { useState } from 'react'

export type PickSpecies = { id: string; name: string; latin: string; flag?: string; guide?: string; img: boolean; n: number }
export type PickPlace = { name: string; months: number[]; top: PickSpecies[][] | null }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'

/** Pick a month (and a place): record bars for the year and the species recorded most in that month. */
export default function MonthPicker({ places, title, startMonth }: { places: PickPlace[]; title: string; startMonth: number }) {
  const [pi, setPi] = useState(0)
  const [month, setMonth] = useState(startMonth)
  const p = places[pi]
  const max = Math.max(...p.months)
  const total = p.months.reduce((a, b) => a + b, 0)
  const list = p.top?.[month] ?? null
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{title}</h3>
      <div className={`grid gap-3 mb-4 ${places.length > 1 ? 'md:grid-cols-2' : ''}`}>
        {places.length > 1 && (
          <label className="block text-sm">
            <span className={cap} style={{ color: 'var(--text-faint)' }}>Place</span>
            <select value={pi} onChange={(e) => setPi(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Place">
              {places.map((x, i) => (<option key={x.name} value={i}>{x.name}</option>))}
            </select>
          </label>
        )}
        <label className="block text-sm">
          <span className={cap} style={{ color: 'var(--text-faint)' }}>Month</span>
          <select value={month} onChange={(e) => setMonth(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Month">
            {M.map((x, i) => (<option key={x} value={i}>{x}</option>))}
          </select>
        </label>
      </div>
      <div className="flex items-end gap-1 mb-1" style={{ height: 96 }}>
        {p.months.map((n, i) => (
          <button key={M[i]} type="button" onClick={() => setMonth(i)} aria-label={`${M[i]}: ${n.toLocaleString('en-US')} records`} className="flex-1 rounded-t" style={{ height: `${Math.max(3, (n / max) * 100)}%`, background: i === month ? '#a83a16' : '#e8b06a', border: 0, padding: 0, cursor: 'pointer' }} />
        ))}
      </div>
      <div className="flex gap-1 mb-3 text-xs" style={{ color: 'var(--text-faint)' }}>{M.map((x, i) => (<span key={x} className="flex-1 text-center" style={{ fontWeight: i === month ? 700 : 400 }}>{x.slice(0, 1)}</span>))}</div>
      <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }} aria-live="polite">
        <strong style={{ color: 'var(--text-primary)' }}>{M[month]} in {p.name}:</strong> {p.months[month].toLocaleString('en-US')} records, {((p.months[month] / total) * 100).toFixed(1)}% of the year. {p.months[month] === max ? 'This is the busiest month.' : `The busiest month is ${M[p.months.indexOf(max)]}.`}
      </p>
      {list ? (
        <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
          {list.map((s) => (
            <div key={s.id} className="rounded-xl overflow-hidden text-sm" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {s.img ? <img src={`/tools/species/${s.id}.jpg`} alt={`${s.name} (${s.latin})`} loading="lazy" width={240} height={150} style={{ width: '100%', height: 120, objectFit: 'cover', display: 'block' }} /> : <div style={{ height: 120, background: 'var(--accent-bg)' }} />}
              <div className="p-2">
                <div className="font-semibold leading-tight" style={{ color: 'var(--text-primary)' }}>{s.guide ? <a href={s.guide} className="underline underline-offset-2">{s.name}</a> : s.name}</div>
                <div className="text-xs italic" style={{ color: 'var(--text-faint)' }}>{s.latin}</div>
                <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{s.n.toLocaleString('en-US')} records</div>
                {s.flag && <div className="text-xs font-bold mt-1" style={{ color: '#b42318' }}>{s.flag}</div>}
              </div>
            </div>
          ))}
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>We hold month totals for {p.name}, not a species list yet.</p>)}
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>Shown by number of records, not by safety. A card without a red label is not a statement that the mushroom can be eaten.</p>
    </div>
  )
}

'use client'

import { useState } from 'react'

export type Place = { n: string; s: string; c: string; tag: string; line: string; note: string; u: string }
export type PlaceState = { name: string; cx: number; cy: number }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'

/** Pick a state (and a kind) to list places; a state without one shows the closest states that have some. */
export default function PlaceFinder({ title, places, states, start, kinds, noun, checked }: { title: string; places: Place[]; states: PlaceState[]; start: string; kinds: string[]; noun: string; checked: string }) {
  const [s, setS] = useState(start); const [k, setK] = useState('')
  const here = states.find((x) => x.name === s) ?? states[0]
  const pool = places.filter((x) => !k || x.tag === k)
  const mine = pool.filter((x) => x.s === s)
  const near = Array.from(new Set(pool.filter((x) => x.s !== s).map((x) => x.s))).map((name) => { const o = states.find((a) => a.name === name); return { name, d: o ? Math.hypot(o.cx - here.cx, o.cy - here.cy) : 9999 } }).sort((a, b) => a.d - b.d).slice(0, 3)
  const list = mine.length ? mine : pool.filter((x) => near.some((n) => n.name === x.s)).slice(0, 8)
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{title}</h3>
      <div className="grid gap-3 md:grid-cols-2 mb-4">
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Your state</span><select value={s} onChange={(e) => setS(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="State">{[...states].sort((a, b) => a.name.localeCompare(b.name)).map((x) => (<option key={x.name} value={x.name}>{x.name}</option>))}</select></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Kind</span><select value={k} onChange={(e) => setK(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Kind"><option value="">All</option>{kinds.map((x) => (<option key={x} value={x}>{x}</option>))}</select></label>
      </div>
      <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }} aria-live="polite"><strong style={{ color: 'var(--text-primary)' }}>{mine.length ? `${mine.length} in ${s}.` : `None on our list in ${s} yet.`}</strong>{!mine.length && ` Closest states with ${noun}: ${near.map((x) => x.name).join(', ')}.`}</p>
      <div className="grid gap-3 md:grid-cols-2">
        {list.map((x) => (
          <div key={x.n + x.s} className="rounded-xl p-4" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
            <div className="text-xs font-bold mb-1" style={{ color: 'var(--accent)' }}>{x.tag}</div>
            <a href={x.u} target="_blank" rel="noopener nofollow" className="font-semibold underline underline-offset-2" style={{ color: 'var(--text-primary)' }}>{x.n}</a>
            <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{x.c}, {x.s}</div>
            {x.line && <div className="text-sm font-semibold mt-1" style={{ color: 'var(--text-primary)' }}>{x.line}</div>}
            {x.note && <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{x.note}</div>}
          </div>))}
      </div>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>Read from each seller&apos;s own page on {checked}. Prices, stock and hours change, so call before you drive. No one paid to be listed.</p>
    </div>
  )
}

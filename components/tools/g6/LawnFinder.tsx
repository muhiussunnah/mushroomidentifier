'use client'

import { useState } from 'react'

export type GRow = { l: string; n: string; c: string[]; s: string[]; z: string[]; u: string; r: string; k: string; m: number[]; img: string | null; g?: string }
const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const COLOR = ['white', 'tan', 'brown', 'gray', 'yellow', 'orange', 'red', 'pink', 'green', 'purple']
const SHAPE: [string, string][] = [['umbrella', 'Wide umbrella'], ['flat', 'Rounded or flat cap'], ['bell', 'Bell or cone'], ['cluster', 'Tight cluster'], ['ball', 'Ball or egg'], ['spike', 'Spike or column'], ['nest', 'Tiny cup or nest']]
const SIZE: [string, string][] = [['s', 'Under 1 inch'], ['m', '1 to 4 inches'], ['l', 'Over 4 inches']]
export const RISK_TEXT: Record<string, [string, string]> = { emergency: ['Dog risk: emergency', '#b42318'], vet: ['Dog risk: call the vet', '#8a5a00'], watch: ['No known toxin, still remove', '#1f6b3b'] }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }

/** Match a lawn mushroom by color, shape, size and month, with the risk for a dog that eats it. */
export default function LawnFinder({ rows }: { rows: GRow[] }) {
  const [color, setColor] = useState('')
  const [shape, setShape] = useState('')
  const [size, setSize] = useState('')
  const [month, setMonth] = useState(-1)
  const [all, setAll] = useState(false)
  const tot = (r: GRow) => r.m.reduce((a, b) => a + b, 0)
  const list = rows.filter((r) => (!color || r.c.includes(color)) && (!shape || r.s.includes(shape)) && (!size || r.z.includes(size)) && (month < 0 || r.m[month] >= tot(r) * 0.03))
  const shown = all ? list : list.slice(0, 6)
  const worst = list.some((r) => r.r === 'emergency') ? 'emergency' : list.some((r) => r.r === 'vet') ? 'vet' : 'watch'
  const reset = <T,>(f: (v: T) => void) => (v: T) => { f(v); setAll(false) }
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>What is growing in your lawn?</h3>
      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Shape">
        {SHAPE.map(([v, t]) => (<button key={v} type="button" aria-pressed={shape === v} onClick={() => reset(setShape)(shape === v ? '' : v)} className="px-3 py-2 rounded-lg text-sm" style={shape === v ? { background: 'var(--accent)', color: '#fff', border: '1px solid var(--accent)' } : field}>{t}</button>))}
      </div>
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 mb-4">
        <label className="block text-sm"><span className="block text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}>Color</span><select value={color} onChange={(e) => reset(setColor)(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field}><option value="">Any</option>{COLOR.map((c) => (<option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>))}</select></label>
        <label className="block text-sm"><span className="block text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}>Cap width</span><select value={size} onChange={(e) => reset(setSize)(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field}><option value="">Any</option>{SIZE.map(([v, t]) => (<option key={v} value={v}>{t}</option>))}</select></label>
        <label className="block text-sm"><span className="block text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}>Month</span><select value={month} onChange={(e) => reset(setMonth)(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field}><option value={-1}>Any</option>{M.map((x, i) => (<option key={x} value={i}>{x}</option>))}</select></label>
      </div>
      <p className="text-sm font-semibold mb-3" aria-live="polite" style={{ color: list.length ? RISK_TEXT[worst][1] : 'var(--text-primary)' }}>{list.length ? `${list.length} possible. ${worst === 'emergency' ? 'At least one of them can kill, so keep dogs and children away.' : worst === 'vet' ? 'At least one of them makes dogs sick.' : 'None has a known toxin, but remove them anyway.'}` : 'No match. Clear a filter, or treat it as unknown and keep pets away.'}</p>
      <ul className="grid gap-3 sm:grid-cols-2 list-none p-0 m-0">
        {shown.map((r) => (
          <li key={r.l} className="flex gap-3 rounded-xl p-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
            {r.img && <img src={r.img} alt={`${r.n} (${r.l})`} width={96} height={96} loading="lazy" className="rounded-lg object-cover shrink-0" style={{ width: 96, height: 96 }} />}
            <div className="min-w-0 text-xs" style={{ color: 'var(--text-muted)' }}>
              <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{r.g ? <a href={r.g} className="underline underline-offset-2">{r.n}</a> : r.n}</p>
              <p className="mt-1">{r.k}</p>
              <p className="mt-1">Underside: {r.u}.</p>
              <p className="mt-1 font-bold" style={{ color: RISK_TEXT[r.r][1] }}>{RISK_TEXT[r.r][0]}</p>
            </div>
          </li>
        ))}
      </ul>
      {list.length > shown.length && <button type="button" onClick={() => setAll(true)} className="mt-4 px-4 py-2 rounded-lg text-sm font-bold" style={{ background: 'var(--accent)', color: '#fff' }}>Show all {list.length}</button>}
    </div>
  )
}

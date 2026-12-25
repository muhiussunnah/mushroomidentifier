'use client'

import { useState } from 'react'

type Item = { name: string; n: number; N: number[]; P: number[]; K: number[]; ph: number[]; ec: number[]; cn: number[] }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const ROWS: { k: 'N' | 'P' | 'K' | 'ph' | 'ec' | 'cn'; l: string; max: number; u: string; min?: number }[] = [{ k: 'N', l: 'Nitrogen', max: 4.5, u: '%' }, { k: 'P', l: 'Phosphate', max: 4.5, u: '%' }, { k: 'K', l: 'Potash', max: 4.5, u: '%' }, { k: 'ec', l: 'Salt', max: 7, u: ' mS/cm' }, { k: 'ph', l: 'pH', min: 5, max: 9.5, u: '' }]
const COLOR = ['#14532d', '#c2650f']

/** Two composts side by side as range bars. */
export default function ManureCompare({ items }: { items: Item[] }) {
  const [a, setA] = useState(items[0].name); const [b, setB] = useState(items[1].name)
  const pair = [a, b].map((n) => items.find((x) => x.name === n) ?? items[0])
  const mid = (r: number[]) => (r[0] + r[1]) / 2
  const [x, y] = pair; const more = (k: 'N' | 'P' | 'K' | 'ec') => { const q = mid(x[k]) / mid(y[k]); return q > 1.15 ? `more (${q.toFixed(1)} times)` : q < 0.87 ? `less (${(1 / q).toFixed(1)} times)` : 'about the same' }
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Compare two composts</h3>
      <div className="grid gap-3 md:grid-cols-2 mb-4">
        {[[a, setA, 'First'], [b, setB, 'Second']].map(([v, set, l], i) => (<label key={l as string} className="block text-sm"><span className="block text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}><span style={{ display: 'inline-block', width: 10, height: 10, background: COLOR[i], borderRadius: 3, marginRight: 6 }} />{l as string}</span><select value={v as string} onChange={(e) => (set as (s: string) => void)(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label={`${l} compost`}>{items.map((t) => (<option key={t.name} value={t.name}>{t.name}</option>))}</select></label>))}
      </div>
      {ROWS.map((r) => { const lo = r.min ?? 0; const pc = (n: number) => ((n - lo) / (r.max - lo)) * 100; return (
        <div key={r.k} className="mb-3">
          <div className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{r.l}</div>
          {pair.map((t, i) => (<div key={i} className="flex items-center gap-3 mb-1"><span className="relative flex-1" style={{ height: 12, background: 'var(--bg-secondary)', borderRadius: 4 }}><span className="absolute" style={{ left: `${pc(t[r.k][0])}%`, width: `${Math.max(1.5, pc(t[r.k][1]) - pc(t[r.k][0]))}%`, top: 0, height: 12, background: COLOR[i], borderRadius: 4 }} /></span><span className="text-xs text-right" style={{ width: 108, color: 'var(--text-muted)' }}>{t[r.k][0]} to {t[r.k][1]}{r.u}</span></div>))}
        </div>) })}
      {a !== b && <p className="text-sm rounded-xl p-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)', color: 'var(--text-muted)' }} aria-live="polite"><strong style={{ color: 'var(--text-primary)' }}>{x.name} against {y.name.toLowerCase()}:</strong> nitrogen {more('N')}, phosphate {more('P')}, potash {more('K')}, salt {more('ec')}.</p>}
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>Bars show the usual range in dry compost tested by the North Carolina state lab. The sentence compares the middle of each range.</p>
    </div>
  )
}

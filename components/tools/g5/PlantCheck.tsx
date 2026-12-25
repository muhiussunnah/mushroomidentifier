'use client'

import { useState } from 'react'
import { saltAfter } from './salt'

export type Plant = { n: string; k: string; t: number | null; sl: number | null; r: string; est: boolean; ph: [number, number] | null }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
const f = (n: number) => (Math.round(n * 10) / 10).toLocaleString('en-US')
/* Threshold used when the table gives only a rating: middle of that rating's band. */
const BAND: Record<string, number> = { sensitive: 1, 'moderately sensitive': 2, 'moderately tolerant': 4.5, tolerant: 7 }

export default function PlantCheck({ plants }: { plants: Plant[] }) {
  const [p, setP] = useState('Tomato'); const [inch, setInch] = useState(1); const [stage, setStage] = useState('plants'); const [wash, setWash] = useState(0)
  const x = plants.find((a) => a.n === p) ?? plants[0]
  const start = saltAfter(inch, 8); const now = 1 + (start - 1) * (1 - wash)
  const limit = x.t ?? BAND[x.r] ?? 1
  const acid = x.r === 'acid' || (x.ph != null && x.ph[1] <= 6)
  const verdict = acid ? { t: 'Skip mushroom compost here', c: '#b3261e' } : stage === 'seed' && now > 2 ? { t: 'Too salty for seed. Water it in first', c: '#b3261e' } : now <= limit ? { t: 'Good match', c: '#1b7f3b' } : now <= limit + 2 ? { t: 'Should cope, water well first', c: '#9a6700' } : { t: 'Use less, or wash the salts out first', c: '#b3261e' }
  const why = x.r === 'acid' ? `${x.n} wants acid soil, pH ${x.ph?.[0]} to ${x.ph?.[1]}. Fresh mushroom compost averages pH 6.6 and carries lime or gypsum.` : acid ? `${x.n} grows best at pH ${x.ph?.[0]} to ${x.ph?.[1]}. Compost at pH 6.6 pushes the soil the wrong way.` : `${x.n} is ${x.r}${x.t ? ` and starts to lose yield above ${x.t} dS/m` : ' to salt'}. This layer puts the soil near ${f(now)} dS/m${wash ? ' after watering' : ' before any watering'}.${x.ph ? ` It likes pH ${x.ph[0].toFixed(1)} to ${x.ph[1].toFixed(1)}.` : ''}`
  const groups: [string, string][] = [['vegetable', 'Vegetables'], ['fruit', 'Fruit'], ['ornamental', 'Shrubs']]
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Will this plant take mushroom compost?</h3>
      <div className="grid gap-3 md:grid-cols-2 mb-4">
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Plant</span><select value={p} onChange={(e) => setP(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Plant">{groups.map(([k, g]) => (<optgroup key={k} label={g}>{plants.filter((a) => a.k === k).map((a) => (<option key={a.n} value={a.n}>{a.n}</option>))}</optgroup>))}</select></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Compost layer, dug 8 inches deep</span><select value={inch} onChange={(e) => setInch(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Layer">{[[0.25, '1/4 inch'], [0.5, '1/2 inch'], [1, '1 inch'], [2, '2 inches'], [3, '3 inches']].map(([v, l]) => (<option key={v} value={v}>{l}</option>))}</select></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Planting</span><select value={stage} onChange={(e) => setStage(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Planting stage"><option value="plants">Grown plants or transplants</option><option value="seed">Sowing seed</option></select></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Water run through first</span><select value={wash} onChange={(e) => setWash(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Leaching"><option value={0}>None</option><option value={0.5}>6 inches (cuts salt by half)</option><option value={0.8}>12 inches (cuts salt by 80%)</option></select></label>
      </div>
      <div className="rounded-xl p-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }} aria-live="polite">
        <div className="font-playfair text-2xl font-bold" style={{ color: 'var(--text-primary)' }}><span style={{ display: 'inline-block', width: 14, height: 14, borderRadius: 7, background: verdict.c, marginRight: 10 }} />{verdict.t}</div>
        <p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>{why}</p>
      </div>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>A rough guide for fresh, salty compost in a soil that starts at 1 dS/m. Aged or bagged compost can be far milder. A soil test beats any calculator.</p>
    </div>
  )
}

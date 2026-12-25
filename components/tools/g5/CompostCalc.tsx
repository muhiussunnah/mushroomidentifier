'use client'

import { useState } from 'react'

export type Job = { id: string; label: string; depth: number; range: string }
export type YardFacts = { lb: number; lbLow: number; lbHigh: number; n: number; p: number; k: number }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
const f = (n: number, d = 1) => (Math.round(n * 10 ** d) / 10 ** d).toLocaleString('en-US', { maximumFractionDigits: d })
const val = (s: string) => { const n = Number(s.replace(',', '.')); return Number.isFinite(n) && n > 0 ? n : 0 }

/** Cubic yards, bags, weight, cost and nutrients for a layer of mushroom compost. */
export default function CompostCalc({ title, jobs, facts, price, area = false }: { title: string; jobs: Job[]; facts: YardFacts; price: number; area?: boolean }) {
  const [job, setJob] = useState(jobs[0].id)
  const [l, setL] = useState(area ? '1000' : '20'); const [w, setW] = useState(area ? '' : '10')
  const [depth, setDepth] = useState(String(jobs[0].depth)); const [bag, setBag] = useState('1'); const [cost, setCost] = useState(String(Math.round(price)))
  const j = jobs.find((x) => x.id === job) ?? jobs[0]
  const sq = area ? val(l) : val(l) * val(w)
  const cuft = (sq * val(depth)) / 12; const yd = cuft / 27
  const box = (big: string, small: string) => (<div key={small} className="rounded-xl p-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }}><div className="font-playfair text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{big}</div><div className="text-xs" style={{ color: 'var(--text-muted)' }}>{small}</div></div>)
  const input = (label: string, v: string, set: (s: string) => void) => (<label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>{label}</span><input type="number" min="0" step="any" inputMode="decimal" value={v} onChange={(e) => set(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label={label} /></label>)
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{title}</h3>
      <label className="block text-sm mb-3"><span className={cap} style={{ color: 'var(--text-faint)' }}>What is it for?</span>
        <select value={job} onChange={(e) => { const n = jobs.find((x) => x.id === e.target.value) ?? jobs[0]; setJob(n.id); setDepth(String(n.depth)) }} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Job">{jobs.map((x) => (<option key={x.id} value={x.id}>{x.label}</option>))}</select>
      </label>
      <div className="grid gap-3 grid-cols-2 md:grid-cols-3 mb-2">
        {area ? input('Lawn area (sq ft)', l, setL) : <>{input('Length (feet)', l, setL)}{input('Width (feet)', w, setW)}</>}
        {input('Layer (inches)', depth, setDepth)}
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Bag size</span><select value={bag} onChange={(e) => setBag(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Bag size">{['0.75', '1', '1.5', '2'].map((b) => (<option key={b} value={b}>{b} cu ft</option>))}</select></label>
        {input('Price per yard ($)', cost, setCost)}
      </div>
      <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>{j.range}</p>
      {yd > 0 ? (
        <div className="grid gap-3 grid-cols-2 md:grid-cols-3" aria-live="polite">
          {box(`${f(yd, 2)} cu yd`, `${f(cuft)} cubic feet for ${f(sq, 0)} sq ft`)}
          {box(`${Math.ceil(cuft / Number(bag))} bags`, `of ${bag} cubic foot`)}
          {box(`${f(yd * facts.lb, 0)} lb`, `lab average, ${f(yd * facts.lbLow, 0)} to ${f(yd * facts.lbHigh, 0)}`)}
          {box(val(cost) ? `$${f(yd * val(cost), 0)}` : 'n/a', 'in bulk, before delivery')}
          {box(`${f(yd * facts.n)} lb nitrogen`, 'total, released over years')}
          {box(`${f(yd * facts.p)} and ${f(yd * facts.k)} lb`, 'phosphate and potash')}
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter sizes above zero.</p>)}
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>Weight and nutrients use the average of 30 fresh samples tested at Penn State ({f(facts.lb, 0)} lb per cubic yard, loose). Wet or packed compost weighs more.</p>
    </div>
  )
}

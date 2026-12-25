'use client'

import { useState } from 'react'

export type Drink = { id: string; label: string; mg: number; per: string }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
const LIMIT = 400
const num = (x: string) => { const v = Number(x.replace(',', '.')); return Number.isFinite(v) && v > 0 ? v : 0 }

/** Adds up a day's caffeine from mushroom coffee and other drinks, against the 400 mg the FDA cites for most adults. */
export default function CaffeineCalc({ drinks, others, start }: { drinks: Drink[]; others: Drink[]; start: string }) {
  const [id, setId] = useState(start); const [cups, setCups] = useState('2'); const [own, setOwn] = useState('')
  const [oid, setOid] = useState(others[0].id); const [oc, setOc] = useState('0')
  const d = drinks.find((x) => x.id === id); const mg = id === 'own' ? num(own) : d?.mg ?? 0; const o = others.find((x) => x.id === oid) as Drink
  const a = mg * num(cups); const b = o.mg * num(oc); const total = a + b; const pct = Math.round((total / LIMIT) * 100)
  const left = mg > 0 ? Math.max(0, Math.floor((LIMIT - total) / mg)) : 0
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Add up your caffeine for the day</h3>
      <div className="grid gap-3 md:grid-cols-[2fr_1fr] mb-3">
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Mushroom coffee</span><select value={id} onChange={(e) => setId(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Mushroom coffee">{drinks.map((x) => (<option key={x.id} value={x.id}>{x.label} ({x.mg} mg)</option>))}<option value="own">Another brand: type the mg</option></select></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Cups a day</span><input type="number" min="0" step="0.5" inputMode="decimal" value={cups} onChange={(e) => setCups(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Cups of mushroom coffee" /></label>
      </div>
      {id === 'own' && <label className="block text-sm mb-3"><span className={cap} style={{ color: 'var(--text-faint)' }}>Caffeine per cup on the label, mg</span><input type="number" min="0" step="any" inputMode="decimal" value={own} onChange={(e) => setOwn(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Caffeine per cup in milligrams" /></label>}
      <div className="grid gap-3 md:grid-cols-[2fr_1fr] mb-4">
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Plus another drink</span><select value={oid} onChange={(e) => setOid(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Another drink">{others.map((x) => (<option key={x.id} value={x.id}>{x.label} ({x.mg} mg)</option>))}</select></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>How many</span><input type="number" min="0" step="1" inputMode="numeric" value={oc} onChange={(e) => setOc(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="How many of the other drink" /></label>
      </div>
      <div className="rounded-xl p-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }} aria-live="polite">
        <div className="font-playfair text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>{Math.round(total)} mg today</div>
        <div className="rounded-full overflow-hidden mt-2 mb-2" style={{ height: 12, background: '#ffffff', border: '1px solid var(--border-hover)' }}><div style={{ width: `${Math.min(100, pct)}%`, height: '100%', background: total > LIMIT ? '#b42318' : 'var(--accent)' }} /></div>
        <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{pct}% of the 400 mg a day the FDA cites for most adults. {total > LIMIT ? 'You are over that amount.' : mg > 0 ? `Room for ${left} more ${left === 1 ? 'cup' : 'cups'} of this one.` : ''}</div>
      </div>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>Mushroom coffee figures are the maker&apos;s own. Your cup changes with the scoop and the brew. Pregnant, on medicine or sensitive to caffeine? Your limit is lower, so ask your doctor.</p>
    </div>
  )
}

'use client'

import { useMemo, useState } from 'react'

const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
type Rule = { id: string; label: string; from: string; min: number; max: number; unit: 'day' | 'month' | 'year'; where: string }
/* USDA FoodKeeper ranges, plus UC Davis storage life by temperature for fresh mushrooms. */
const RULES: Rule[] = [
  { id: 'fresh', label: 'Fresh mushrooms in the fridge', from: 'the day you bought them', min: 3, max: 7, unit: 'day', where: 'fridge' },
  { id: 'cooked', label: 'Cooked mushrooms or leftovers', from: 'the day you cooked them', min: 3, max: 4, unit: 'day', where: 'fridge' },
  { id: 'soup', label: 'Mushroom soup, homemade', from: 'the day you cooked it', min: 3, max: 4, unit: 'day', where: 'fridge' },
  { id: 'canned-open', label: 'Canned mushrooms, opened', from: 'the day you opened the can', min: 3, max: 4, unit: 'day', where: 'fridge' },
  { id: 'canned', label: 'Canned mushrooms, unopened', from: 'the day you bought them', min: 2, max: 5, unit: 'year', where: 'pantry' },
  { id: 'dried', label: 'Dried mushrooms, unopened', from: 'the day you bought them', min: 1, max: 2, unit: 'year', where: 'pantry' },
  { id: 'dried-open', label: 'Dried mushrooms, opened', from: 'the day you opened the pack', min: 3, max: 3, unit: 'month', where: 'pantry' },
  { id: 'frozen', label: 'Fresh mushrooms in the freezer', from: 'the day you froze them', min: 10, max: 12, unit: 'month', where: 'freezer' },
]
const add = (d: Date, n: number, u: Rule['unit']) => { const x = new Date(d); if (u === 'day') x.setDate(x.getDate() + n); if (u === 'month') x.setMonth(x.getMonth() + n); if (u === 'year') x.setFullYear(x.getFullYear() + n); return x }
const f = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export default function Freshness() {
  const [id, setId] = useState('fresh')
  const [date, setDate] = useState('')
  const [temp, setTemp] = useState('unknown')
  const r = RULES.find((x) => x.id === id) as Rule
  const out = useMemo(() => {
    const now = new Date(); now.setHours(0, 0, 0, 0)
    const start = date ? new Date(`${date}T00:00:00`) : now
    let { min, max } = r
    if (r.id === 'fresh' && temp === '35') { min = 5; max = 7 }
    if (r.id === 'fresh' && temp === '40') { min = 2; max = 3 }
    const a = add(start, min, r.unit); const b = add(start, max, r.unit)
    const state = start > now ? 'future' : now <= a ? 'good' : now <= b ? 'check' : 'over'
    return { a, b, state, min, max }
  }, [r, date, temp])
  const color = out.state === 'good' ? '#166534' : out.state === 'check' ? '#9a5b00' : out.state === 'over' ? '#b42318' : 'var(--text-primary)'
  const head = out.state === 'good' ? 'Within the usual storage time' : out.state === 'check' ? 'In the last days: use now and check first' : out.state === 'over' ? 'Past the usual storage time' : 'That date is in the future'
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Are my mushrooms still within date?</h3>
      <div className="grid gap-3 md:grid-cols-3 mb-4">
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>What do you have?</span>
          <select value={id} onChange={(e) => setId(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Kind of mushrooms">{RULES.map((x) => (<option key={x.id} value={x.id}>{x.label}</option>))}</select></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Since {r.from.replace('the day ', '')}</span>
          <input type="date" value={date} max={iso(new Date())} onChange={(e) => setDate(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Start date" /></label>
        {id === 'fresh' && (
          <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Fridge temperature</span>
            <select value={temp} onChange={(e) => setTemp(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Fridge temperature"><option value="unknown">I do not know</option><option value="35">About 35°F (cold)</option><option value="40">About 40°F (warmer)</option></select></label>
        )}
      </div>
      <div className="rounded-xl p-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }} aria-live="polite" suppressHydrationWarning>
        <div className="font-playfair text-2xl font-bold" style={{ color }}>{date ? head : 'Pick a date to check'}</div>
        <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
          Usual time in the {r.where}: <strong style={{ color: 'var(--text-primary)' }}>{out.min === out.max ? out.min : `${out.min} to ${out.max}`} {r.unit}{out.max > 1 ? 's' : ''}</strong> from {r.from}.
          {date && out.state !== 'future' ? ` That runs to ${f(out.a)}${out.min === out.max ? '' : `, at the latest ${f(out.b)}`}.` : ''}
        </div>
      </div>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>Dates cannot see your mushrooms. Throw them out if they are slimy, have wet dark patches, smell sour or fishy, or show mold, whatever the date says. Ranges: USDA FoodKeeper; the two temperature settings: UC Davis Postharvest Center.</p>
    </div>
  )
}

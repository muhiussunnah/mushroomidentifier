'use client'

import { useState } from 'react'
import { usd, usdShort } from '@/lib/money'

export type CalcRange = { id: string; label: string; n: number; sellers: number; low: number; mid: number; high: number }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
const UNITS = [{ k: 'oz', label: 'ounces', lb: 1 / 16 }, { k: 'g', label: 'grams', lb: 1 / 453.592 }, { k: 'lb', label: 'pounds', lb: 1 }, { k: 'kg', label: 'kilograms', lb: 2.20462 }]

/** Low, middle and high price for any weight, from the listed prices per pound. */
export default function PriceCalc({ ranges, checked, title, unit: startUnit = 'lb' }: { ranges: CalcRange[]; checked: string; title: string; unit?: string }) {
  const [id, setId] = useState(ranges[0].id)
  const [amount, setAmount] = useState('1')
  const [unit, setUnit] = useState(startUnit)
  const r = ranges.find((x) => x.id === id) ?? ranges[0]
  const n = Number(amount.replace(',', '.'))
  const lb = Number.isFinite(n) && n > 0 ? n * (UNITS.find((u) => u.k === unit) ?? UNITS[0]).lb : 0
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{title}</h3>
      <div className="grid gap-3 md:grid-cols-3 mb-4">
        <label className="block text-sm">
          <span className={cap} style={{ color: 'var(--text-faint)' }}>Kind</span>
          <select value={id} onChange={(e) => setId(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Kind and form">
            {ranges.map((x) => (<option key={x.id} value={x.id}>{x.label}</option>))}
          </select>
        </label>
        <label className="block text-sm">
          <span className={cap} style={{ color: 'var(--text-faint)' }}>How much</span>
          <input type="number" inputMode="decimal" min="0" step="any" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Amount" />
        </label>
        <label className="block text-sm">
          <span className={cap} style={{ color: 'var(--text-faint)' }}>Unit</span>
          <select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Unit of weight">
            {UNITS.map((u) => (<option key={u.k} value={u.k}>{u.label}</option>))}
          </select>
        </label>
      </div>
      {lb > 0 ? (
        <div className="rounded-xl p-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }} aria-live="polite">
          <div className="font-playfair text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>{r.low === r.high ? usd(r.low * lb) : `${usd(r.low * lb)} to ${usd(r.high * lb)}`}</div>
          <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
            Middle of the listings: <strong style={{ color: 'var(--text-primary)' }}>{usd(r.mid * lb)}</strong>. Based on {r.n} listed price{r.n > 1 ? 's' : ''} from {r.sellers} seller{r.sellers > 1 ? 's' : ''}, {usdShort(r.low)} to {usdShort(r.high)} a pound.
          </div>
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter a weight above zero.</p>)}
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>Multiplies your weight by the lowest, middle and highest listed price per pound in our check of {checked}. Shipping is not included. This is not an offer or an appraisal.</p>
    </div>
  )
}

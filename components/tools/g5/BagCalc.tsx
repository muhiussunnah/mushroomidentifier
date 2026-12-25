'use client'

import { useState } from 'react'

const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
const num = (x: string) => { const v = Number(x.replace(',', '.').replace('$', '')); return Number.isFinite(v) && v > 0 ? v : 0 }
const usd = (n: number) => `$${n.toFixed(2)}`
const SIZES = [{ v: 0.75, l: '0.75 cubic foot' }, { v: 1, l: '1 cubic foot' }, { v: 1.5, l: '1.5 cubic feet' }, { v: 2, l: '2 cubic feet' }, { v: 1.001, l: '40 lb, size not given' }]

/** Price per cubic foot of the bag in front of you, against the listed bags and a loose cubic yard. */
export default function BagCalc({ prices, yard, checked }: { prices: number[]; yard: number; checked: string }) {
  const [price, setPrice] = useState('7.99'); const [size, setSize] = useState(1); const [area, setArea] = useState('50'); const [deep, setDeep] = useState(1)
  const cf = size === 1.001 ? 1 : size; const p = num(price); const unit = p / cf
  const need = (num(area) * deep) / 12; const bags = Math.ceil(need / cf - 1e-9); const total = bags * p
  const cheaper = prices.filter((x) => x < unit - 0.005).length; const yards = Math.max(1, Math.ceil((need / 27) * 2) / 2); const bulk = yards * yard
  const even = unit > 0 ? Math.ceil(yard / unit) : 0
  const word = !p ? 'Enter the price on the bag' : unit <= 8 ? 'A good price' : unit <= 14 ? 'About average for a store bag' : 'Dear. Try a local yard first'
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Is this bag a good price?</h3>
      <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-4">
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Price of one bag, $</span><input type="number" min="0" step="any" inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Price of one bag" /></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Bag size</span><select value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Bag size">{SIZES.map((x) => (<option key={x.v} value={x.v}>{x.l}</option>))}</select></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Bed, square feet</span><input type="number" min="0" step="any" inputMode="decimal" value={area} onChange={(e) => setArea(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Bed area in square feet" /></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Layer</span><select value={deep} onChange={(e) => setDeep(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Layer depth">{[[0.25, '1/4 inch'], [0.5, '1/2 inch'], [1, '1 inch'], [2, '2 inches'], [3, '3 inches']].map(([v, l]) => (<option key={v} value={v}>{l}</option>))}</select></label>
      </div>
      <div className="rounded-xl p-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }} aria-live="polite">
        <div className="font-playfair text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>{p ? `${usd(unit)} a cubic foot` : 'Enter a price'}</div>
        <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{word}{p ? `. ${cheaper} of the ${prices.length} bags on our list cost less per cubic foot.` : '.'}</div>
        {p > 0 && need > 0 && <div className="text-sm mt-3" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>Your bed:</strong> {need.toFixed(1)} cubic feet, so {bags} {bags === 1 ? 'bag' : 'bags'} for {usd(total)}. {yards === 1 ? 'One loose cubic yard' : `${yards} loose cubic yards`} (27 cubic feet each) costs about {usd(bulk)} at the middle pickup price. {total > bulk ? 'Loose is cheaper here.' : 'Bags are cheaper here.'} At this bag price, loose wins from {even} cubic feet up.</div>}
      </div>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>A 40 lb bag without a printed volume is counted as 1 cubic foot. Listings show 40 lb bags of both 1 and 1.5 cubic feet. Prices checked {checked}; tax and delivery are not included.</p>
    </div>
  )
}

'use client'

import { useState } from 'react'

export type ConvType = { key: string; name: string; water: number; cupSliced: number | null; cupWhole: number | null; piece: { l: string; g: number } | null }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
const f = (n: number, d = 1) => (Math.round(n * 10 ** d) / 10 ** d).toLocaleString('en-US', { maximumFractionDigits: d })

/** Fresh weight, cups, pieces and dried weight of mushrooms, from USDA weights and water content. */
export default function Convert({ types, dryWater }: { types: ConvType[]; dryWater: number }) {
  const [k, setK] = useState(types[0].key); const [n, setN] = useState('8'); const [u, setU] = useState('oz')
  const t = types.find((x) => x.key === k) ?? types[0]
  const ratio = (100 - dryWater) / (100 - t.water)
  const units: { k: string; l: string; g: number }[] = [
    { k: 'oz', l: 'ounces, fresh', g: 28.3495 }, { k: 'lb', l: 'pounds, fresh', g: 453.592 }, { k: 'g', l: 'grams, fresh', g: 1 },
    ...(t.cupSliced ? [{ k: 'cs', l: 'cups, sliced', g: t.cupSliced }] : []), ...(t.cupWhole ? [{ k: 'cw', l: 'cups, whole', g: t.cupWhole }] : []), ...(t.piece ? [{ k: 'p', l: t.piece.l, g: t.piece.g }] : []),
    { k: 'dz', l: 'ounces, dried', g: 28.3495 * ratio }, { k: 'dg', l: 'grams, dried', g: ratio },
  ]
  const unit = units.find((x) => x.k === u) ?? units[0]
  const v = Number(n.replace(',', '.')); const g = Number.isFinite(v) && v > 0 ? v * unit.g : 0
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Mushroom converter</h3>
      <div className="grid gap-3 md:grid-cols-3 mb-4">
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Mushroom</span><select value={k} onChange={(e) => setK(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Mushroom">{types.map((x) => (<option key={x.key} value={x.key}>{x.name}</option>))}</select></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Amount</span><input type="number" min="0" step="any" inputMode="decimal" value={n} onChange={(e) => setN(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Amount" /></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Unit</span><select value={unit.k} onChange={(e) => setU(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Unit">{units.map((x) => (<option key={x.k} value={x.k}>{x.l}</option>))}</select></label>
      </div>
      <div className="grid gap-3 grid-cols-2 md:grid-cols-3" aria-live="polite">
        {units.filter((x) => x.k !== unit.k && x.k !== 'dg').map((x) => (
          <div key={x.k} className="rounded-xl p-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }}><div className="font-playfair text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{f(g / x.g, x.k === 'g' ? 0 : g / x.g < 1 ? 2 : 1)}</div><div className="text-xs" style={{ color: 'var(--text-muted)' }}>{x.l}</div></div>))}
      </div>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>1 pound of dried {t.name.toLowerCase()} mushrooms takes about {f(ratio)} pounds of fresh, worked out from USDA water content ({f(t.water)}% fresh, {f(dryWater)}% dried).</p>
    </div>
  )
}

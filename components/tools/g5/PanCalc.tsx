'use client'

import { useState } from 'react'

const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
const FAT = [{ k: 'none', l: 'No added fat', tbsp: 0 }, { k: 'butter', l: 'Butter', tbsp: 102 }, { k: 'oil', l: 'Olive oil', tbsp: 119 }]

/** Calories in a pan of sauteed mushrooms: raw weight plus the fat you add. */
export default function PanCalc({ rawKcal }: { rawKcal: number }) {
  const [oz, setOz] = useState('8'); const [fat, setFat] = useState('butter'); const [tb, setTb] = useState('1'); const [sv, setSv] = useState('2')
  const n = (x: string) => { const v = Number(x.replace(',', '.')); return Number.isFinite(v) && v > 0 ? v : 0 }
  const m = (n(oz) * 28.3495 * rawKcal) / 100
  const f = (FAT.find((x) => x.k === fat)?.tbsp ?? 0) * n(tb)
  const total = m + (fat === 'none' ? 0 : f)
  const share = total ? Math.round(((total - m) / total) * 100) : 0
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Calories in your pan</h3>
      <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-4">
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Raw mushrooms, oz</span><input type="number" min="0" step="any" inputMode="decimal" value={oz} onChange={(e) => setOz(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Raw mushrooms in ounces" /></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Fat</span><select value={fat} onChange={(e) => setFat(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Fat">{FAT.map((x) => (<option key={x.k} value={x.k}>{x.l}</option>))}</select></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Tablespoons</span><input type="number" min="0" step="0.5" inputMode="decimal" value={fat === 'none' ? '0' : tb} disabled={fat === 'none'} onChange={(e) => setTb(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Tablespoons of fat" /></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Servings</span><input type="number" min="1" step="1" inputMode="numeric" value={sv} onChange={(e) => setSv(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Servings" /></label>
      </div>
      <div className="rounded-xl p-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }} aria-live="polite">
        <div className="font-playfair text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>{Math.round(total / (n(sv) || 1))} calories a serving</div>
        <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{Math.round(total)} in the whole pan: {Math.round(m)} from the mushrooms and {Math.round(total - m)} from the fat{share ? ` (${share}% of the total)` : ''}.</div>
      </div>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>Counts all the fat you put in the pan. If some stays behind, the plate holds a little less. Butter 102 and olive oil 119 calories a tablespoon, USDA.</p>
    </div>
  )
}

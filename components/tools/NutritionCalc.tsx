'use client'

import { useMemo, useState } from 'react'
import { NUTRIENTS, fmt, pctDv } from '@/lib/nutrition'

export type CalcFood = { id: number; label: string; n: Record<string, number>; portions: { label: string; g: number }[] }

const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
const BASE_UNITS = [{ label: 'grams', g: 1 }, { label: 'ounces', g: 28.3495 }, { label: 'pounds', g: 453.592 }]

/** Nutrition label for any amount of any of the given USDA records. */
export default function NutritionCalc({ foods, title, checked, start = 100 }: { foods: CalcFood[]; title: string; checked: string; start?: number }) {
  const [id, setId] = useState(foods[0].id)
  const [amount, setAmount] = useState(String(start))
  const [unit, setUnit] = useState('grams')
  const food = foods.find((f) => f.id === id) ?? foods[0]
  const units = useMemo(() => [...BASE_UNITS, ...food.portions.map((p) => ({ label: `${p.label} (${fmt(p.g, 1)} g)`, g: p.g }))], [food])
  const picked = units.find((u) => u.label === unit) ?? units[0]
  const count = Number(amount.replace(',', '.'))
  const grams = Number.isFinite(count) && count > 0 ? count * picked.g : 0
  const of = (key: string) => ((food.n[key] ?? 0) * grams) / 100

  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{title}</h3>
      <div className="grid gap-3 md:grid-cols-3 mb-4">
        <label className="block text-sm md:col-span-1">
          <span className={cap} style={{ color: 'var(--text-faint)' }}>Mushroom</span>
          <select value={id} onChange={(e) => { setId(Number(e.target.value)); setUnit('grams') }} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Mushroom and preparation">
            {foods.map((f) => (<option key={f.id} value={f.id}>{f.label}</option>))}
          </select>
        </label>
        <label className="block text-sm">
          <span className={cap} style={{ color: 'var(--text-faint)' }}>Amount</span>
          <input type="number" inputMode="decimal" min="0" step="any" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Amount" />
        </label>
        <label className="block text-sm">
          <span className={cap} style={{ color: 'var(--text-faint)' }}>Unit</span>
          <select value={picked.label} onChange={(e) => setUnit(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Unit">
            {units.map((u) => (<option key={u.label} value={u.label}>{u.label}</option>))}
          </select>
        </label>
      </div>

      {grams > 0 ? (
        <div aria-live="polite">
          <div className="rounded-xl p-4 mb-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }}>
            <div className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-faint)' }}>{fmt(grams, 1)} g of {food.label}</div>
            <div className="font-playfair text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>{fmt(of('kcal'), 0)} calories</div>
            <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              {fmt(of('protein'), 1)} g protein, {fmt(of('carbs'), 1)} g carbohydrate, {fmt(of('fiber'), 1)} g fiber, {fmt(of('fat'), 1)} g fat
            </div>
          </div>
          <div className="rounded-xl overflow-x-auto" style={{ border: '1px solid var(--border)' }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: 'var(--bg-secondary)' }}>
                  <th className="text-left p-2 font-semibold" style={{ color: 'var(--accent)' }}>Nutrient</th>
                  <th className="text-right p-2 font-semibold" style={{ color: 'var(--accent)' }}>Amount</th>
                  <th className="text-right p-2 font-semibold" style={{ color: 'var(--accent)' }}>% Daily Value</th>
                </tr>
              </thead>
              <tbody>
                {NUTRIENTS.filter((x) => food.n[x.key] != null).map((x) => {
                  const pct = pctDv(of(x.key), x.dv)
                  return (
                    <tr key={x.key} style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                      <td className="p-2" style={{ paddingLeft: x.indent ? 24 : undefined, color: x.indent ? undefined : 'var(--text-primary)' }}>{x.label}</td>
                      <td className="p-2 text-right whitespace-nowrap">{fmt(of(x.key), x.digits)} {x.unit}</td>
                      <td className="p-2 text-right">{pct == null ? '' : `${pct}%`}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter an amount above zero.</p>
      )}
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>
        Values come from USDA FoodData Central, read on {checked}, scaled from USDA&apos;s per 100 g figures. % Daily Value uses the FDA values for adults on a 2,000 calorie diet. A blank means the FDA sets no Daily Value. Real mushrooms vary with strain, growing conditions and water content.
      </p>
    </div>
  )
}

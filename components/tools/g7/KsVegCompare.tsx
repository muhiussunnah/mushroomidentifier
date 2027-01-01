'use client'

import { useState } from 'react'
import { Box, Pick, Note } from '@/components/tools/g6/KUi'
import { VEG_NUTRIENTS, SPINACH, placeAmong, num, type VegFood, type VegMush } from './KsVegData'

const ratio = (a: number, b: number) => {
  if (!a && !b) return 'none in either'
  if (!b) return 'only the mushroom has it'
  if (!a) return 'none in the mushroom'
  const r = a / b
  if (r > 0.91 && r < 1.1) return 'about the same'
  return r >= 1 ? `${num(r, r >= 10 ? 0 : 1)} times as much` : `${num((1 - r) * 100, 0)}% less`
}

/** A mushroom next to one vegetable or meat, per 100 g, and its place among the 20 raw vegetables FDA lists (USDA FoodData Central values passed in from the page). */
export default function KsVegCompare({ mush, foods }: { mush: VegMush[]; foods: VegFood[] }) {
  const [m, setM] = useState(mush[0].k); const [f, setF] = useState(String(foods.find((x) => x.name === 'Broccoli')?.fdcId ?? foods[0].fdcId))
  const a = mush.find((x) => x.k === m) as VegMush; const b = foods.find((x) => String(x.fdcId) === f) as VegFood
  const twenty = foods.filter((x) => x.group === 'veg' && x.fdcId !== SPINACH)
  const opts = [...foods.filter((x) => x.group === 'veg'), ...foods.filter((x) => x.group !== 'veg')].map((x) => ({ k: String(x.fdcId), l: x.group === 'veg' ? `${x.name}, raw` : x.name }))
  return (
    <Box title="Mushroom vs vegetable vs meat, per 100 g">
      <div className="grid gap-3 sm:grid-cols-2 mb-4">
        <Pick label="Mushroom, raw" value={m} onChange={setM} opts={mush} />
        <Pick label="Compare with" value={f} onChange={setF} opts={opts} />
      </div>
      <div className="rounded-xl overflow-x-auto" style={{ border: '1px solid var(--border-hover)' }} aria-live="polite">
        <table className="w-full text-sm">
          <thead><tr style={{ background: 'var(--accent-bg)' }}>{['Per 100 g', a.l, b.name, 'Mushroom has', 'Place among 20 vegetables'].map((h) => (<th key={h} className="text-left p-2 font-semibold" style={{ color: 'var(--text-primary)' }}>{h}</th>))}</tr></thead>
          <tbody>{VEG_NUTRIENTS.map((x) => { const va = a.n[x.key] ?? 0, vb = b.n[x.key] ?? 0; const place = placeAmong(va, twenty.map((t) => t.n[x.key] ?? 0)); return (
            <tr key={x.key} style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}>
              <td className="p-2 font-semibold" style={{ color: 'var(--text-primary)' }}>{x.label}</td>
              <td className="p-2 whitespace-nowrap">{num(va, x.digits)} {x.unit}</td>
              <td className="p-2 whitespace-nowrap">{num(vb, x.digits)} {x.unit}</td>
              <td className="p-2">{ratio(va, vb)}</td>
              <td className="p-2 whitespace-nowrap">{place} of {twenty.length + 1}</td>
            </tr>) })}</tbody>
        </table>
      </div>
      <Note>Values are USDA FoodData Central figures per 100 g. Vegetables are raw; the beef and chicken are cooked, which is how they are eaten. The place column ranks the mushroom against the other 19 vegetables on the FDA list of the 20 most eaten raw vegetables, highest value first.</Note>
    </Box>
  )
}

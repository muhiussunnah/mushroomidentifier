'use client'

import { useState } from 'react'
import { Box, Pick, Num, Check, Note, Line, Em } from './KUi'
import { fx, pos, usd } from './kmath'
import { SH, SWAPS, PLANT, DISHES, byKey, type Dish } from './swaps'

export type SwapFacts = Record<string, { water: number | null; perLb: number | null }>

/** Best stand-ins for a missing mushroom by dish, with amount, water and price differences. */
export default function SwapFinder({ facts, driedWater, checked }: { facts: SwapFacts; driedWater: number; checked: string }) {
  const [k, setK] = useState('cremini'); const [dish, setDish] = useState<string>('saute'); const [oz, setOz] = useState('8'); const [none, setNone] = useState(false)
  const from = byKey(k); const list = SWAPS[k] ?? []
  const fits = list.filter((s) => byKey(s.to).uses.includes(dish as Dish)); const show = fits.length ? fits : list
  const amt = pos(oz)
  const a = facts[k]
  const plants = PLANT.filter((p) => p.uses.includes(dish as Dish))
  return (
    <Box title="Find a mushroom swap">
      <div className="grid gap-3 sm:grid-cols-3 mb-3">
        <Pick label="Mushroom you are missing" value={k} onChange={(v) => { setK(v); setOz(byKey(v).dried ? '0.5' : '8') }} opts={SH.filter((s) => SWAPS[s.k]).map((s) => ({ k: s.k, l: s.name }))} />
        <Pick label="Dish" value={dish} onChange={setDish} opts={DISHES} />
        <Num label="Amount in the recipe, oz" value={oz} onChange={setOz} />
      </div>
      <Check label="No mushrooms at all, please" on={none} onChange={setNone} />
      <div className="mt-4 space-y-3" aria-live="polite">
        {none ? plants.map((p) => (
          <div key={p.k} className="rounded-xl p-3 text-sm" style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}><Em>{p.name}</Em>, for {p.job === 'bulk' ? `body: about ${fx(amt * (from.dried ? 8 : 1), 1)} oz` : 'savory flavor'}. {p.how}{p.glu ? ` Free glutamate: ${p.glu} mg per 100 g.` : ''}</div>
        )) : show.map((s, i) => {
          const t = byKey(s.to); const b = facts[s.to]
          const r = !from.dried && t.dried && a?.water != null ? (100 - a.water) / (100 - driedWater) : 1
          const w = !t.dried && !from.dried && a?.water != null && b?.water != null ? ((b.water - a.water) / 100) * amt * 28.35 : null
          return (
            <div key={s.to} className="rounded-xl p-4 text-sm" style={{ background: i ? 'var(--bg-secondary)' : 'var(--accent-bg)', border: '1px solid var(--border-hover)', color: 'var(--text-muted)' }}>
              <div className="font-playfair text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{i === 0 ? 'Best: ' : ''}{t.name}, {fx(amt * r, r < 1 ? 2 : 1)} oz</div>
              <p className="mt-1">{s.why}</p>
              <p className="mt-1">{t.flavor.charAt(0).toUpperCase() + t.flavor.slice(1)}, {t.texture}.{w !== null ? (Math.abs(w) < 2 ? ' About the same water in the pan.' : ` ${fx(Math.abs(w))} g ${w < 0 ? 'less' : 'more'} water in the pan.`) : ''}{b?.perLb ? ` About ${usd(b.perLb)} a pound${a?.perLb && from.k !== s.to ? `, against ${usd(a.perLb)} for ${from.name.toLowerCase()}` : ''}.` : ''}</p>
            </div>)
        })}
      </div>
      {!none && !fits.length && <Line>None of the usual swaps is a natural fit for that dish, so these are the general ones.</Line>}
      {none && <Line><Em>Use two.</Em> One item for body and one for flavor. Read the labels on stock cubes and savory pastes, because some contain dried mushroom.</Line>}
      <Note>Fresh swaps are 1 to 1 by weight. Dried for fresh uses USDA water content. Prices are the middle listing from online sellers, checked {checked}. Supermarket prices differ.</Note>
    </Box>
  )
}

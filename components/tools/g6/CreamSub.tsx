'use client'

import { useState } from 'react'
import { Box, Pick, Num, Check, Tile, Note, Line, Em } from './KUi'
import { soup, fx, pos, CAN_G } from './kmath'

export type CanLabel = { name: string; kcal: number; na: number; fat: number }

/** Homemade cream of mushroom for any number of 10.5 oz cans, next to the canned label. */
export default function CreamSub({ can }: { can: CanLabel }) {
  const [cans, setCans] = useState('1'); const [thick, setThick] = useState('medium')
  const [d, setD] = useState(false); const [g, setG] = useState(false); const [s, setS] = useState(false); const [m, setM] = useState(false)
  const n = pos(cans); const r = soup({ cans: n, thick: thick === 'thick', dairyFree: d, glutenFree: g, noSalt: s, noMushroom: m })
  const cap = n === 1 ? 'the can' : `${fx(n, 1)} cans`
  return (
    <Box title="Cream of mushroom replacement by the can">
      <div className="grid gap-3 sm:grid-cols-2 mb-3">
        <Num label="10.5 oz cans in your recipe" value={cans} onChange={setCans} />
        <Pick label="Thickness" value={thick} onChange={setThick} opts={[{ k: 'medium', l: 'Medium, for casseroles' }, { k: 'thick', l: 'Thick, closer to the can' }]} />
      </div>
      <div className="grid gap-2 grid-cols-1 sm:grid-cols-2 mb-4">
        <Check label="Dairy-free" on={d} onChange={setD} /><Check label="Gluten-free" on={g} onChange={setG} /><Check label="No added salt" on={s} onChange={setS} /><Check label="No mushrooms" on={m} onChange={setM} />
      </div>
      <div aria-live="polite">
        <ul className="rounded-xl p-4 space-y-2 text-sm mb-4" style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>
          {r.lines.map((l) => (<li key={l.k}><Em>{l.amount}</Em> {l.what} <span style={{ color: 'var(--text-faint)' }}>({fx(l.g, l.g < 10 ? 1 : 0)} g)</span></li>))}
        </ul>
        <div className="grid gap-3 grid-cols-2">
          <Tile big={`${fx(r.na)} mg`} small={`sodium, homemade. Canned: ${fx((can.na * CAN_G * n) / 100)} mg`} />
          <Tile big={`${fx(r.kcal)} kcal`} small={`homemade. Canned: ${fx((can.kcal * CAN_G * n) / 100)} kcal`} />
          <Tile big={`${fx(r.fat)} g`} small={`fat, homemade. Canned: ${fx((can.fat * CAN_G * n) / 100)} g`} />
          <Tile big={`${fx(r.finished)} g`} small={`finished sauce. ${n === 1 ? 'One can holds' : 'The cans hold'} ${fx(CAN_G * n)} g`} />
        </div>
      </div>
      <Line><Em>How to cook it:</Em> {m ? 'soften the cauliflower in the fat' : 'cook the mushrooms in the fat until their water has gone'}, {g ? 'stir the cornstarch into the cold milk, pour it in' : 'stir in the flour for a minute, pour in the milk slowly'}, and stir until it bubbles and thickens. Use it in place of {cap} without adding the water.</Line>
      <Note>Canned numbers are the label of {can.name}, read in USDA FoodData Central. Homemade numbers are USDA values for each ingredient. {g ? 'Check that the other ingredients in your dish are gluten-free too. ' : ''}{d ? 'Almond milk is a tree nut product: use another plain unsweetened plant milk if someone has a nut allergy.' : ''}</Note>
    </Box>
  )
}

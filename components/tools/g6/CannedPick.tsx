'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from './KUi'
import { fx, pos } from './kmath'

export type CanPick = { id: number; name: string; na: number; kcal: number }
const UNITS = [{ k: 'cup', l: 'cups, drained', g: 156 }, { k: 'can', l: 'small cans (132 g drained, USDA)', g: 132 }, { k: 'oz', l: 'ounces, drained', g: 28.35 }, { k: 'g', l: 'grams, drained', g: 1 }]

/** Sodium in the canned mushrooms you use, against the same weight of fresh and a no-salt can. */
export default function CannedPick({ cans, fresh, noSalt, start }: { cans: CanPick[]; fresh: { na: number; kcal: number }; noSalt: number; start: number }) {
  const [id, setId] = useState(String(start)); const [n, setN] = useState('1'); const [u, setU] = useState('cup'); const [own, setOwn] = useState(''); const [size, setSize] = useState('')
  const c = cans.find((x) => String(x.id) === id) ?? cans[0]
  const ownNa = pos(own) && pos(size) ? (pos(own) / pos(size)) * 100 : 0
  const per = ownNa || c.na; const g = pos(n) * (UNITS.find((x) => x.k === u) ?? UNITS[0]).g
  return (
    <Box title="Sodium in your canned mushrooms">
      <div className="grid gap-3 sm:grid-cols-3 mb-3">
        <Pick label="Can" value={id} onChange={setId} opts={cans.map((x) => ({ k: String(x.id), l: x.name }))} />
        <Num label="Amount" value={n} onChange={setN} />
        <Pick label="Unit" value={u} onChange={setU} opts={UNITS} />
      </div>
      <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>Brand not listed? Type the two numbers from your label instead.</p>
      <div className="grid gap-3 grid-cols-2 mb-4">
        <Num label="Sodium per serving, mg" value={own} onChange={setOwn} />
        <Num label="Serving size, g" value={size} onChange={setSize} />
      </div>
      <div className="grid gap-3 grid-cols-2" aria-live="polite">
        <Tile big={`${fx((per * g) / 100)} mg`} small={`sodium, ${ownNa ? 'from your label' : c.name}`} />
        <Tile big={`${fx(((per * g) / 100 / 2300) * 100)}%`} small="of the 2,300 mg Daily Value" />
        <Tile big={`${fx((fresh.na * g) / 100)} mg`} small="the same weight of fresh white mushrooms" />
        <Tile big={`${fx((noSalt * g) / 100)} mg`} small="a typical no salt added can" />
      </div>
      <Line><Em>Rinse them.</Em> FDA advises rinsing canned vegetables because it takes away some of the sodium. It gives no figure for mushrooms, so the result above is the label value before rinsing.</Line>
      <Note>Label values are for the serving the brand declares. Some brands count the liquid in the serving, which spreads the sodium over more grams.</Note>
    </Box>
  )
}

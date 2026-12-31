'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from './KUi'
import { fx, pos } from './kmath'
import { MUSH, FOODS, LIMIT } from './gout'

/** Purines in a serving of mushrooms, next to the same serving of other foods. Lab values only, no advice. */
export default function GoutCalc() {
  const [k, setK] = useState('white'); const [n, setN] = useState('1'); const [u, setU] = useState('serve')
  const m = MUSH.find((x) => x.k === k) ?? MUSH[0]
  const g = pos(n) * (u === 'serve' ? m.g : u === 'oz' ? 28.35 : 1); const mg = (g * m.mg) / 100
  const chicken = FOODS.find((f) => f.name === 'Chicken breast')?.mg as number
  return (
    <Box title="Purines in your serving">
      <div className="grid gap-3 sm:grid-cols-3 mb-4">
        <Pick label="Mushroom" value={k} onChange={setK} opts={MUSH.map((x) => ({ k: x.k, l: x.name }))} />
        <Num label="Amount" value={n} onChange={setN} />
        <Pick label="Unit" value={u} onChange={setU} opts={[{ k: 'serve', l: `${m.serve} (${m.g} g)` }, { k: 'oz', l: 'ounces' }, { k: 'g', l: 'grams' }]} />
      </div>
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3" aria-live="polite">
        <Tile big={`${fx(mg)} mg`} small={`purines in ${fx(g)} g`} />
        <Tile big={`${fx((mg / LIMIT) * 100)}%`} small={`of ${LIMIT} mg a day, the limit used in Japan`} />
        <Tile big={`${fx((mg / chicken) * 100)} g`} small="of raw chicken breast holds the same amount" />
      </div>
      {k === 'dshiitake' && <Line><Em>Dried looks high because it is dry.</Em> 100 g is about 28 dried mushrooms. Most recipes use a few.</Line>}
      <Note>These are laboratory averages for raw or dry mushrooms. Real mushrooms vary. This is a number, not advice. Ask your doctor what limit, if any, fits you.</Note>
    </Box>
  )
}

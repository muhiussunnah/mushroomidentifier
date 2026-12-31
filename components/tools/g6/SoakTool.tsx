'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from './KUi'
import { fx, pos, spoon } from './kmath'
import { SOAK, DEFAULT_WATER } from './soak'

/** Water, time and fresh weight for a bag of dried mushrooms. */
export default function SoakTool({ ratios }: { ratios: Record<string, number> }) {
  const [k, setK] = useState('shiitake'); const [n, setN] = useState('1'); const [u, setU] = useState('oz'); const [speed, setSpeed] = useState('now')
  const s = SOAK.find((x) => x.k === k) ?? SOAK[0]; const oz = pos(n) / (u === 'g' ? 28.35 : 1)
  const cups = oz * (s.water ?? DEFAULT_WATER); const r = ratios[k] ?? s.stated
  const cold = speed === 'later' ? s.cold ?? '5 to 24 hours in the fridge' : ''
  return (
    <Box title="Soak calculator for dried mushrooms">
      <div className="grid gap-3 sm:grid-cols-2 mb-4">
        <Pick label="Dried mushroom" value={k} onChange={setK} opts={SOAK.map((x) => ({ k: x.k, l: x.name }))} />
        <Pick label="When do you cook?" value={speed} onChange={setSpeed} opts={[{ k: 'now', l: 'Soon' }, { k: 'later', l: 'Tomorrow, slow cold soak' }]} />
        <Num label="Dried amount" value={n} onChange={setN} />
        <Pick label="Unit" value={u} onChange={setU} opts={[{ k: 'oz', l: 'ounces' }, { k: 'g', l: 'grams' }]} />
      </div>
      <div aria-live="polite">
        <div className="grid gap-3 grid-cols-2">
          <Tile big={cups ? spoon(cups * 16) : '0 cups'} small={s.water ? `water, amount from ${s.by}` : 'water, 1 cup per 1/2 oz (Maryland Extension)'} />
          <Tile big={cold || s.time} small={cold ? 'cold water, covered' : s.how.toLowerCase()} />
          <Tile big={r ? `${fx(oz * r, 1)} oz` : 'not published'} small={r ? `fresh mushrooms it replaces${ratios[k] ? ' (USDA water math)' : ' (seller ratio)'}` : 'fresh equivalent for this kind'} />
          <Tile big={`about ${fx(oz * 4, 1)} oz`} small="weight in the bowl after soaking" />
        </div>
        {cold && !s.cold && <Line>This seller prints no cold soak for {s.name.toLowerCase()}, so the time is Smallhold&apos;s general advice for dried mushrooms.</Line>}
        <Line><Em>Soaking water:</Em> {s.liquid ?? 'pour it through a coffee filter or fine strainer to catch the grit, then cook with it.'}</Line>
        <Line><Em>Next:</Em> {s.then ?? 'squeeze them dry and cook them. Dried mushrooms are not a cooked food.'}</Line>
      </div>
      <Note>Do not leave them soaking at room temperature for more than 2 hours. After that, use the fridge.</Note>
    </Box>
  )
}

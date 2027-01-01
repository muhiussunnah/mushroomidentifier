'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'
import { CUTS, PANS, SQIN_PER_OZ, BASE_THICK, YIELD_LOW, OZ_PER_SERVING } from './kcLions'

const UNITS = [{ k: 'oz', l: 'ounces' }, { k: 'lb', l: 'pounds' }, { k: 'g', l: 'grams' }]
const TO_OZ: Record<string, number> = { oz: 1, lb: 16, g: 1 / 28.3495 }
const range = (a: number, b: number, d = 0) => (fx(a, d) === fx(b, d) ? fx(a, d) : `${fx(a, d)} to ${fx(b, d)}`)

/** Batches for a pan from the area the pieces cover, the dry saute sequence with minutes, and the cooked weight to expect. `yieldHigh` comes from USDA water data. */
export default function KcPanTool({ yieldHigh }: { yieldHigh: number }) {
  const [amt, setAmt] = useState('16'); const [unit, setUnit] = useState('oz'); const [cut, setCut] = useState('torn'); const [pan, setPan] = useState('f10'); const [heads, setHeads] = useState('2'); const [wide, setWide] = useState('4')
  const oz = pos(amt) * TO_OZ[unit]
  const c = CUTS.find((x) => x.k === cut) ?? CUTS[0]; const p = PANS.find((x) => x.k === pan) ?? PANS[2]
  const whole = cut === 'whole'; const oven = pan === 'half' || pan === 'quarter'
  /* Whole heads: each one takes a square as wide as the head, which leaves the corners as breathing room. */
  const need = whole ? Math.round(pos(heads)) * pos(wide) * pos(wide) : oz * SQIN_PER_OZ * (BASE_THICK / c.thick)
  const batches = need > 0 ? Math.max(1, Math.ceil(need / p.area - 0.02)) : 0
  const perBatch = need > 0 ? oz / batches : 0
  const t = whole || oven ? { lo: 15, hi: 25 } : cut === 'steak' ? { lo: 8, hi: 10 } : { lo: 6, hi: 10 }
  return (
    <Box title="Lion's mane pan size and batch calculator">
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-4 mb-3">
        <Num label="Lion's mane, raw" value={amt} onChange={setAmt} />
        <Pick label="Unit" value={unit} onChange={setUnit} opts={UNITS} />
        <div className="col-span-2"><Pick label="How you cut it" value={cut} onChange={setCut} opts={CUTS.map((x) => ({ k: x.k, l: x.l }))} /></div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 mb-4">
        <Pick label="Your pan (measure the flat part)" value={pan} onChange={setPan} opts={PANS.map((x) => ({ k: x.k, l: x.l }))} />
        {whole && <div className="grid gap-3 grid-cols-2"><Num label="Number of heads" value={heads} onChange={setHeads} step="1" /><Num label="Width of a head, inches" value={wide} onChange={setWide} /></div>}
      </div>
      {oz > 0 && batches > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-4">
            <Tile big={`${batches}`} small={batches === 1 ? 'batch, in one layer' : `batches, about ${fx(perBatch, 1)} oz each`} />
            <Tile big={`${range(t.lo * batches, t.hi * batches)} min`} small={whole || oven ? (batches === 1 ? 'in the oven' : 'oven time, one pan after another') : 'at the stove, all batches'} />
            <Tile big={`${range(oz * YIELD_LOW, oz * yieldHigh, 1)} oz`} small="cooked weight to expect" />
            <Tile big={`${fx(Math.max(1, oz / OZ_PER_SERVING), oz / OZ_PER_SERVING < 2 ? 1 : 0)}`} small="side servings, 4 oz raw each" />
          </div>
          <Line><Em>Area:</Em> your pieces cover about {fx(need)} sq in and the pan floor is {fx(p.area)} sq in{batches > 1 ? `. In one go they would fill it to ${fx((need / p.area) * 100)}%, which crowds the pan and steams the mushroom` : `, so they fit in one layer`}.</Line>
          {whole || oven ? (
            <ol className="mt-3 space-y-2 text-sm list-decimal pl-5" style={{ color: 'var(--text-muted)' }}>
              <li><Em>Heat the oven to 400 to 450 F.</Em> Toss the mushroom with olive oil and salt.</li>
              <li><Em>Spread in one layer</Em> on a rimmed sheet, pieces not touching.</li>
              <li><Em>Roast 15 to 25 minutes.</Em> Stir or flip halfway. Start checking at 15. Whole heads and floured slices sit at the long end.</li>
            </ol>
          ) : cut === 'steak' ? (
            <ol className="mt-3 space-y-2 text-sm list-decimal pl-5" style={{ color: 'var(--text-muted)' }}>
              <li><Em>Heat a heavy pan until very hot,</Em> then add half the oil or butter.</li>
              <li><Em>Lay the steaks in one layer and press</Em> with a second heavy pan. 2 minutes.</li>
              <li><Em>Flip, add the rest of the fat, press again.</Em> Repeat every 2 minutes, 8 to 10 minutes in all, until golden and crisp.</li>
              <li><Em>Season at the end.</Em></li>
            </ol>
          ) : (
            <ol className="mt-3 space-y-2 text-sm list-decimal pl-5" style={{ color: 'var(--text-muted)' }}>
              <li><Em>Dry pan, medium-high, 2 to 4 minutes.</Em> No fat yet. Turn once. The water comes out and the edges start to brown.</li>
              <li><Em>Add {range(perBatch / 8, perBatch / 4, 1)} tbsp butter or oil</Em> for this batch. Cook 2 to 3 minutes a side, until golden.</li>
              <li><Em>Season at the end</Em> with salt or a little soy sauce.{batches > 1 ? ` Repeat for the other ${batches - 1 === 1 ? 'batch' : `${batches - 1} batches`}.` : ''}</li>
            </ol>
          )}
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter a weight{whole ? ', the number of heads and their width' : ''}.</p>)}
      <Note>Area math: Saveur&apos;s test kitchen fits 1 1/4 lb of mushroom pieces on one half sheet pan (234 sq in), which is 11.7 sq in per ounce at about 1/2 inch thick. Thick steaks take half that. A whole head takes a square as wide as it is. Cooked weight runs from USDA&apos;s 43% kitchen yield to {fx(yieldHigh * 100)}% from USDA water data. No lab has published a cooking yield for lion&apos;s mane itself.</Note>
    </Box>
  )
}

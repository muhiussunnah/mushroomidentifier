'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'

export type DryType = { key: string; name: string; water: number }
const FRESH = [{ k: 'lb', l: 'pounds of fresh mushrooms', g: 453.592 }, { k: 'oz', l: 'ounces of fresh mushrooms', g: 28.3495 }, { k: 'g', l: 'grams of fresh mushrooms', g: 1 }]
const OZ = 28.3495

/** Fresh mushrooms to powder and back, from USDA water content. `tsp` = grams per teaspoon, the middle value printed on powder labels. */
export default function SuDryCalc({ types, dryWater, tsp, tspLow, tspHigh }: { types: DryType[]; dryWater: number; tsp: number; tspLow: number; tspHigh: number }) {
  const [k, setK] = useState('shiitake'); const [way, setWay] = useState('fresh'); const [amt, setAmt] = useState('1'); const [u, setU] = useState('lb'); const [pu, setPu] = useState('g')
  const t = types.find((x) => x.key === k) ?? types[0]; const ratio = (100 - dryWater) / (100 - t.water)
  const POW = [{ k: 'g', l: 'grams of powder', g: 1 }, { k: 'oz', l: 'ounces of powder', g: OZ }, { k: 'tsp', l: 'teaspoons of powder', g: tsp }, { k: 'tbsp', l: 'tablespoons of powder', g: tsp * 3 }]
  const fromFresh = way === 'fresh'
  const fresh = fromFresh ? pos(amt) * (FRESH.find((x) => x.k === u) ?? FRESH[0]).g : pos(amt) * (POW.find((x) => x.k === pu) ?? POW[0]).g * ratio
  const powder = fresh / ratio; const water = fresh - powder
  return (
    <Box title="Fresh to powder calculator">
      <div className="grid gap-3 sm:grid-cols-2 mb-3">
        <Pick label="Mushroom" value={t.key} onChange={setK} opts={types.map((x) => ({ k: x.key, l: x.name }))} />
        <Pick label="I know the weight of" value={way} onChange={setWay} opts={[{ k: 'fresh', l: 'The fresh mushrooms I have' }, { k: 'powder', l: 'The powder I want' }]} />
      </div>
      <div className="grid gap-3 grid-cols-2 mb-4">
        <Num label="Amount" value={amt} onChange={setAmt} />
        {fromFresh ? <Pick label="Unit" value={u} onChange={setU} opts={FRESH.map((x) => ({ k: x.k, l: x.l }))} /> : <Pick label="Unit" value={pu} onChange={setPu} opts={POW.map((x) => ({ k: x.k, l: x.l }))} />}
      </div>
      {fresh > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
            <Tile big={fresh >= 453.592 ? `${fx(fresh / 453.592, 2)} lb` : `${fx(fresh / OZ, 1)} oz`} small={`fresh ${t.name.toLowerCase()} (${fx(fresh)} g)`} />
            <Tile big={`${fx(powder, powder < 20 ? 1 : 0)} g`} small={`powder, or ${fx(powder / OZ, 2)} oz`} />
            <Tile big={`${fx(powder / tsp, powder / tsp < 10 ? 1 : 0)} tsp`} small={`about ${fx(powder / (tsp * 3), 1)} tablespoons`} />
            <Tile big={`${fx(water / 236.6, water / 236.6 < 10 ? 1 : 0)} cups`} small="water that has to leave" />
          </div>
          <Line><Em>{t.name}: {fx(ratio, 1)} parts fresh make 1 part powder.</Em> USDA lists it at {fx(t.water, 2)}% water fresh, and dried mushrooms at {fx(dryWater, 1)}%.</Line>
          <Line>Teaspoons use {fx(tsp, 1)} g per level teaspoon, the middle of the powder labels that print both units. They range from {fx(tspLow, 1)} to {fx(tspHigh, 1)} g, and home-ground powder can be coarser, so weigh it when the amount matters.</Line>
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter an amount.</p>)}
      <Note>Worked out from water content alone. Trimmings, and powder left in the grinder, will make your real yield a little lower.</Note>
    </Box>
  )
}

'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos, usd } from '@/components/tools/g6/kmath'

const UNITS = [{ k: 'oz', l: 'ounces' }, { k: 'lb', l: 'pounds' }, { k: 'g', l: 'grams' }]
const G: Record<string, number> = { oz: 28.3495, lb: 453.592, g: 1 }

/** Fresh shiitake to powder and back. `ratio` = grams of fresh per gram of powder from USDA water content, `tsp` = grams in a teaspoon from a label. */
export default function KcPowderCalc({ ratio, tsp, wf, wd }: { ratio: number; tsp: number; wf: number; wd: number }) {
  const [dir, setDir] = useState('f2p'); const [amt, setAmt] = useState('1'); const [unit, setUnit] = useState('lb'); const [price, setPrice] = useState('')
  const g = pos(amt) * G[unit]
  const powder = dir === 'f2p' ? g / ratio : g, fresh = dir === 'f2p' ? g : g * ratio
  const perLb = pos(price)
  return (
    <Box title="Shiitake powder yield calculator">
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-4 mb-4">
        <div className="col-span-2"><Pick label="I have" value={dir} onChange={setDir} opts={[{ k: 'f2p', l: 'Fresh shiitake, how much powder?' }, { k: 'p2f', l: 'A powder amount, how much fresh?' }]} /></div>
        <Num label="Amount" value={amt} onChange={setAmt} />
        <Pick label="Unit" value={unit} onChange={setUnit} opts={UNITS} />
      </div>
      <div className="mb-4 sm:max-w-xs"><Num label="Price per pound of fresh, $ (optional)" value={price} onChange={setPrice} /></div>
      {g > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-4">
            <Tile big={`${fx(powder / 28.3495, powder < 283 ? 2 : 1)} oz`} small={`powder (${fx(powder)} g)`} />
            <Tile big={fx(powder / tsp, powder / tsp < 10 ? 1 : 0)} small="teaspoons of powder" />
            <Tile big={fresh >= 453.592 ? `${fx(fresh / 453.592, 2)} lb` : `${fx(fresh / 28.3495, 1)} oz`} small={`fresh shiitake (${fx(fresh)} g)`} />
            <Tile big={perLb ? usd(Math.round(((perLb * ratio) / 16) * 100) / 100) : 'Add a price'} small="per ounce of homemade powder" />
          </div>
          {perLb > 0 && <Line><Em>Cost:</Em> it takes {fx(ratio, 1)} oz of fresh shiitake for each ounce of powder, so {usd(perLb)} a pound becomes {usd(Math.round(((perLb * ratio) / 16) * 100) / 100)} an ounce before electricity and your time. Compare that with the price per ounce on a jar.</Line>}
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter an amount.</p>)}
      <Note>Ratio from USDA water content: fresh shiitake {fx(wf, 1)}% water, dried {fx(wd, 1)}%, so {fx(ratio, 1)} to 1 by weight. Grinding dried shiitake does not change its weight, so an ounce of dried mushrooms is an ounce of powder. A teaspoon is taken as {fx(tsp)} g, from a label serving of 3 tsp (12 g).</Note>
    </Box>
  )
}

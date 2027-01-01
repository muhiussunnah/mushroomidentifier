'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'

export type KetoFood = { k: string; l: string; carbs: number; fiber: number; cupG?: number | null; pieceG?: number | null; pieceLabel?: string | null }
const LIMITS = [{ k: '20', l: '20 g a day (strict)' }, { k: '30', l: '30 g a day' }, { k: '50', l: '50 g a day (upper end)' }, { k: 'own', l: 'My own number' }]
const OZ = 28.3495

/** Net (or total) carbs in an amount of one mushroom food, the share of a daily carb limit it uses, and how much fits. Values per 100 g come from USDA FoodData Central through the page. */
export default function KsKetoCalc({ foods }: { foods: KetoFood[] }) {
  const [limit, setLimit] = useState('20'); const [own, setOwn] = useState('25'); const [food, setFood] = useState(foods[0].k)
  const [amount, setAmount] = useState('1'); const [unit, setUnit] = useState('cup'); const [count, setCount] = useState('net')
  const f = foods.find((x) => x.k === food) as KetoFood
  const units = [...(f.cupG ? [{ k: 'cup', l: `cups (${fx(f.cupG)} g each)` }] : []), ...(f.pieceG ? [{ k: 'piece', l: `${f.pieceLabel ?? 'pieces'} (${fx(f.pieceG, 1)} g each)` }] : []), { k: 'g', l: 'grams' }, { k: 'oz', l: 'ounces' }]
  const u = units.some((x) => x.k === unit) ? unit : units[0].k
  const per = u === 'cup' ? (f.cupG as number) : u === 'piece' ? (f.pieceG as number) : u === 'oz' ? OZ : 1
  const grams = pos(amount) * per
  const per100 = count === 'net' ? Math.max(0, f.carbs - f.fiber) : f.carbs
  const carbs = (grams * per100) / 100; const day = limit === 'own' ? pos(own) : Number(limit)
  const fitG = per100 ? (day / per100) * 100 : 0
  const word = count === 'net' ? 'net carbs' : 'total carbs'
  return (
    <Box title="Mushroom carb budget calculator">
      <div className="grid gap-3 sm:grid-cols-3 mb-3">
        <Pick label="Daily carb limit" value={limit} onChange={setLimit} opts={LIMITS} />
        {limit === 'own' && <Num label="Your limit, grams a day" value={own} onChange={setOwn} />}
        <Pick label="Count" value={count} onChange={setCount} opts={[{ k: 'net', l: 'Net carbs (carbs minus fiber)' }, { k: 'total', l: 'Total carbs (as on a label)' }]} />
      </div>
      <div className="grid gap-3 sm:grid-cols-3 mb-4">
        <Pick label="Mushroom" value={food} onChange={setFood} opts={foods} />
        <Num label="Amount" value={amount} onChange={setAmount} />
        <Pick label="Unit" value={u} onChange={setUnit} opts={units} />
      </div>
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3" aria-live="polite">
        <Tile big={`${fx(carbs, 1)} g`} small={`${word} in ${fx(grams)} g`} />
        <Tile big={day ? `${fx((carbs / day) * 100)}%` : 'Enter a limit'} small={`of a ${fx(day)} g day`} />
        <Tile big={day && per100 ? (f.cupG ? `${fx(fitG / f.cupG, 1)} cups` : `${fx(fitG / OZ, 1)} oz`) : 'No limit'} small={per100 ? 'would use the whole day' : 'this food has no carbs to count'} />
      </div>
      <div aria-live="polite"><Line>{f.l}: <Em>{fx(f.carbs, 1)} g carbs and {fx(f.fiber, 1)} g fiber per 100 g</Em>, so {fx(Math.max(0, f.carbs - f.fiber), 1)} g net. {day && carbs > day ? 'This amount alone is over the limit you set.' : day && carbs / day > 0.5 ? 'This amount uses more than half the day.' : ''}{!f.cupG ? ' USDA gives no cup weight for this one, so use grams or ounces.' : ''}</Line></div>
      <Note>Net carbs here are USDA total carbohydrate minus dietary fiber. The term has no legal definition, and a daily limit is a choice you make with your doctor or dietitian, not a rule this tool sets.</Note>
    </Box>
  )
}

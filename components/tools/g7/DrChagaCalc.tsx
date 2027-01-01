'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'
import { OX } from './DrChagaData'

const WATER = [{ k: '237', l: '1 cup (8 oz)' }, { k: '473', l: '2 cups (16 oz)' }, { k: '946', l: '1 quart' }, { k: '1000', l: '1 liter' }, { k: '3785', l: '1 gallon' }]
const START: Record<string, { g: string; ml: string }> = { chunks: { g: '20', ml: '1000' }, ground: { g: '1.5', ml: '237' }, swallow: { g: '3', ml: '237' } }
const CUP = 237
const amber: React.CSSProperties = { border: '2px solid #8a5a00', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }
const calm: React.CSSProperties = { border: '1px solid var(--border-hover)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }

/** Strength of a chaga brew next to the published methods, and the oxalate that the dry chaga behind it holds. Arithmetic on published figures only. */
export default function DrChagaCalc() {
  const [how, setHow] = useState('chunks'); const [g, setG] = useState('20'); const [ml, setMl] = useState('1000'); const [uses, setUses] = useState('1'); const [cups, setCups] = useState('1')
  const pick = (v: string) => { setHow(v); setG(START[v].g); setMl(START[v].ml); setUses('1') }
  const grams = pos(g); const water = Number(ml); const n = how === 'chunks' ? Number(uses) : 1; const daily = pos(cups)
  const gl = grams / (water / 1000); const perCup = grams / (water / CUP) / n; const day = perCup * daily
  const lo = day * OX.low * 10; const hi = day * OX.high * 10; const sol = day * OX.soluble * 10
  const swallow = how === 'swallow'
  const where = gl < 7.5 ? 'weaker than any method in the table below' : gl < 15 ? 'between the University of Maine tea (7.5 g per liter) and the Canadian chunk method (15 to 30 g per liter)' : gl <= 30 ? 'inside the range of the Canadian chunk method (15 to 30 g per liter)' : gl <= 32 ? 'about as strong as the Japanese lab decoction (32 g per liter)' : 'stronger than any method in the table below'
  return (
    <Box title="Chaga tea brew calculator">
      <div className="grid gap-3 sm:grid-cols-2 mb-3">
        <Pick label="What you use" value={how} onChange={pick} opts={[{ k: 'chunks', l: 'Chunks, simmered and strained' }, { k: 'ground', l: 'Ground chaga or a tea bag, strained' }, { k: 'swallow', l: 'Fine powder stirred in and swallowed' }]} />
        <Pick label="Water per batch" value={ml} onChange={setMl} opts={WATER} />
      </div>
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 mb-4">
        <Num label="Dry chaga per batch, grams" value={g} onChange={setG} />
        <Num label="Cups you drink a day" value={cups} onChange={setCups} />
        {how === 'chunks' && <Pick label="Brews from the same chunks" value={uses} onChange={setUses} opts={[1, 2, 3, 4].map((x) => ({ k: String(x), l: `${x} ${x === 1 ? 'brew' : 'brews'}` }))} />}
      </div>
      {grams > 0 && daily > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
            <Tile big={`${fx(gl, 1)} g`} small="dry chaga per liter of water" />
            <Tile big={`${fx(perCup, 1)} g`} small={`behind each 8 oz cup${n > 1 ? `, spread over ${n} brews` : ''}`} />
            <Tile big={`${fx(day, 1)} g`} small="dry chaga a day" />
            <Tile big={`${fx(lo)} to ${fx(hi)} mg`} small="oxalate held in that chaga" />
          </div>
          {!swallow && <Line><Em>Strength:</Em> your brew is {where}.{n > 1 ? ' Later brews from the same chunks are weaker. No source we read has measured by how much, so the weight is spread evenly here.' : ''}</Line>}
          <div className="rounded-xl p-4 mt-3" style={swallow || day > OX.hcCap ? amber : calm}>
            {swallow ? (
              <p className="text-sm"><strong>You swallow the powder, so all of its oxalate counts: about {fx(lo)} to {fx(hi)} mg a day.</strong> That uses the 2.8 to 14.2 g per 100 g measured in three powders. A typical diet holds {OX.dietLow} to {OX.dietHigh} mg a day. All three published kidney cases were people who swallowed chaga powder every day, 3 to 15 g where a weight was given.</p>
            ) : (
              <p className="text-sm"><strong>The chaga behind your cups holds about {fx(lo)} to {fx(hi)} mg of oxalate in total.</strong> How much of it moves into strained tea has not been measured in a journal paper that we could find. One seller&apos;s in-house test found 0.8 g per 100 g of dry chaga, which would be about {fx(sol)} mg a day for you. A typical diet holds {OX.dietLow} to {OX.dietHigh} mg a day.</p>
            )}
            {day > OX.hcCap && <p className="text-sm mt-2">{fx(day, 1)} g a day is more than the {OX.hcCap} g of dried mushroom a day that Health Canada&apos;s monograph sets as the top amount for licensed products.</p>}
          </div>
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter the grams of chaga and the cups you drink.</p>)}
      <Note>Arithmetic on published figures, not advice on how much to drink. Oxalate differs a lot between chaga products, and one cup is counted as 8 fluid ounces (237 mL). If you have kidney disease or kidney stones, ask your doctor before drinking chaga.</Note>
    </Box>
  )
}

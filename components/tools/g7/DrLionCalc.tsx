'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'
import { LM } from './DrTeaData'

const WATER = [{ k: '237', l: '1 cup (8 oz)' }, { k: '473', l: '2 cups' }, { k: '946', l: '4 cups (1 quart)' }, { k: '1000', l: '1 liter' }]

/** What is in the lion's mane you brew: dry weight, water ratio next to a lab extraction, and the published content figures applied to it. */
export default function DrLionCalc() {
  const [form, setForm] = useState('dried'); const [g, setG] = useState('5'); const [ml, setMl] = useState('473')
  const grams = pos(g); const water = Number(ml); const dry = form === 'fresh' ? grams * (1 - LM.water / 100) : grams
  const per = dry > 0 ? water / dry : 0
  const psLo = dry * LM.yieldLo * 10; const psHi = dry * LM.yieldHi * 10
  const hcLo = (dry * LM.hcLo) / 1000; const hcHi = (dry * LM.hcHi) / 1000
  return (
    <Box title="Lion's mane tea calculator">
      <div className="grid gap-3 sm:grid-cols-3 mb-4">
        <Pick label="Lion's mane" value={form} onChange={(v) => { setForm(v); setG(v === 'fresh' ? '40' : '5') }} opts={[{ k: 'dried', l: 'Dried slices or powder' }, { k: 'fresh', l: 'Fresh mushroom' }]} />
        <Num label="Amount, grams" value={g} onChange={setG} />
        <Pick label="Water" value={ml} onChange={setMl} opts={WATER} />
      </div>
      {grams > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
            <Tile big={`${fx(dry, 1)} g`} small={form === 'fresh' ? `dry matter, at ${LM.water}% water (USDA)` : 'dried mushroom'} />
            <Tile big={`${fx(per)} mL`} small="water per gram of dry mushroom" />
            <Tile big={`${fx(psLo)} to ${fx(psHi)} mg`} small="water-soluble polysaccharide a lab extraction drew out" />
            <Tile big={`${fx(hcLo, 1)} to ${fx(hcHi, 1)} mg`} small="hericenone C in the mushroom, not measured in tea" />
          </div>
          <Line><Em>{per >= LM.labRatio ? `You use at least the ${LM.labRatio} mL of water per gram that the lab extraction used.` : `The lab extraction used ${LM.labRatio} mL of water per gram. You use less.`}</Em> That extraction ran for 4 hours at a boil in two rounds, on mushroom ground for 15 minutes. A 15 to 20 minute simmer of slices will draw out less, and nobody has published by how much.</Line>
          <Line><Em>Erinacines: none.</Em> They are made by the mycelium, and the 2019 measurement found no erinacine A in the mushroom itself.</Line>
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter the grams of lion&apos;s mane.</p>)}
      <Note>Arithmetic on published measurements, not advice on how much to drink. The polysaccharide figure is {LM.yieldLo}% to {LM.yieldHi}% of dry weight and the hericenone C figure is {LM.hcLo} to {fx(LM.hcHi)} micrograms per gram. Both vary with strain and growth stage.</Note>
    </Box>
  )
}

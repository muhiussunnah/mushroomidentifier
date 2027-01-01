'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'

export type TrialAmount = { id: string; y: number; mg: number; who: string; len: string; form: string }

/** Grams of lion's mane powder a day from a label serving, next to the amounts the human trials gave. Arithmetic only. */
export default function SuPowderCalc({ trials, tsp, tspLow, tspHigh, fresh }: { trials: TrialAmount[]; tsp: number; tspLow: number; tspHigh: number; fresh: number }) {
  const [amt, setAmt] = useState('1'); const [unit, setUnit] = useState('g'); const [times, setTimes] = useState('1'); const [jar, setJar] = useState('100'); const [kind, setKind] = useState('powder')
  const per = unit === 'g' ? pos(amt) : pos(amt) * tsp; const day = per * pos(times); const mg = day * 1000
  const sorted = [...trials].sort((a, b) => a.mg - b.mg); const met = sorted.filter((t) => mg >= t.mg).length
  const lo = sorted[0].mg / 1000; const hi = sorted[sorted.length - 1].mg / 1000; const days = day > 0 && pos(jar) > 0 ? pos(jar) / day : 0
  return (
    <Box title="Lion's mane powder serving calculator">
      <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
        <Num label="Amount per serving" value={amt} onChange={setAmt} />
        <Pick label="Unit" value={unit} onChange={setUnit} opts={[{ k: 'g', l: 'grams' }, { k: 'tsp', l: 'level teaspoons' }]} />
        <Num label="Servings a day" value={times} onChange={setTimes} />
        <Num label="Jar size, grams" value={jar} onChange={setJar} />
      </div>
      <Pick label="What the label calls it" value={kind} onChange={setKind} opts={[{ k: 'powder', l: 'Plain dried powder' }, { k: 'extract', l: 'Extract or extract powder' }, { k: 'grain', l: 'Mycelium grown on grain' }]} />
      {day > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mt-4">
            <Tile big={`${fx(day, 2)} g`} small="of powder a day" />
            <Tile big={`${met} of ${trials.length}`} small="trial amounts this reaches" />
            <Tile big={days ? `${fx(days)} days` : '-'} small="one jar lasts" />
            <Tile big={kind === 'powder' ? `${fx(day * fresh, 1)} g` : '-'} small="fresh mushroom it came from" />
          </div>
          {unit === 'tsp' && <Line><Em>Teaspoons are rough.</Em> We used {fx(tsp, 1)} g per level teaspoon, the middle of the labels that print both. They range from {fx(tspLow, 1)} to {fx(tspHigh, 2)} g, so a scale is better.</Line>}
          <Line><Em>The trials gave {fx(lo, 1)} to {fx(hi)} g a day.</Em> {met === 0 ? `Your ${fx(day, 2)} g is below the smallest amount any of them used.` : met === trials.length ? `Your ${fx(day, 2)} g is at or above every amount they used.` : `Your ${fx(day, 2)} g is at or above the amount in ${met} of them.`} This compares weights only. It is what the trials used, not an amount to take.</Line>
          {kind === 'extract' && <Line>An extract is concentrated, so a gram of it is not a gram of plain powder. {trials.filter((t) => /extract/i.test(t.form)).length} of these {trials.length} trials used an extract.</Line>}
          {kind === 'grain' && <Line>When the ingredient is mycelium dried with its grain, part of each gram is grain. The label does not say how much.</Line>}
          <ul className="text-sm mt-3 space-y-1" style={{ color: 'var(--text-muted)' }}>
            {sorted.map((t) => (<li key={t.id}><span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{mg >= t.mg ? 'Reached' : 'Not reached'}: {fx(t.mg / 1000, 2)} g a day</span>, {t.form}, {t.who.charAt(0).toLowerCase() + t.who.slice(1)}, {t.len}</li>))}
          </ul>
        </div>
      ) : (<p className="text-sm mt-4" style={{ color: 'var(--text-muted)' }}>Enter the serving from your label.</p>)}
      <Note>Arithmetic on label and trial figures. It is not a dose recommendation, and matching a trial amount does not mean matching its result.</Note>
    </Box>
  )
}

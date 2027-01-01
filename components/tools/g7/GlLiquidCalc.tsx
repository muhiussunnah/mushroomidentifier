'use client'

import { useState } from 'react'
import { Box, Note, Num, Panel, Pick, fmt, num } from '@/components/tools/g6/GrowUi'
import { LC, grams, sterMax, sterMin } from './GlLiquidData'

const spoons = (g: number, perTbsp: number) => { const t = g / perTbsp; return t >= 1 ? `${fmt(t)} tbsp` : `${fmt(t * 3)} tsp` }

/** Jars, sugar and strength in: water and sugar per jar and in total, plus the published sterilizing times. */
export default function GlLiquidCalc() {
  const [n, setN] = useState('4'); const [jar, setJar] = useState('pint'); const [fill, setFill] = useState('most'); const [k, setK] = useState('lme'); const [p, setP] = useState('4')
  const count = Math.min(Math.floor(num(n)), 500)
  const j = LC.jars.find((x) => x.k === jar) ?? LC.jars[1]; const f = LC.fills.find((x) => x.k === fill) ?? LC.fills[1]; const s = LC.sugars.find((x) => x.k === k) ?? LC.sugars[0]; const st = LC.strengths.find((x) => String(x.p) === p) ?? LC.strengths[2]
  const water = Math.round((j.ml * f.f) / 5) * 5; const g = grams(water, st.p); const totalMl = water * count
  return (
    <Panel title="Liquid culture recipe calculator">
      <div className="grid gap-3 grid-cols-2 md:grid-cols-3 mb-4">
        <Num label="Number of jars" value={n} set={setN} min="1" max="500" />
        <Pick label="Jar size" value={jar} set={setJar} opts={LC.jars.map((x) => [x.k, `${x.n} (${x.ml} ml)`])} />
        <Pick label="How full" value={fill} set={setFill} opts={LC.fills.map((x) => [x.k, x.who])} />
        <Pick label="Sugar" value={k} set={setK} opts={LC.sugars.map((x) => [x.k, x.n])} />
        <Pick label="Strength" value={p} set={setP} opts={LC.strengths.map((x) => [String(x.p), `${x.p}% (${x.p} g per 100 ml)`])} />
      </div>
      {count > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
            <Box big={`${water} ml`} small={`water per jar (${fmt(water / 236.6)} cups)`} />
            <Box big={`${fmt(g)} g`} small={`${s.n.toLowerCase()} per jar, about ${spoons(g, s.tbsp)}`} />
            <Box big={`${fmt(totalMl / 1000, 2)} L`} small={`water for ${count} ${count === 1 ? 'jar' : 'jars'}`} />
            <Box big={`${fmt(g * count)} g`} small={`sugar in total (${fmt((g * count) / 28.35)} oz)`} />
          </div>
          <div className="grid gap-3 grid-cols-2 mb-3">
            <Box big={`${sterMin} to ${sterMax} min`} small="at 15 PSI, the range across five guides. See the table" />
            <Box big={`${Math.floor(totalMl / LC.dose.perLb[1]).toLocaleString('en-US')} to ${Math.floor(totalMl / LC.dose.perLb[0]).toLocaleString('en-US')}`} small={`quart grain jars it can start, at ${LC.dose.perLb[0]} to ${LC.dose.perLb[1]} ml each`} />
          </div>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>{st.p}%:</strong> {st.who}. <strong style={{ color: 'var(--text-primary)' }}>{s.n}:</strong> {s.note} Spoon sizes follow {s.by}.</p>
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter how many jars you want to fill.</p>)}
      <Note>Weigh the sugar if you can. Spoons are a rough guide. Follow the manual of your pressure cooker, and let the jars cool before you open the lid.</Note>
    </Panel>
  )
}

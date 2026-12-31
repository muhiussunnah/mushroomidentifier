'use client'

import { useState } from 'react'
import { Box, Note, Num, Panel, Pick, fmt, num } from './GrowUi'
import { GRAINS, JARS, dryPer, soak } from './grain'

/** Jars or bags in, dry grain, water, gypsum and how much substrate the spawn will start. */
export default function GrainCalc() {
  const [n, setN] = useState('6'); const [jar, setJar] = useState('quart'); const [k, setK] = useState('rye'); const [fill, setFill] = useState('0.25'); const [m, setM] = useState('50'); const [bag, setBag] = useState('5')
  const g = GRAINS.find((x) => x.k === k) ?? GRAINS[0]; const cnt = Math.min(Math.floor(num(n)), 2000)
  const one = dryPer(jar, Number(fill), g); const dry = one * cnt; const water = soak(dry, g.start, Number(m) / 100); const wet = dry + water; const lb = wet / 453.592; const bw = num(bag)
  return (
    <Panel title="Grain spawn calculator">
      <div className="grid gap-3 grid-cols-2 md:grid-cols-3 mb-4">
        <Num label="How many" value={n} set={setN} min="1" />
        <Pick label="Container" value={jar} set={setJar} opts={JARS.map((j) => [j[0], j[1]])} />
        <Pick label="Grain" value={k} set={setK} opts={GRAINS.map((x) => [x.k, x.n])} />
        {jar !== 'bag' && <Pick label="Dry grain fills" value={fill} set={setFill} opts={[['0.25', '1/4 of the jar'], ['0.33', '1/3 of the jar']]} />}
        <Pick label="Moisture you want" value={m} set={setM} opts={[['45', '45%'], ['50', '50%'], ['55', '55%']]} />
        <Num label="Substrate bag, lb wet" value={bag} set={setBag} min="1" step="0.5" />
      </div>
      {cnt > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
            <Box big={`${fmt(dry / 453.592)} lb`} small={`dry ${g.n.toLowerCase()} (${Math.round(one)} g each)`} />
            <Box big={`${fmt(water / 946.35)} qt`} small={`water it should take up (${Math.round(water)} ml)`} />
            <Box big={`${fmt(dry * 0.01)} g`} small="gypsum, 1% of the dry grain" />
            <Box big={`${fmt(lb)} lb`} small="finished spawn" />
          </div>
          {bw > 0 && (
            <div className="grid gap-3 grid-cols-3">
              {[5, 10, 20].map((r) => (<Box key={r} big={`${Math.floor((lb / (r / 100)) / bw + 0.001)}`} small={`substrate bags at ${r}% spawn`} />))}
            </div>
          )}
          <p className="text-sm mt-3" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>{g.n}:</strong> {g.prep}.</p>
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter how many jars or bags you want to fill.</p>)}
      <Note>The water is what ends up inside the grain. Soak in far more than this, then drain until the outside looks dry.</Note>
    </Panel>
  )
}

'use client'

import { useState } from 'react'
import { Box, Note, Num, Panel, Pick, fmt, num } from './GrowUi'
import { LB_PER_QT, mixFor } from './mix'

/** Bags and moisture in, pounds of pellets, hulls, water and spawn out, with two sourced yield ranges. */
export default function MixCalc() {
  const [bags, setBags] = useState('4'); const [size, setSize] = useState('5'); const [m, setM] = useState('60'); const [h, setH] = useState('50'); const [sp, setSp] = useState('10')
  const total = Math.min(num(bags), 5000) * Math.min(num(size), 50)
  const r = mixFor(total, Number(m) / 100, Number(h) / 100); const spawn = (total * Number(sp)) / 100
  const cups = r.water / LB_PER_QT
  return (
    <Panel title="Masters mix calculator">
      <div className="grid gap-3 grid-cols-2 md:grid-cols-5 mb-4">
        <Num label="Bags" value={bags} set={setBags} min="1" />
        <Num label="Finished bag, lb" value={size} set={setSize} min="1" max="50" step="0.5" />
        <Pick label="Moisture" value={m} set={setM} opts={['55', '57', '58', '60', '62', '63', '65'].map((x) => [x, `${x}%`])} />
        <Pick label="Hulls in dry mix" value={h} set={setH} opts={[['50', '50% (masters mix)'], ['40', '40%'], ['30', '30%'], ['20', '20% (Purdue)']]} />
        <Pick label="Spawn rate" value={sp} set={setSp} opts={['5', '7.5', '10', '15', '20'].map((x) => [x, `${x}%`])} />
      </div>
      {total > 0 ? (
        <div className="grid gap-3 grid-cols-2 md:grid-cols-3" aria-live="polite">
          <Box big={`${fmt(r.wood)} lb`} small="hardwood fuel pellets" />
          <Box big={`${fmt(r.hull)} lb`} small="soy hull pellets" />
          <Box big={`${fmt(cups)} qt`} small={`water (${fmt(r.water)} lb, ${fmt(r.water * 0.4536)} liters)`} />
          <Box big={`${fmt(spawn, 2)} lb`} small={`grain spawn, on top of ${fmt(total)} lb of mix`} />
          <Box big={`${fmt(r.dry * 0.75)} to ${fmt(r.dry * 1.25)} lb`} small="fresh mushrooms over all flushes, if you match the seller's claim (75 to 125%)" />
          <Box big={`${fmt(r.dry * 0.12)} to ${fmt(r.dry * 0.37)} lb`} small="first flush, if you match the published oak and cottonseed hull trial (12 to 37%)" />
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter the number of bags and their finished weight.</p>)}
      <Note>Counts the water already in the pellets: 8% in the wood and 9% in the hulls. Fresh sawdust is much wetter, so weigh and dry a sample if you use it. Finish with the squeeze test: a drop or two, not a stream.</Note>
    </Panel>
  )
}

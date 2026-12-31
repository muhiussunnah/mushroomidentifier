'use client'

import { useState } from 'react'
import { Box, Note, Num, Panel, Pick, fmt, num } from './GrowUi'
import { MATS, maxWet, waterFor } from './substrate'

const OPTS: [string, string][] = [...MATS.map((m) => [m.k, m.n] as [string, string]), ['coffee', 'Used coffee grounds']]
/** Water to add for a target moisture, checked against how much the material can hold. */
export default function WaterCalc() {
  const [k, setK] = useState('wheat'); const [w, setW] = useState('10'); const [s, setS] = useState('10'); const [m, setM] = useState('65')
  const mat = MATS.find((x) => x.k === k); const d = Math.min(num(w), 20000); const s0 = Math.min(num(s), 90) / 100; const t = Number(m) / 100
  const add = waterFor(d, s0, t); const top = mat ? maxWet(mat.hi, s0) : 1; const drips = !!mat && s0 < 0.2 && t > top + 0.005
  const dry = t > 0.1 && add < 0 ? (d * (s0 - t)) / (t - 0.1) : 0
  const pick = (v: string) => { setK(v); setS(v === 'coffee' ? '65' : '10'); if (v === 'hard') setM('60') }
  return (
    <Panel title="Water calculator">
      <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-4">
        <Pick label="Material" value={k} set={pick} opts={OPTS} />
        <Num label="Weight you have, lb" value={w} set={setW} min="0.5" step="0.5" />
        <Num label="Moisture now, %" value={s} set={setS} min="0" max="90" />
        <Pick label="Target moisture" value={m} set={setM} opts={['55', '60', '62', '65', '68', '70'].map((x) => [x, `${x}%`])} />
      </div>
      {d > 0 ? (
        <div aria-live="polite">
          {add >= 0 ? (
            <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
              <Box big={`${fmt(add / 8.34, 2)} gal`} small={`water to end at ${m}% (${fmt(add)} lb)`} />
              <Box big={`${fmt(d + add)} lb`} small="finished wet substrate" />
              <Box big={`${fmt((d + add) * 0.05, 2)} to ${fmt((d + add) * 0.1, 2)} lb`} small="spawn at 5 to 10% of the wet weight" />
              <Box big={mat ? `${Math.round(top * 100)}%` : 'No figure'} small="wettest this material gets when soaked" />
            </div>
          ) : (
            <div className="grid gap-3 grid-cols-2">
              <Box big="Too wet already" small={`it holds more water than your ${m}% target`} />
              <Box big={`${fmt(dry)} lb`} small="dry sawdust or straw to mix in" />
            </div>
          )}
          {drips && <p className="text-sm mt-3" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>This will drip.</strong> {mat?.n} cannot hold {m}% by itself. Aim lower or blend in straw.</p>}
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter the weight you have.</p>)}
      <Note>Soaking a whole bale? You need far more water in the tub than this, because the straw must be covered. This is the water that stays in the straw after draining.</Note>
    </Panel>
  )
}

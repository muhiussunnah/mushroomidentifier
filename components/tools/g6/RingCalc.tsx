'use client'

import { useState } from 'react'
import { Box, Note, Num, Panel, Pick, fmt, num } from './GrowUi'
import { PACE, arcRadius } from './fairy'

const yr = (n: number) => (n < 1 ? 'under 1' : n >= 100 ? String(Math.round(n / 10) * 10) : String(Math.round(n)))
/** Ring width (or an arc of it) and a yearly growth rate in, likely age and future size out. */
export default function RingCalc() {
  const [mode, setMode] = useState('ring'); const [d, setD] = useState('10'); const [w, setW] = useState('12'); const [h, setH] = useState('3'); const [p, setP] = useState('lawn'); const [mine, setMine] = useState('8')
  const ww = num(w); const hh = num(h); const badArc = mode === 'arc' && hh > ww / 2
  const dia = Math.min(mode === 'ring' ? num(d) : ww > 0 && hh > 0 && !badArc ? 2 * arcRadius(ww, hh) : 0, 5000)
  const own = num(mine); const lo = p === 'own' ? own : PACE[p].lo; const hi = p === 'own' ? own : PACE[p].hi
  const young = hi ? (dia * 6) / hi : 0; const old = lo ? (dia * 6) / lo : 0; const a = yr(young); const b = yr(old)
  const s1 = dia + (10 * lo) / 12; const s2 = dia + (10 * hi) / 12
  return (
    <Panel title="How old is my fairy ring?">
      <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-4">
        <Pick label="I can see" value={mode} set={setMode} opts={[['ring', 'A full ring'], ['arc', 'Only an arc']]} />
        {mode === 'ring' ? <Num label="Width across, ft" value={d} set={setD} min="0.5" step="0.5" /> : (<><Num label="End to end, ft" value={w} set={setW} min="1" step="0.5" /><Num label="Depth of curve, ft" value={h} set={setH} min="0.5" step="0.5" /></>)}
        <div className="col-span-2"><Pick label="Growth" value={p} set={setP} opts={[...Object.entries(PACE).map(([k, v]) => [k, v.n] as [string, string]), ['own', 'I measured it']]} /></div>
        {p === 'own' && <Num label="Edge moved, in a year" value={mine} set={setMine} min="0.5" step="0.5" />}
      </div>
      {dia > 0 && lo > 0 ? (
        <div className="grid gap-3 grid-cols-2 md:grid-cols-3" aria-live="polite">
          <Box big={a === b ? `${a} year${a === '1' || a === 'under 1' ? '' : 's'}` : `${a} to ${b} years`} small="likely age" />
          <Box big={s1 === s2 ? `${fmt(s1)} ft` : `${fmt(s1)} to ${fmt(s2)} ft`} small="across in 5 years, if nothing stops it" />
          <Box big={`${fmt(dia)} ft`} small={mode === 'arc' ? 'full width, worked out from your arc' : 'across today'} />
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>{badArc ? 'The depth cannot be more than half the end to end line. Swap the two numbers.' : 'Enter the size of the ring.'}</p>)}
      <Note>For an arc, stretch a string between its two ends, then measure from the middle of the string to the curve. To get your own rate, mark the edge with a peg and measure again next year.</Note>
    </Panel>
  )
}

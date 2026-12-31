'use client'

import { useState } from 'react'
import { Box, Note, Num, Panel, Pick, fmt, num } from './GrowUi'
import { COVER, REGIONS, poundsFor } from './winecap'

/** Bed size in, chips or straw and spawn out, with every published coverage rate side by side. */
export default function BedCalc() {
  const [l, setL] = useState('5'); const [w, setW] = useState('5'); const [d, setD] = useState('5'); const [mat, setMat] = useState('chips'); const [reg, setReg] = useState('north')
  const sq = Math.min(num(l), 1000) * Math.min(num(w), 1000); const cf = (sq * Number(d)) / 12; const r = REGIONS.find((x) => x.k === reg) ?? REGIONS[0]
  const ff = sq / 5
  return (
    <Panel title="Wine cap bed calculator">
      <div className="grid gap-3 grid-cols-2 md:grid-cols-5 mb-4">
        <Num label="Length, ft" value={l} set={setL} min="1" />
        <Num label="Width, ft" value={w} set={setW} min="1" />
        <Pick label="Depth" value={d} set={setD} opts={['3', '4', '5', '6', '8'].map((x) => [x, `${x} in`])} />
        <Pick label="Material" value={mat} set={setMat} opts={[['chips', 'Wood chips'], ['straw', 'Straw']]} />
        <div className="col-span-2 md:col-span-1"><Pick label="Your region" value={reg} set={setReg} opts={REGIONS.map((x) => [x.k, x.n])} /></div>
      </div>
      {sq > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-4">
            <Box big={`${fmt(cf)} cu ft`} small={`of ${mat === 'chips' ? 'wood chips' : 'loose straw'} (${fmt(cf / 27, 2)} cu yd)`} />
            {mat === 'straw' ? <Box big={`${Math.ceil(sq / 25)}`} small="small square bales, at one 32 lb bale per 25 sq ft" /> : <Box big={`${Math.ceil(cf / 2)}`} small="bags of chips, 2 cu ft each" />}
            <Box big={`${fmt(ff)} lb`} small="spawn at the seller's rate, 1 lb per 5 sq ft" />
            <Box big={`${Math.ceil(ff / 5 - 0.001)}`} small={`5 lb spawn bag${ff > 5.01 ? 's' : ''} at that rate`} />
          </div>
          <p className="text-sm mb-1" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>Plant:</strong> {r.plant}.</p>
          <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>First mushrooms:</strong> {r.first}.</p>
          <div className="rounded-xl overflow-x-auto" style={{ border: '1px solid var(--border)' }}>
            <table className="w-full text-sm">
              <caption className="sr-only">Spawn for your bed by source</caption>
              <thead><tr style={{ background: 'var(--bg-secondary)' }}>{['Rate from', 'Spawn for your bed'].map((h) => (<th key={h} className="text-left p-2 font-semibold" style={{ color: 'var(--accent)' }}>{h}</th>))}</tr></thead>
              <tbody>{COVER.map((c) => { const p = poundsFor(sq, c); return (
                <tr key={c.k} style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}><td className="p-2" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{c.n}</td><td className="p-2">{p ? (p[1] - p[0] > 0.05 ? `${fmt(p[0])} to ${fmt(p[1])} lb` : `${fmt(p[0])} lb`) : `${Math.ceil(sq / (c.perBag ?? 1))} bag${Math.ceil(sq / (c.perBag ?? 1)) > 1 ? 's' : ''} (weight not printed)`}</td></tr>
              ) })}</tbody>
            </table>
          </div>
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter the length and width of the bed.</p>)}
      <Note>More spawn does not mean many more mushrooms. It means sooner. Use the high end if your chips are old or the spot is dry.</Note>
    </Panel>
  )
}

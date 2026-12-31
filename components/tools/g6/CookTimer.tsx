'use client'

import { useEffect, useState } from 'react'
import { Box, Pick, Tile, Note, Line } from './KUi'
import { METHODS, rowsFor, range, span, type Method } from './cook'

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** Published minutes for a method and cut, with every source, and a countdown to the first check. */
export default function CookTimer() {
  const [m, setM] = useState<Method>('saute')
  const cuts = Array.from(new Set(rowsFor(m).map((r) => r.cut))); const [cut, setCut] = useState(cuts[0]); const [left, setLeft] = useState(0); const [end, setEnd] = useState(0); const [rang, setRang] = useState(false)
  const now = cuts.includes(cut) ? cut : cuts[0]; const rows = rowsFor(m, now); const r = range(rows)
  useEffect(() => {
    if (!end) return
    const t = setInterval(() => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); setLeft(s); if (!s) { setEnd(0); setRang(true) } }, 250)
    return () => clearInterval(t)
  }, [end])
  const stop = () => { setEnd(0); setLeft(0); setRang(false) }
  const start = () => { setRang(false); setLeft(r.lo * 60); setEnd(Date.now() + r.lo * 60000) }
  return (
    <Box title="How long do your mushrooms need?">
      <div className="grid gap-3 sm:grid-cols-2 mb-4">
        <Pick label="Method" value={m} onChange={(v) => { stop(); setM(v as Method) }} opts={METHODS} />
        <Pick label="Mushroom and cut" value={now} onChange={(v) => { stop(); setCut(v) }} opts={cuts.map((c) => ({ k: c, l: c }))} />
      </div>
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3" aria-live="polite">
        <Tile big={`${span(r.lo, r.hi)} min`} small="total, lowest to highest published" />
        <Tile big={m === 'micro' ? 'High' : r.temps.length ? r.temps.join(', ') : 'No setting given'} small={m === 'micro' ? 'power' : 'temperature'} />
        <Tile big={`${r.n}`} small={r.n === 1 ? 'source, so treat it as a guide' : 'sources behind this range'} />
      </div>
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button type="button" onClick={end ? stop : start} className="px-4 py-2 rounded-lg text-sm font-semibold" style={{ background: 'var(--accent)', color: '#fff', border: 0 }}>{end ? 'Stop the timer' : `Start a ${r.lo} minute timer`}</button>
        <span role="timer" className="font-playfair text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{end ? clock(left) : ''}</span>
        <span role="status" className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{rang ? 'Time to check them. Keep going if they are still pale or wet.' : ''}</span>
      </div>
      <ul className="mt-4 space-y-1 text-sm" style={{ color: 'var(--text-muted)' }}>{rows.map((x) => (<li key={x.by + x.how}><a href={x.u} target="_blank" rel="noopener nofollow" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{x.by}</a>: {span(x.lo, x.hi)} min{x.temp ? `, ${x.temp}` : ''}. {x.how}.</li>))}</ul>
      {m === 'grill' && <Line>The total counts both sides. Turn them halfway.</Line>}
      <Note>The timer runs to the shortest published time, so you check early. It stops if you close the page.</Note>
    </Box>
  )
}

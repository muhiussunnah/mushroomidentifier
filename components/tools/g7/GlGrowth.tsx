'use client'

import { useState } from 'react'
import { Box, Note, Panel, Pick } from '@/components/tools/g6/GrowUi'
import { labelCls } from '@/components/tools/ui'
import { MY, PLATE_DAYS, best, inch, mm } from './GlMyceliumData'

const one = (v: number) => (Math.round(v * 10) / 10).toLocaleString('en-US')

/** Species, temperature and days in: how far the mycelium front moved in the study that measured it. Nothing is guessed between or beyond the measured temperatures. */
export default function GlGrowth() {
  const [k, setK] = useState('oyster'); const [i, setI] = useState(5); const [d, setD] = useState(7)
  const s = MY.species.find((x) => x.k === k) ?? MY.species[0]
  const p = s.points[Math.min(i, s.points.length - 1)]
  const max = s.bag && p.full ? p.full : PLATE_DAYS
  const days = Math.min(d, max)
  const lo = p.lo * days; const hi = p.hi * days; const same = p.lo === p.hi
  const share = Math.round((p.hi / best(s)) * 100)
  const pick = (key: string) => { setK(key); const n = MY.species.find((x) => x.k === key) ?? MY.species[0]; setI(n.k === 'oyster' ? 5 : 0); setD((v) => Math.min(v, n.bag ? 60 : PLATE_DAYS)) }
  return (
    <Panel title="How far does mycelium grow?">
      <div className="grid gap-3 sm:grid-cols-2 mb-3">
        <Pick label="Mushroom" value={k} set={pick} opts={MY.species.map((x) => [x.k, x.n])} />
        <Pick label="Temperature measured" value={String(Math.min(i, s.points.length - 1))} set={(v) => setI(Number(v))} opts={s.points.map((x, j) => [String(j), x.t])} />
      </div>
      <label className="block text-sm mb-4">
        <span className={labelCls} style={{ color: 'var(--text-faint)' }}>Days of growth: {days}</span>
        <input type="range" min={1} max={max} step={1} value={days} onChange={(e) => setD(Number(e.target.value))} className="w-full" style={{ minHeight: 44, accentColor: 'var(--accent)' }} aria-label="Days of growth" />
      </label>
      <div aria-live="polite">
        <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
          <Box big={`${mm(p)} mm`} small={`a day (${same ? inch(p.lo) : `${inch(p.lo)} to ${inch(p.hi)}`} in)`} />
          <Box big={same ? `${one(lo)} mm` : `${one(lo)} to ${one(hi)} mm`} small={`after ${days} ${days === 1 ? 'day' : 'days'} (${same ? inch(lo) : `${inch(lo)} to ${inch(hi)}`} in)`} />
          <Box big={`${share}%`} small="of the fastest speed measured for this mushroom" />
          {s.bag && p.full ? <Box big={`${Math.min(100, Math.round((days / p.full) * 100))}%`} small={`of the bag white. Full on day ${p.full}`} /> : <Box big={`${PLATE_DAYS} days`} small="is where this tool stops for lab dishes" />}
        </div>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>{s.n}</strong> (<i>{s.l}</i>) on {s.on.charAt(0).toLowerCase() + s.on.slice(1)}. Measured as: {s.as.charAt(0).toLowerCase() + s.as.slice(1)}. Source: <a href={s.src[1]} target="_blank" rel="noopener nofollow" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{s.src[0]}</a>.</p>
      </div>
      <Note>Speed times days, using only temperatures a study measured. Your strain, food and jar will differ, and growth slows when the food or the air runs out.</Note>
    </Panel>
  )
}

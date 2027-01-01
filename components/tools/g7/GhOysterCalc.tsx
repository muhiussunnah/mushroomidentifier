'use client'

import { useState } from 'react'
import { Box, Note, Num, Panel, Pick, fmt, num } from '@/components/tools/g6/GrowUi'
import { OY, freshLb, group, spawnLb, wetLb } from './GhOysterData'

const span = (r: [number, number], unit = ' lb') => (fmt(r[0]) === fmt(r[1]) ? `${fmt(r[0])}${unit}` : `${fmt(r[0])} to ${fmt(r[1])}${unit}`)
const txt: React.CSSProperties = { color: 'var(--text-muted)' }
const hi: React.CSSProperties = { color: 'var(--text-primary)' }

/** Dry substrate weight and substrate in: fresh yield range, spawn to buy, soaked weight and days to the first harvest out, each from the trials behind that substrate. */
export default function GhOysterCalc() {
  const [k, setK] = useState('straw'); const [lb, setLb] = useState('10')
  const g = group(k); const dry = num(lb)
  const fresh = freshLb(dry, g); const spawn = spawnLb(dry); const wet = wetLb(dry)
  const rows = OY.trials.filter((t) => t.g === k).sort((a, b) => b.be - a.be)
  const days = g.dLo === null || g.dHi === null ? 'Not reported' : Math.round(g.dLo) === Math.round(g.dHi) ? `About ${Math.round(g.dLo)} days` : `${Math.round(g.dLo)} to ${Math.round(g.dHi)} days`
  return (
    <Panel title="Oyster mushroom yield by substrate">
      <div className="grid gap-3 sm:grid-cols-2 mb-4">
        <Pick label="Substrate" value={k} set={setK} opts={OY.groups.map((x) => [x.k, x.n])} />
        <Num label="Dry substrate, lb" value={lb} set={setLb} min="0" step="0.5" />
      </div>
      {dry > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
            <Box big={span(fresh)} small={`fresh mushrooms, at ${g.lo === g.hi ? g.lo : `${g.lo} to ${g.hi}`}% of the dry weight`} />
            <Box big={span(spawn)} small={`spawn, at ${OY.spawn.lo} to ${OY.spawn.hi}% of the soaked weight`} />
            <Box big={span(wet)} small={`soaked weight, at ${OY.spawn.moistLo} to ${OY.spawn.moistHi}% water`} />
            <Box big={days} small="from spawning to the first harvest in these trials" />
          </div>
          <p className="text-sm mb-2" style={txt}><strong style={hi}>{g.n}:</strong> {g.n_trials} published {g.n_trials === 1 ? 'result' : 'results'}.</p>
          <ul className="space-y-2" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {rows.map((t) => (
              <li key={t.s + t.be + t.src} className="text-sm" style={txt}>
                <strong style={{ color: 'var(--accent)' }}>{t.be}%</strong> {t.s}. {t.fl === 'Not stated' ? 'Flushes not stated' : `${t.fl} ${t.fl === '1' ? 'flush' : 'flushes'}`}, {t.t.charAt(0).toLowerCase() + t.t.slice(1)}. <a href={OY.src[t.src].u} target="_blank" rel="noopener nofollow" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{OY.src[t.src].n}</a>{t.n ? ` ${t.n}` : ''}
              </li>
            ))}
          </ul>
        </div>
      ) : (<p className="text-sm" style={txt} aria-live="polite">Enter the dry weight of your substrate.</p>)}
      <Note>Yield is dry weight times the lowest and the highest efficiency published for that substrate. Spawn follows the 5 to 10% rate in the University of Florida guide. Strain, room and the number of flushes move the result, so read the range as what trials got, not as a promise.</Note>
    </Panel>
  )
}

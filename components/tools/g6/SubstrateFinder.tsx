'use client'

import { useState } from 'react'
import { Note, Panel, Pick } from './GrowUi'
import { SPECIES } from './substrate'

/** Pick a mushroom, see its tested substrates ranked by published yield and how to treat them. */
export default function SubstrateFinder() {
  const [k, setK] = useState('oyster'); const s = SPECIES.find((x) => x.k === k) ?? SPECIES[0]
  return (
    <Panel title="Find a substrate for your mushroom">
      <div className="md:max-w-sm mb-4"><Pick label="Mushroom" value={k} set={setK} opts={SPECIES.map((x) => [x.k, x.n])} /></div>
      <div aria-live="polite">
        <p className="text-sm mb-1" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>Heat or not:</strong> {s.treat}</p>
        <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>Good to know:</strong> {s.tip}</p>
        <ul className="space-y-3" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {s.trials.map((t) => (
            <li key={t.s + t.be} className="text-sm">
              <div className="flex justify-between gap-3 mb-1"><span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{t.s}</span><span className="whitespace-nowrap font-bold" style={{ color: 'var(--accent)' }}>{t.be}%</span></div>
              <div className="h-2 rounded-full" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }} aria-hidden="true"><div className="h-full rounded-full" style={{ width: `${Math.min(100, (t.be / 120) * 100)}%`, background: 'var(--accent)' }} /></div>
              <div className="text-xs mt-1" style={{ color: 'var(--text-faint)' }}>{t.t}{t.n ? `. ${t.n}` : ''}. <a href={t.u} target="_blank" rel="noopener nofollow" className="underline">{t.src}</a></div>
            </li>
          ))}
        </ul>
      </div>
      <Note>The percentage is biological efficiency: pounds of fresh mushrooms per 100 lb of dry substrate. Trials differ in strain, room and number of harvests, so compare inside one trial first.</Note>
    </Panel>
  )
}

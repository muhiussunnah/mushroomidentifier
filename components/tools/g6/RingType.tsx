'use client'

import { useState } from 'react'
import { Panel } from './GrowUi'
import { TYPES } from './fairy'

const dots = Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5; return [Math.round(320 + 210 * Math.cos(a)) / 10, Math.round(320 + 210 * Math.sin(a)) / 10] })
/** Pick what the ring looks like, get the advice each extension service gives. */
export default function RingType() {
  const [k, setK] = useState('2'); const t = TYPES.find((x) => x.k === k) ?? TYPES[0]
  return (
    <Panel title="What does your ring look like?">
      <div className="grid grid-cols-3 gap-2 md:gap-3 mb-4" role="group" aria-label="Ring type">
        {TYPES.map((x) => { const on = x.k === k; return (
          <button key={x.k} type="button" aria-pressed={on} onClick={() => setK(x.k)} className="rounded-xl p-3 text-center" style={{ background: 'var(--bg-secondary)', border: `2px solid ${on ? 'var(--accent)' : 'var(--border)'}` }}>
            <svg viewBox="0 0 64 64" className="w-14 h-14 mx-auto mb-1" aria-hidden="true">
              {x.k === '1' && <circle cx="32" cy="32" r="21" fill="none" stroke="#9a7b4f" strokeWidth="8" strokeDasharray="5 2" />}
              {x.k === '2' && <circle cx="32" cy="32" r="21" fill="none" stroke="var(--accent)" strokeWidth="8" />}
              {x.k === '3' && dots.map(([cx, cy]) => (<g key={`${cx}${cy}`}><path d={`M${cx} ${cy} v5`} stroke="var(--text-primary)" strokeWidth="2" /><path d={`M${cx - 4.5} ${cy + 0.5} a4.5 4.5 0 0 1 9 0 Z`} fill="var(--bg-card)" stroke="var(--text-primary)" strokeWidth="1.4" /></g>))}
            </svg>
            <span className="text-xs md:text-sm font-semibold block" style={{ color: 'var(--text-primary)' }}>{x.n}</span>
          </button>
        ) })}
      </div>
      <div aria-live="polite" className="text-sm" style={{ color: 'var(--text-muted)' }}>
        <p className="mb-1"><strong style={{ color: 'var(--text-primary)' }}>{t.look}</strong></p>
        <p className="mb-3">{t.why}</p>
        <ul className="space-y-2 list-disc pl-5">{t.todo.map(([d, n, u]) => (<li key={d}>{d} <a href={u} target="_blank" rel="noopener nofollow" className="underline">{n}</a></li>))}</ul>
      </div>
    </Panel>
  )
}

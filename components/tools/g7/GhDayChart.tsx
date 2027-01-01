'use client'

import { useState } from 'react'
import { Note, Panel } from '@/components/tools/g6/GrowUi'
import { DAY, METRICS } from './GhDayData'

/** Eight seasons of the USDA NASS Mushrooms report as flat bars. One measure at a time, picked with the buttons. */
export default function GhDayChart() {
  const [k, setK] = useState('vol')
  const m = METRICS.find((x) => x.k === k) ?? METRICS[0]
  const rows = DAY.seasons
  const max = Math.max(...rows.map(m.get))
  const first = rows[0]; const last = rows[rows.length - 1]
  const diff = m.get(last) - m.get(first)
  /* A share is compared in percentage points, everything else in percent. */
  const change = m.k === 'pa' ? `${Math.abs(diff).toFixed(1)} points` : `${Math.abs(Math.round((diff / m.get(first)) * 100))}%`
  return (
    <Panel title="US mushroom numbers, season by season">
      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Pick what the chart shows">
        {METRICS.map((x) => (
          <button key={x.k} type="button" onClick={() => setK(x.k)} aria-pressed={x.k === k} className="px-3 rounded-lg text-sm font-semibold" style={{ minHeight: 44, border: `1px solid ${x.k === k ? 'var(--accent)' : 'var(--border-hover)'}`, background: x.k === k ? 'var(--accent-bg)' : 'var(--bg-secondary)', color: 'var(--text-primary)' }}>{x.l}</button>
        ))}
      </div>
      <div aria-live="polite">
        <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: 'var(--text-faint)' }}>{m.unit}</p>
        <div className="space-y-2">
          {rows.map((s) => (
            <div key={s.s} className="flex items-center gap-2 text-sm">
              <span className="shrink-0 font-semibold" style={{ width: 62, color: 'var(--text-primary)' }}>{s.s}</span>
              <span className="flex-1 min-w-0 rounded" style={{ background: 'var(--bg-secondary)' }}>
                <span className="block rounded" style={{ width: `${Math.max(2, (m.get(s) / max) * 100)}%`, height: 22, background: 'var(--accent)' }} />
              </span>
              <span className="shrink-0 text-right" style={{ width: 92, color: 'var(--text-muted)' }}>{m.show(s)}</span>
            </div>
          ))}
        </div>
        <p className="text-sm mt-3" style={{ color: 'var(--text-muted)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>{first.s} to {last.s}:</strong> {m.show(first)} to {m.show(last)}, {diff === 0 ? 'no change' : `${diff > 0 ? 'up' : 'down'} ${change}`}.
        </p>
      </div>
      <Note>Source: USDA NASS, Mushrooms, the reports of August 2021, 2024 and 2026. A season runs July 1 to June 30. Each season uses the newest report that covers it, because USDA revises the year before.</Note>
    </Panel>
  )
}

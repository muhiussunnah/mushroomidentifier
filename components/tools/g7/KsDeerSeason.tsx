'use client'

import { useState } from 'react'
import { Box, Note } from '@/components/tools/g6/KUi'

export type DeerSeries = { id: string; cite: string; url: string; place: string; v: number[]; n: number[] }
const SEASONS = ['Spring', 'Summer', 'Fall', 'Winter']

/** Share of deer rumen contents that was fungi, by season, for each study area (numbers as printed in the papers, passed in from the page). */
export default function KsDeerSeason({ series }: { series: DeerSeries[] }) {
  const [s, setS] = useState(1)
  const max = Math.max(...series.flatMap((x) => x.v))
  const rows = [...series].sort((a, b) => b.v[s] - a.v[s])
  return (
    <Box title="How much of a deer's diet is mushrooms, by season?">
      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Season">
        {SEASONS.map((name, i) => (
          <button key={name} type="button" onClick={() => setS(i)} aria-pressed={s === i} className="px-4 rounded-lg text-sm font-bold" style={{ minHeight: 44, border: '1px solid var(--border-hover)', background: s === i ? 'var(--accent)' : 'var(--bg-secondary)', color: s === i ? '#fff' : 'var(--text-primary)' }}>{name}</button>
        ))}
      </div>
      <div aria-live="polite">
        {rows.map((x) => (
          <div key={x.place} className="py-2 text-sm">
            <div className="flex justify-between gap-3"><span style={{ color: 'var(--text-primary)' }}>{x.place} <span style={{ color: 'var(--text-faint)' }}>({x.n[s]} deer, <a href={x.url} target="_blank" rel="noopener nofollow" className="underline">{x.cite}</a>)</span></span><span className="font-bold whitespace-nowrap" style={{ color: 'var(--text-primary)' }}>{x.v[s]}%</span></div>
            <div style={{ height: 10, background: 'var(--bg-secondary)', borderRadius: 5 }}><div style={{ width: `${(x.v[s] / max) * 100}%`, height: 10, background: 'var(--accent)', borderRadius: 5 }} /></div>
          </div>
        ))}
      </div>
      <Note>Percent of rumen (stomach) contents by volume that was fungi, white-tailed deer, as printed in each paper. Small samples, such as 4 deer, give rough figures.</Note>
    </Box>
  )
}

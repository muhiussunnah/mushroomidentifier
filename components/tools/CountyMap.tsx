'use client'

import { useMemo, useState } from 'react'

export type MapCounty = { n: string; d: string; r: number; m: string | null; f: string | null }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const FILL = ['#eef2ee', '#f6e3ad', '#f0b75e', '#d9772b', '#a83a16']

/** County map shaded by number of morel records; click or pick a county for its figures. */
export default function CountyMap({ state, w, h, counties, start, what = 'morel', extra }: { state: string; w: number; h: number; counties: MapCounty[]; start: string; what?: string; extra?: { label: string; by: Record<string, number> } }) {
  const [pick, setPick] = useState(start)
  const cuts = useMemo(() => {
    const max = Math.max(...counties.map((c) => c.r))
    return max > 200 ? [1, 10, 40, 100] : max > 60 ? [1, 5, 20, 50] : [1, 4, 10, 20]
  }, [counties])
  const level = (r: number) => (r < cuts[0] ? 0 : r < cuts[1] ? 1 : r < cuts[2] ? 2 : r < cuts[3] ? 3 : 4)
  const c = counties.find((x) => x.n === pick) ?? counties[0]
  const ranked = useMemo(() => [...counties].sort((a, b) => b.r - a.r), [counties])
  const place = c.r ? ranked.filter((x) => x.r > c.r).length + 1 : null
  const labels = ['No records', `${cuts[0]} to ${cuts[1] - 1}`, `${cuts[1]} to ${cuts[2] - 1}`, `${cuts[2]} to ${cuts[3] - 1}`, `${cuts[3]} or more`]
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{state} {what} records by county</h3>
      <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>Tap a county or pick it from the list.</p>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_240px] items-start">
        <div className="rounded-xl p-2" style={{ background: '#ffffff' }}>
          <svg viewBox={`-4 -4 ${w + 8} ${h + 8}`} role="img" aria-label={`Map of ${state} counties shaded by number of ${what} records`} style={{ width: '100%', maxHeight: 520, display: 'block' }}>
            {counties.map((x) => (
              <path key={x.n} d={x.d} fill={FILL[level(x.r)]} stroke={x.n === c.n ? '#14532d' : '#9aa89a'} strokeWidth={x.n === c.n ? 3 : 0.8} style={{ cursor: 'pointer' }} onClick={() => setPick(x.n)}>
                <title>{`${x.n}: ${x.r} records`}</title>
              </path>
            ))}
          </svg>
        </div>
        <div>
          <label className="block text-sm mb-3">
            <span className="block text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}>County</span>
            <select value={c.n} onChange={(e) => setPick(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="County">
              {[...counties].sort((a, b) => a.n.localeCompare(b.n)).map((x) => (<option key={x.n} value={x.n}>{x.n}</option>))}
            </select>
          </label>
          <div className="rounded-xl p-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }} aria-live="polite">
            <div className="font-playfair text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{c.r} record{c.r === 1 ? '' : 's'}</div>
            <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              {place ? `Number ${place} of ${counties.length} in the state. ` : `Nobody has logged one here on iNaturalist yet. `}
              {c.f ? `Earliest find on record: ${c.f}. ` : ''}
              {extra ? `${extra.label}: ${extra.by[c.n] ?? 0}.` : c.m ? `Middle of the season: ${c.m}.` : c.r ? 'Too few records for a season date.' : ''}
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>
        {labels.map((l, i) => (<span key={l} className="inline-flex items-center gap-1"><span style={{ width: 14, height: 14, background: FILL[i], border: '1px solid #9aa89a', borderRadius: 3, display: 'inline-block' }} />{l}</span>))}
      </div>
    </div>
  )
}

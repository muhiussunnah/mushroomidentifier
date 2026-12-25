'use client'

import { useMemo, useState } from 'react'
import { smooth, weekLabel, season } from '@/lib/season-math'

type S = { name: string; d: string; cx: number; cy: number; a: number[]; total: number }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const FILL = ['#dfe6df', '#f3d57a', '#e8913a', '#a83a16']
const ABBR: Record<string, string> = { Alabama: 'AL', Alaska: 'AK', Arizona: 'AZ', Arkansas: 'AR', California: 'CA', Colorado: 'CO', Florida: 'FL', Georgia: 'GA', Idaho: 'ID', Illinois: 'IL', Indiana: 'IN', Iowa: 'IA', Kansas: 'KS', Kentucky: 'KY', Louisiana: 'LA', Maine: 'ME', Michigan: 'MI', Minnesota: 'MN', Mississippi: 'MS', Missouri: 'MO', Montana: 'MT', Nebraska: 'NE', Nevada: 'NV', 'New Mexico': 'NM', 'New York': 'NY', 'North Carolina': 'NC', 'North Dakota': 'ND', Ohio: 'OH', Oklahoma: 'OK', Oregon: 'OR', Pennsylvania: 'PA', 'South Carolina': 'SC', 'South Dakota': 'SD', Tennessee: 'TN', Texas: 'TX', Utah: 'UT', Virginia: 'VA', Washington: 'WA', 'West Virginia': 'WV', Wisconsin: 'WI', Wyoming: 'WY' }

/** US map of one mushroom: activity by week, or all records by state. */
export default function SpeciesMap({ states, what, startWeek, mode: startMode = 'week', startState }: { states: S[]; what: string; startWeek: number; mode?: 'week' | 'total'; startState: string }) {
  const [week, setWeek] = useState(startWeek)
  const [mode, setMode] = useState(startMode)
  const [pick, setPick] = useState(startState)
  const soft = useMemo(() => Object.fromEntries(states.map((s) => [s.name, smooth(s.a)])), [states])
  const top = Math.max(...states.map((s) => s.total))
  const level = (s: S) => {
    if (mode === 'total') return s.total === 0 ? -1 : s.total < top * 0.02 ? 0 : s.total < top * 0.1 ? 1 : s.total < top * 0.4 ? 2 : 3
    if (s.total < 40) return -1
    const v = soft[s.name][week - 1] / Math.max(...soft[s.name])
    return v < 0.06 ? 0 : v < 0.3 ? 1 : v < 0.7 ? 2 : 3
  }
  const s = states.find((x) => x.name === pick) ?? states[0]
  const info = season(s.a)
  const names = mode === 'total' ? ['Few records', 'Some', 'Many', 'Most records'] : ['Quiet', 'A few records', 'Active', 'Peak weeks']
  const bars = soft[s.name]; const max = Math.max(...bars, 0.01)
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <div className="flex flex-wrap gap-2 mb-3">
        {(['week', 'total'] as const).map((m) => (
          <button key={m} type="button" onClick={() => setMode(m)} className="px-3 py-1 rounded-lg text-sm font-semibold" style={mode === m ? { background: 'var(--accent)', color: '#fff', border: 0 } : field}>{m === 'week' ? 'By week' : 'All records'}</button>
        ))}
      </div>
      {mode === 'week' && (
        <div className="mb-3">
          <div className="font-playfair text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Week of {weekLabel(week)}</div>
          <input type="range" min={1} max={52} value={week} onChange={(e) => setWeek(Number(e.target.value))} style={{ width: '100%', accentColor: '#a83a16' }} aria-label="Week of the year" />
          <div className="flex justify-between text-xs" style={{ color: 'var(--text-faint)' }}><span>January</span><span>April</span><span>July</span><span>October</span><span>December</span></div>
        </div>
      )}
      <div className="rounded-xl" style={{ background: '#ffffff' }}>
        <svg viewBox="0 0 975 610" role="img" aria-label={`Map of ${what} records by state`} style={{ width: '100%', display: 'block' }}>
          {states.map((x) => { const l = level(x); return (
            <path key={x.name} d={x.d} fill={l < 0 ? '#f7f8f7' : FILL[l]} stroke={x.name === s.name ? '#14532d' : '#8d9b8d'} strokeWidth={x.name === s.name ? 3 : 1} strokeDasharray={l < 0 ? '4 3' : undefined} style={{ cursor: 'pointer' }} onClick={() => setPick(x.name)}><title>{`${x.name}: ${x.total.toLocaleString('en-US')} records`}</title></path>) })}
          {states.filter((x) => ABBR[x.name]).map((x) => (<text key={x.name} x={x.cx} y={x.cy} textAnchor="middle" dominantBaseline="middle" fontSize={13} fontWeight={700} fill={level(x) === 3 ? '#fff' : '#1f2d1f'} style={{ pointerEvents: 'none' }}>{ABBR[x.name]}</text>))}
        </svg>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>
        {names.map((l, i) => (<span key={l} className="inline-flex items-center gap-1"><span style={{ width: 14, height: 14, background: FILL[i], borderRadius: 3, display: 'inline-block' }} />{l}</span>))}
        <span className="inline-flex items-center gap-1"><span style={{ width: 14, height: 14, border: '1px dashed #8d9b8d', borderRadius: 3, display: 'inline-block' }} />{mode === 'total' ? 'No records' : 'Too few records'}</span>
      </div>
      <div className="rounded-xl p-4 mt-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }}>
        <select value={s.name} onChange={(e) => setPick(e.target.value)} className="px-3 py-2 rounded-lg text-base font-semibold mb-2" style={field} aria-label="State">
          {[...states].sort((a, b) => a.name.localeCompare(b.name)).map((x) => (<option key={x.name} value={x.name}>{x.name}</option>))}
        </select>
        <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }} aria-live="polite">
          <strong style={{ color: 'var(--text-primary)' }}>{s.total.toLocaleString('en-US')} records.</strong>{' '}
          {info.enough ? `Busiest week: ${weekLabel(info.peak)}. Main season: ${weekLabel(info.from).split(' to ')[0]} to ${weekLabel(info.to).split(' to ')[1].replace(/^(\d)/, `${weekLabel(info.to).split(' ')[0]} $1`)}.` : 'Too few records to give a season.'}
        </p>
        {info.enough && <div className="flex items-end" style={{ height: 64, gap: 1 }}>{bars.map((b, i) => (<span key={i} title={weekLabel(i + 1)} style={{ flex: 1, height: `${Math.max(2, (b / max) * 100)}%`, background: i + 1 === week && mode === 'week' ? '#14532d' : '#e8913a' }} />))}</div>}
      </div>
    </div>
  )
}

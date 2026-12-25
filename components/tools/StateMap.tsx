'use client'

import { useState } from 'react'

export type MapState = { name: string; abbr: string; d: string; cx: number; cy: number }
export type MapLayer = { id: string; label: string; values: Record<string, number>; unit: string }
/** Fixed categories instead of counts: the value picks the color, and only the info text is shown. */
export type MapCat = { v: number; label: string; color: string }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const FILL = ['#f6e3ad', '#f0b75e', '#d9772b', '#a83a16']
const SMALL = new Set(['CT', 'DE', 'DC', 'HI', 'MD', 'MA', 'NH', 'NJ', 'RI', 'VT'])

/** US map with one or more count layers. `info` holds the text shown for a state per layer id (or under "*"). */
export default function StateMap({ title, states, layers, info, start, cats }: { title: string; states: MapState[]; layers: MapLayer[]; info?: Record<string, Record<string, string>>; start: string; cats?: MapCat[] }) {
  const [li, setLi] = useState(0)
  const [pick, setPick] = useState(start)
  const L = layers[li]
  const vals = states.map((s) => L.values[s.name] ?? 0).filter((v) => v > 0).sort((a, b) => a - b)
  const cut = [0.25, 0.5, 0.75].map((p) => vals[Math.floor(p * vals.length)] ?? 0)
  const flat = vals.length > 0 && vals[0] === vals[vals.length - 1]
  const level = (v: number) => (v <= 0 ? -1 : flat ? 2 : v > cut[2] ? 3 : v > cut[1] ? 2 : v > cut[0] ? 1 : 0)
  const v = L.values[pick] ?? 0
  const paint = (n: number) => (cats ? cats.find((c) => c.v === n)?.color ?? '#f7f8f7' : level(n) < 0 ? '#f7f8f7' : FILL[level(n)])
  const text = info?.[L.id]?.[pick] ?? info?.['*']?.[pick]
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{title}</h3>
      {layers.length > 1 && (
        <label className="block text-sm mb-3">
          <span className="block text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}>Show</span>
          <select value={li} onChange={(e) => setLi(Number(e.target.value))} className="w-full md:w-auto px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Map layer">
            {layers.map((x, i) => (<option key={x.id} value={i}>{x.label}</option>))}
          </select>
        </label>
      )}
      <div className="rounded-xl" style={{ background: '#ffffff' }}>
        <svg viewBox="0 0 975 610" role="img" aria-label={`Map: ${L.label}`} style={{ width: '100%', display: 'block' }}>
          {states.map((s) => { const n = L.values[s.name] ?? 0; return (
            <path key={s.name} d={s.d} fill={paint(n)} stroke={s.name === pick ? '#14532d' : '#8d9b8d'} strokeWidth={s.name === pick ? 3 : 1} style={{ cursor: 'pointer' }} onClick={() => setPick(s.name)}><title>{cats ? `${s.name}: ${cats.find((c) => c.v === n)?.label ?? 'none'}` : `${s.name}: ${n.toLocaleString('en-US')} ${L.unit}`}</title></path>) })}
          {states.filter((s) => !SMALL.has(s.abbr)).map((s) => (<text key={s.name} x={s.cx} y={s.cy} textAnchor="middle" dominantBaseline="middle" fontSize={13} fontWeight={700} fill={!cats && level(L.values[s.name] ?? 0) === 3 ? '#fff' : '#1f2d1f'} style={{ pointerEvents: 'none' }}>{s.abbr}</text>))}
        </svg>
      </div>
      {cats && (
        <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>
          {cats.map((c) => (<span key={c.v} className="inline-flex items-center gap-1"><span style={{ width: 14, height: 14, background: c.color, border: '1px solid #8d9b8d', borderRadius: 3, display: 'inline-block' }} />{c.label}</span>))}
        </div>
      )}
      {!cats && !flat && vals.length > 3 && (
        <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>
          {[`1 to ${cut[0].toLocaleString('en-US')}`, `up to ${cut[1].toLocaleString('en-US')}`, `up to ${cut[2].toLocaleString('en-US')}`, `more than ${cut[2].toLocaleString('en-US')}`].map((l, i) => (<span key={i} className="inline-flex items-center gap-1"><span style={{ width: 14, height: 14, background: FILL[i], borderRadius: 3, display: 'inline-block' }} />{l}</span>))}
          <span className="inline-flex items-center gap-1"><span style={{ width: 14, height: 14, border: '1px solid #8d9b8d', borderRadius: 3, display: 'inline-block' }} />none</span>
        </div>
      )}
      <div className="rounded-xl p-4 mt-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }}>
        <select value={pick} onChange={(e) => setPick(e.target.value)} className="px-3 py-2 rounded-lg text-base font-semibold mb-2" style={field} aria-label="State">
          {[...states].sort((a, b) => a.name.localeCompare(b.name)).map((s) => (<option key={s.name} value={s.name}>{s.name}</option>))}
        </select>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }} aria-live="polite">{!cats && <strong style={{ color: 'var(--text-primary)' }}>{v.toLocaleString('en-US')} {L.unit}. </strong>}{text ?? ''}</p>
      </div>
    </div>
  )
}

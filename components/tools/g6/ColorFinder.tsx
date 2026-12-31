'use client'

import { useState } from 'react'

export type FRow = { l: string; n: string; p: string; k: string; w: string; e: string; m: number[]; t: number; st: Record<string, number>; img: string | null }
const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const TAG: Record<string, string> = { Deadly: '#8a1c12', Poisonous: '#b42318', Caution: '#8a5a00', 'Not eaten': '#4b5563', Eaten: '#1f6b3b', 'No good data': '#4b5563' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }

/** Filter one color by state, month and the part that shows it. */
export default function ColorFinder({ color, rows, states, parts }: { color: string; rows: FRow[]; states: string[]; parts: Record<string, string> }) {
  const [state, setState] = useState('')
  const [month, setMonth] = useState(-1)
  const [part, setPart] = useState('')
  const [all, setAll] = useState(false)
  const here = (r: FRow) => (state ? r.st[state] ?? 0 : r.t)
  const inMonth = (r: FRow) => month < 0 || r.m[month] >= r.t * 0.03
  const list = rows.filter((r) => here(r) > 0 && inMonth(r) && (!part || r.p === part)).sort((a, b) => here(b) - here(a))
  const shown = all ? list : list.slice(0, 8)
  const bad = list.filter((r) => r.e === 'Deadly' || r.e === 'Poisonous').length
  const Sel = ({ label, value, on, children }: { label: string; value: string | number; on: (v: string) => void; children: React.ReactNode }) => (
    <label className="block text-sm"><span className="block text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}>{label}</span>
      <select value={value} onChange={(e) => { on(e.target.value); setAll(false) }} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field}>{children}</select></label>
  )
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Which {color} mushroom is it?</h3>
      <div className="grid gap-3 sm:grid-cols-3 mb-4">
        {Sel({ label: 'State', value: state, on: setState, children: <><option value="">United States</option>{states.map((s) => (<option key={s}>{s}</option>))}</> })}
        {Sel({ label: 'Month', value: month, on: (v) => setMonth(Number(v)), children: <><option value={-1}>Any month</option>{M.map((x, i) => (<option key={x} value={i}>{x}</option>))}</> })}
        {Sel({ label: `Where it is ${color}`, value: part, on: setPart, children: <><option value="">Anywhere</option>{Array.from(new Set(rows.map((r) => r.p))).map((p) => (<option key={p} value={p}>{parts[p]}</option>))}</> })}
      </div>
      <p className="text-sm mb-3 font-semibold" aria-live="polite" style={{ color: 'var(--text-primary)' }}>{list.length ? `${list.length} species fit${list.length === 1 ? 's' : ''}${bad ? `, ${bad} of them poisonous` : ''}. The most recorded one comes first.` : 'No recorded species fits. Try another month or part.'}</p>
      <ul className="grid gap-3 sm:grid-cols-2 list-none p-0 m-0">
        {shown.map((r) => (
          <li key={r.l} className="flex gap-3 rounded-xl p-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
            {r.img && <img src={r.img} alt={`${r.n} (${r.l}), a ${color} mushroom`} width={96} height={96} loading="lazy" className="rounded-lg object-cover shrink-0" style={{ width: 96, height: 96 }} />}
            <div className="min-w-0 text-xs" style={{ color: 'var(--text-muted)' }}>
              <p className="text-sm font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>{r.n}</p>
              <p className="italic">{r.l}</p>
              <p className="mt-1">{r.k.charAt(0).toUpperCase() + r.k.slice(1)}. Grows {r.w}.</p>
              <p className="mt-1"><strong style={{ color: TAG[r.e] }}>{r.e}</strong> · {here(r).toLocaleString('en-US')} record{here(r) === 1 ? '' : 's'}{state ? ` in ${state}` : ''}</p>
            </div>
          </li>
        ))}
      </ul>
      {list.length > shown.length && <button type="button" onClick={() => setAll(true)} className="mt-4 px-4 py-2 rounded-lg text-sm font-bold" style={{ background: 'var(--accent)', color: '#fff' }}>Show all {list.length}</button>}
    </div>
  )
}

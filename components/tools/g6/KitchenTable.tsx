'use client'

import { useState } from 'react'
import { card, field, labelCls } from '@/components/tools/ui'
import { Pick } from './KUi'

export type KRow = { id: number; name: string; group: string; date: string; v: (number | null)[] }
export type KCol = { l: string; unit?: string }

/** Sortable, searchable table of USDA branded labels. Every name links to its USDA record. */
export default function KitchenTable({ rows, cols, groups, sortBy = 0, first = 20, searchLabel }: { rows: KRow[]; cols: KCol[]; groups: { k: string; l: string }[]; sortBy?: number; first?: number; searchLabel: string }) {
  const [q, setQ] = useState(''); const [g, setG] = useState(''); const [s, setS] = useState(`${sortBy}-up`); const [open, setOpen] = useState(false)
  const [c, dir] = s === 'name' ? [-1, 'up'] : [Number(s.split('-')[0]), s.split('-')[1]]
  const hit = rows.filter((r) => (!g || r.group === g) && r.name.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => (c < 0 ? a.name.localeCompare(b.name) : ((a.v[c] ?? 1e9) - (b.v[c] ?? 1e9)) * (dir === 'up' ? 1 : -1)) || a.name.localeCompare(b.name))
  const show = open ? hit : hit.slice(0, first)
  return (
    <div className="my-6">
      <div className="grid gap-3 sm:grid-cols-3 mb-3 rounded-2xl p-4" style={card}>
        <label className="block text-sm"><span className={labelCls} style={{ color: 'var(--text-faint)' }}>{searchLabel}</span><input type="search" value={q} onChange={(e) => setQ(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label={searchLabel} /></label>
        <Pick label="Show" value={g} onChange={setG} opts={[{ k: '', l: 'Everything' }, ...groups]} />
        <Pick label="Sort by" value={s} onChange={setS} opts={[...cols.flatMap((x, i) => [{ k: `${i}-up`, l: `${x.l}, low to high` }, { k: `${i}-down`, l: `${x.l}, high to low` }]), { k: 'name', l: 'Brand, A to Z' }]} />
      </div>
      <p className="text-sm mb-2" aria-live="polite" style={{ color: 'var(--text-muted)' }}>{hit.length ? `${hit.length} ${hit.length === 1 ? 'label' : 'labels'}, showing ${show.length}.` : 'No label matches. Try a shorter word.'}</p>
      <div className="rounded-2xl overflow-x-auto mb-3" style={{ border: '1px solid var(--border)' }}>
        <table className="w-full text-sm">
          <thead><tr style={{ background: 'var(--bg-card)' }}>{['Brand and type', ...cols.map((x) => x.l), 'Label date'].map((h) => (<th key={h} className="text-left p-3 font-semibold whitespace-nowrap" style={{ color: 'var(--accent)' }}>{h}</th>))}</tr></thead>
          <tbody>{show.map((r) => (
            <tr key={r.id} style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}>
              <td className="p-3 align-top" style={{ minWidth: 170 }}><a href={`https://fdc.nal.usda.gov/food-details/${r.id}/nutrients`} target="_blank" rel="noopener nofollow" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{r.name}</a></td>
              {r.v.map((n, i) => (<td key={cols[i].l} className="p-3 align-top whitespace-nowrap">{n === null ? 'not listed' : `${n.toLocaleString('en-US')}${cols[i].unit ? ` ${cols[i].unit}` : ''}`}</td>))}
              <td className="p-3 align-top whitespace-nowrap">{r.date.slice(0, 7)}</td>
            </tr>))}</tbody>
        </table>
      </div>
      {hit.length > first && <button type="button" onClick={() => setOpen(!open)} className="px-4 py-2 rounded-lg text-sm font-semibold" style={{ border: '1px solid var(--border-hover)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>{open ? 'Show fewer' : `Show all ${hit.length}`}</button>}
    </div>
  )
}

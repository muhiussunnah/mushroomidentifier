'use client'

import { useState } from 'react'

export type TRow = { l: string; n: string; s: string[]; c: string[]; p: string[]; e: string; k: string; t: [string, number][]; o: number; img: string | null; g?: string }
const SHAPE: [string, string][] = [['shelf', 'Shelf or fan'], ['hoof', 'Hoof'], ['rosette', 'Big rosette'], ['caps', 'Caps with stems'], ['crust', 'Flat crust'], ['jelly', 'Jelly'], ['teeth', 'Hanging teeth'], ['ball', 'Ball, lump or finger']]
const PLACE: [string, string][] = [['trunk', 'On the standing trunk'], ['base', 'At the base or on roots'], ['log', 'On a log or stump'], ['twig', 'On branches or twigs']]
const COLOR = ['white', 'brown', 'orange', 'yellow', 'red', 'black', 'gray', 'purple', 'green', 'pink']
const EFF: Record<string, [string, string]> = { root: ['Rots roots or base', '#b42318'], heart: ['Rots the trunk inside', '#8a5a00'], disease: ['Attacks living bark or twigs', '#b42318'], dead: ['Feeds on dead wood', '#1f6b3b'] }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }

/** Match a tree fungus by host tree, shape, color and place. The host tree ranks the results by herbarium labels. */
export default function TreeFinder({ rows, trees }: { rows: TRow[]; trees: string[] }) {
  const [tree, setTree] = useState('')
  const [shape, setShape] = useState('')
  const [color, setColor] = useState('')
  const [place, setPlace] = useState('')
  const [all, setAll] = useState(false)
  const on = (r: TRow) => r.t.find(([t]) => t === tree)?.[1] ?? 0
  const list = rows.filter((r) => (!tree || on(r)) && (!shape || r.s.includes(shape)) && (!color || r.c.includes(color)) && (!place || r.p.includes(place))).sort((a, b) => (tree ? on(b) - on(a) : b.o - a.o))
  const shown = all ? list : list.slice(0, 6)
  const sel = (label: string, value: string, set: (v: string) => void, any: string, opts: [string, string][]) => (
    <label className="block text-sm"><span className="block text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}>{label}</span>
      <select value={value} onChange={(e) => { set(e.target.value); setAll(false) }} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field}><option value="">{any}</option>{opts.map(([v, t]) => (<option key={v} value={v}>{t}</option>))}</select></label>
  )
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>What is growing on your tree?</h3>
      <div className="grid gap-3 sm:grid-cols-3 mb-4">
        {sel('Tree', tree, setTree, 'Not sure', [...trees].sort().map((t) => [t, t]))}
        {sel('Where on the tree', place, setPlace, 'Anywhere', PLACE)}
        {sel('Main color', color, setColor, 'Any color', COLOR.map((c) => [c, c.charAt(0).toUpperCase() + c.slice(1)]))}
      </div>
      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Shape">
        {SHAPE.map(([v, t]) => (<button key={v} type="button" aria-pressed={shape === v} onClick={() => { setShape(shape === v ? '' : v); setAll(false) }} className="px-3 py-2 rounded-lg text-sm" style={shape === v ? { background: 'var(--accent)', color: '#fff', border: '1px solid var(--accent)' } : field}>{t}</button>))}
      </div>
      <p className="text-sm font-semibold mb-3" aria-live="polite" style={{ color: 'var(--text-primary)' }}>{list.length ? `${list.length} match${list.length === 1 ? '' : 'es'}${tree ? `, ranked by how often each was collected on ${tree.toLowerCase()}` : ''}.` : 'No match. Clear one of the filters, since color fades and shapes change with age.'}</p>
      <ul className="grid gap-3 sm:grid-cols-2 list-none p-0 m-0">
        {shown.map((r) => (
          <li key={r.l} className="flex gap-3 rounded-xl p-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
            {r.img && <img src={r.img} alt={`${r.n} (${r.l}) on wood`} width={96} height={96} loading="lazy" className="rounded-lg object-cover shrink-0" style={{ width: 96, height: 96 }} />}
            <div className="min-w-0 text-xs" style={{ color: 'var(--text-muted)' }}>
              <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{r.g ? <a href={r.g} className="underline underline-offset-2">{r.n}</a> : r.n}</p>
              <p className="mt-1">{r.k}</p>
              <p className="mt-1 font-bold" style={{ color: EFF[r.e][1] }}>{EFF[r.e][0]}</p>
              <p className="mt-1">{tree ? `${on(r)} of ${r.o} tree labels say ${tree.toLowerCase()}` : `Most often on ${r.t[0]?.[0].toLowerCase() ?? 'mixed wood'}`}</p>
            </div>
          </li>
        ))}
      </ul>
      {list.length > shown.length && <button type="button" onClick={() => setAll(true)} className="mt-4 px-4 py-2 rounded-lg text-sm font-bold" style={{ background: 'var(--accent)', color: '#fff' }}>Show all {list.length}</button>}
    </div>
  )
}

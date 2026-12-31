'use client'

import { useState } from 'react'
import { Table, Row, A, td, strong } from '@/components/tools/ui'

export type LabelRow = { id: string; b: string; n: string; c: string[]; t: string[] }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
const STEP = 25

/** Searchable list of supplement labels. Each row opens the NIH copy of the label. */
export default function LabelTable({ rows, head, filters }: { rows: LabelRow[]; head: string[]; filters: [string, string][] }) {
  const [q, setQ] = useState(''); const [f, setF] = useState('all'); const [max, setMax] = useState(STEP)
  const w = q.trim().toLowerCase(); const list = rows.filter((r) => (!w || `${r.b} ${r.n}`.toLowerCase().includes(w)) && (f === 'all' || r.t.includes(f)))
  return (
    <div className="my-4">
      <div className="rounded-2xl p-4 mb-4" style={card}>
        <div className="grid gap-3 md:grid-cols-2">
          <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Brand or product</span><input type="search" value={q} onChange={(e) => { setQ(e.target.value); setMax(STEP) }} placeholder="Type a brand" className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Search by brand or product" /></label>
          <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Label says</span><select value={f} onChange={(e) => { setF(e.target.value); setMax(STEP) }} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Filter by what the label says"><option value="all">Anything</option>{filters.map(([k, v]) => (<option key={k} value={k}>{v}</option>))}</select></label>
        </div>
        <p className="text-sm mt-3" style={{ color: 'var(--text-muted)' }} aria-live="polite">{list.length} of {rows.length} products</p>
      </div>
      {list.length > 0 ? <Table head={['Product', ...head]}>{list.slice(0, max).map((r) => (<Row key={r.id}><td className={td}><span className="block" style={strong}>{r.b}</span><A href={`https://dsld.od.nih.gov/label/${r.id}`}>{r.n}</A></td>{r.c.map((x, i) => (<td key={i} className={td}>{x || '-'}</td>))}</Row>))}</Table> : <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No label fits. Try a shorter word.</p>}
      {list.length > max && <button type="button" onClick={() => setMax(max + 50)} className="px-4 py-2 rounded-lg text-sm font-semibold" style={{ background: 'var(--accent-bg)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }}>Show more labels ({list.length - max} left)</button>}
    </div>
  )
}

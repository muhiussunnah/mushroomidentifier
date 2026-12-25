'use client'

import { useEffect, useMemo, useState } from 'react'

export type Recall = { d: string; c: string; s: string; f: string; p: string; r: string; w: string; k: string; n: string; st: string; where: string }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const day = (d: string) => new Date(`${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
const why = (r: string) => (/listeria|l\. ?mono/i.test(r) ? 'Listeria' : /salmonella/i.test(r) ? 'Salmonella' : /undeclared|allergen|not declared/i.test(r) ? 'Undeclared allergen' : /e\. ?coli/i.test(r) ? 'E. coli' : /foreign|plastic|metal|glass|wood/i.test(r) ? 'Foreign material' : 'Other')

/* Recalls over unapproved drug claims repeat the claim in the product text, so only the product name is shown. */
const label = (x: Recall) => (/claim/i.test(x.r) ? x.p.split(/[,;]/)[0] : `${x.p}${x.p.length >= 150 ? '...' : ''}`)

/** FDA mushroom recalls: the stored list, topped up live from openFDA with anything newer. */
export default function RecallList({ rows, checked }: { rows: Recall[]; checked: string }) {
  const [live, setLive] = useState<Recall[]>([])
  const [state, setState] = useState<'loading' | 'ok' | 'off'>('loading')
  const [q, setQ] = useState(''); const [w, setW] = useState('all'); const [k, setK] = useState('all'); const [n, setN] = useState(12)
  useEffect(() => {
    const newest = rows[0]?.d ?? '20260101'
    const to = new Date().toISOString().slice(0, 10).replace(/-/g, '')
    fetch(`https://api.fda.gov/food/enforcement.json?search=product_description:mushroom*+AND+recall_initiation_date:[${Number(newest) - 10000}+TO+${to}]&limit=100`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j) => {
        const have = new Set(rows.map((x) => x.n))
        setLive((j.results as Record<string, string>[]).filter((x) => !have.has(x.recall_number)).map((x) => ({ d: x.recall_initiation_date, c: x.classification, s: x.status, f: x.recalling_firm, p: x.product_description.slice(0, 150), r: x.reason_for_recall.slice(0, 190), w: why(x.reason_for_recall), k: /enoki/i.test(x.product_description) ? 'Enoki' : 'New', n: x.recall_number, st: x.state, where: x.distribution_pattern.slice(0, 110) })))
        setState('ok')
      }).catch(() => setState('off'))
  }, [rows])
  const all = useMemo(() => [...live, ...rows].sort((a, b) => b.d.localeCompare(a.d)), [live, rows])
  const shown = all.filter((x) => (w === 'all' || x.w === w) && (k === 'all' || x.k === k) && (!q.trim() || `${x.f} ${x.p} ${x.where} ${x.st}`.toLowerCase().includes(q.trim().toLowerCase())))
  const uniq = (key: 'w' | 'k') => Array.from(new Set(all.map((x) => x[key]))).sort()
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Search mushroom recalls</h3>
      <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }} aria-live="polite">{state === 'loading' ? 'Asking the FDA database for newer recalls...' : state === 'ok' ? (live.length ? `${live.length} recall${live.length > 1 ? 's' : ''} newer than our last check added live from the FDA.` : 'Checked live with the FDA database just now: nothing newer than the list below.') : `The FDA database did not answer. Showing our list of ${checked}.`}</p>
      <div className="grid gap-3 md:grid-cols-3 mb-4">
        <input value={q} onChange={(e) => { setQ(e.target.value); setN(12) }} placeholder="Brand, product or state" className="w-full min-w-0 px-3 py-2 rounded-lg text-base" style={field} aria-label="Search recalls" />
        <select value={w} onChange={(e) => { setW(e.target.value); setN(12) }} className="w-full min-w-0 px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Reason"><option value="all">Any reason</option>{uniq('w').map((x) => (<option key={x}>{x}</option>))}</select>
        <select value={k} onChange={(e) => { setK(e.target.value); setN(12) }} className="w-full min-w-0 px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Kind of product"><option value="all">Any product</option>{uniq('k').map((x) => (<option key={x}>{x}</option>))}</select>
      </div>
      <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>{shown.length} of {all.length} recalls</p>
      <div className="grid gap-3">
        {shown.slice(0, n).map((x) => (
          <div key={x.n + x.p} className="rounded-xl p-4 text-sm" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
            <div className="flex flex-wrap justify-between gap-2 mb-1"><strong style={{ color: 'var(--text-primary)' }}>{x.f}</strong><span className="whitespace-nowrap">{day(x.d)} · {x.c} · {x.s}</span></div>
            <div>{label(x)}</div>
            <div className="mt-1"><strong style={{ color: x.w === 'Listeria' ? '#b42318' : 'var(--text-primary)' }}>{x.w}:</strong> {x.r}</div>
            <div className="text-xs mt-1" style={{ color: 'var(--text-faint)' }}>Sold in: {x.where.replace(/[.,;\s]+$/, '') || 'not stated'}. Recall number {x.n}.</div>
          </div>
        ))}
      </div>
      {shown.length > n && <button type="button" onClick={() => setN(n + 20)} className="mt-4 px-4 py-2 rounded-lg font-semibold" style={field}>Show more</button>}
    </div>
  )
}

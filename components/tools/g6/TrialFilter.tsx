'use client'

import { useState } from 'react'
import { TRIALS, RESULT, MNAME, CLAIM, type Result } from './trials'
import { Table, Row, A, td, strong } from '@/components/tools/ui'

const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
const ORDER: Result[] = ['better', 'mixed', 'none', 'lab']

/** Every trial in the table, filtered by mushroom and by the claim it speaks to. */
export default function TrialFilter() {
  const [m, setM] = useState('all'); const [c, setC] = useState('all')
  const list = TRIALS.filter((t) => (m === 'all' || t.m.includes(m)) && (c === 'all' || t.c.includes(c)))
  const say = m === 'chaga' ? 'No placebo-controlled trial of chaga alone turned up in our search. Most chaga research is in cells and animals.' : `${list.length} ${list.length === 1 ? 'trial' : 'trials'}${m === 'all' ? '' : ` with ${MNAME[m].toLowerCase()}`}${c === 'all' ? '' : ` on ${CLAIM[c].toLowerCase()}`}`
  return (
    <div className="my-6">
      <div className="rounded-2xl p-4 md:p-6 mb-4" style={card}>
        <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Filter the human trials</h3>
        <div className="grid gap-3 md:grid-cols-2 mb-4">
          <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Mushroom</span><select value={m} onChange={(e) => setM(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Mushroom"><option value="all">All mushrooms</option>{Object.entries(MNAME).map(([k, v]) => (<option key={k} value={k}>{v}</option>))}</select></label>
          <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Claim</span><select value={c} onChange={(e) => setC(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Claim"><option value="all">All claims</option>{Object.entries(CLAIM).map(([k, v]) => (<option key={k} value={k}>{v}</option>))}</select></label>
        </div>
        <div className="rounded-xl p-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }} aria-live="polite">
          <p className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{list.length || m === 'chaga' ? say : 'No trial in our table fits both choices.'}</p>
          {list.length > 0 && <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">{ORDER.map((r) => (<div key={r} style={{ color: 'var(--text-muted)' }}><span className="block text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{list.filter((t) => t.r === r).length}</span>{RESULT[r]}</div>))}</div>}
        </div>
      </div>
      {list.length > 0 && <Table head={['Trial', 'People', 'Amount and length', 'Found', 'Result']}>{list.map((t) => (
        <Row key={t.id}><td className={td}><span className="block" style={strong}>{t.m.length > 2 ? 'Blend' : t.m.map((x) => MNAME[x]).join(' and ')}</span><A href={`https://pubmed.ncbi.nlm.nih.gov/${t.id}/`}>PubMed, {t.y}</A></td><td className={td}><span style={strong}>{t.n ?? 'Number not in summary'}</span><span className="block text-xs">{t.who}</span></td><td className={td}>{t.dose}<span className="block text-xs">{t.len}</span></td><td className={td} style={{ minWidth: 220 }}>{t.found}<span className="block text-xs mt-1">Measured: {t.q.charAt(0).toLowerCase() + t.q.slice(1)}</span></td><td className={td} style={strong}>{RESULT[t.r]}</td></Row>))}</Table>}
    </div>
  )
}

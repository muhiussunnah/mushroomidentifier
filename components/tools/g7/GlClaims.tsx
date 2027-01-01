'use client'

import { useState } from 'react'
import { Panel, Pick } from '@/components/tools/g6/GrowUi'
import { A, Row, Table, td, strong } from '@/components/tools/ui'
import { NW } from './GlNetworkData'

/** The study table, filtered by the claim a study speaks to and by how the evidence was gathered. */
export default function GlClaims() {
  const [c, setC] = useState('all'); const [l, setL] = useState('all')
  const list = NW.rows.filter((r) => (c === 'all' || r.c.includes(c)) && (l === 'all' || r.lvl === l))
  const n = (lvl: string) => list.filter((r) => r.lvl === lvl).length
  return (
    <div className="my-6">
      <Panel title="Check a claim against the studies">
        <div className="grid gap-3 sm:grid-cols-2 mb-4">
          <Pick label="Claim" value={c} set={setC} opts={[['all', 'All four claims'], ...Object.entries(NW.claims).map(([k, v]) => [k, v[0]] as [string, string])]} />
          <Pick label="Kind of evidence" value={l} set={setL} opts={[['all', 'All kinds'], ...Object.entries(NW.levels)]} />
        </div>
        <div className="rounded-xl p-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }} aria-live="polite">
          <p className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{list.length ? `${list.length} of ${NW.rows.length} papers: ${n('field')} from forests, ${n('lab')} from pots or a lab, ${n('review')} reviews or replies` : 'No paper in our table fits both choices.'}</p>
          {c !== 'all' && <p className="text-sm" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>Where it stands:</strong> {NW.claims[c][1]}</p>}
        </div>
      </Panel>
      {list.length > 0 && <Table head={['Paper', 'Where', 'What was done', 'What it found', 'Evidence']}>{list.map((r) => (
        <Row key={r.id}><td className={td} style={{ minWidth: 130 }}><span className="block" style={strong}>{r.who}</span><A href={r.u}>{r.j}, {r.y}</A></td><td className={td} style={{ minWidth: 140 }}>{r.where}</td><td className={td} style={{ minWidth: 150 }}>{r.did}</td><td className={td} style={{ minWidth: 240 }}>{r.found}</td><td className={td} style={strong}>{NW.levels[r.lvl]}</td></Row>))}</Table>}
    </div>
  )
}

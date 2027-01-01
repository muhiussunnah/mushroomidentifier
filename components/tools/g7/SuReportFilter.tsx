'use client'

import { useState } from 'react'
import { Box, Pick, Tile, Note } from '@/components/tools/g6/KUi'
import { Table, Row, td, strong } from '@/components/tools/ui'

export type Report = { id: string; date: string; p: string; others: number; mix: boolean; r: string[]; g: string[]; hosp: boolean; life: boolean; dis: boolean; death: boolean; er: boolean; age: number | null; sex: string | null }
const OUT: [keyof Report, string][] = [['death', 'Death'], ['life', 'Life-threatening'], ['hosp', 'Hospital stay'], ['dis', 'Disability'], ['er', 'Emergency room']]
const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

/** FDA reports that list a lion's mane product as the suspected product, filtered by the kind of reaction and by what else was taken. */
export default function SuReportFilter({ rows, groups }: { rows: Report[]; groups: [string, number][] }) {
  const [g, setG] = useState('all'); const [who, setWho] = useState('all')
  const list = rows.filter((r) => (g === 'all' || (g === 'other' ? r.g.length === 0 : r.g.includes(g))) && (who === 'all' || (who === 'alone' ? r.others === 0 && !r.mix : who === 'mix' ? r.mix : r.others > 0)))
  const n = list.length
  return (
    <div className="my-6">
      <Box title="Filter the FDA reports">
        <div className="grid gap-3 sm:grid-cols-2">
          <Pick label="Kind of reaction" value={g} onChange={setG} opts={[{ k: 'all', l: 'Any reaction' }, ...groups.filter((x) => x[1] > 0).map(([k, c]) => ({ k, l: `${k} (${c})` })), { k: 'other', l: 'Not in any group' }]} />
          <Pick label="What was taken" value={who} onChange={setWho} opts={[{ k: 'all', l: 'Any report' }, { k: 'alone', l: "A lion's mane product and nothing else" }, { k: 'mix', l: 'A blend with other ingredients' }, { k: 'more', l: 'Other products listed too' }]} />
        </div>
        <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mt-4" aria-live="polite">
          <Tile big={String(n)} small={`of ${rows.length} reports fit`} />
          <Tile big={String(list.filter((r) => r.hosp).length)} small="mention a hospital stay" />
          <Tile big={String(list.filter((r) => r.life).length)} small="marked life-threatening" />
          <Tile big={String(list.filter((r) => r.others === 0).length)} small="list no other product" />
        </div>
        <Note>A report is what someone told the FDA. The agency says there is no certainty that a suspected product caused a reaction, and that the reports cannot be used to estimate risk.</Note>
      </Box>
      {n > 0 ? <Table head={['Received', 'Kind of product', 'What was reported', 'Outcome marked']}>{list.map((r) => (
        <Row key={r.id}><td className={`${td} whitespace-nowrap`}>{day(r.date)}<span className="block text-xs">{r.id}</span></td><td className={td} style={{ minWidth: 170 }}><span style={strong}>{r.p}</span>{r.others ? <span className="block text-xs">plus {r.others} other {r.others === 1 ? 'product' : 'products'}</span> : null}{r.age ? <span className="block text-xs">{r.sex === 'F' ? 'Woman' : r.sex === 'M' ? 'Man' : 'Person'}, {r.age}</span> : null}</td><td className={td} style={{ minWidth: 220 }}>{r.r.join(', ')}</td><td className={td} style={{ minWidth: 120 }}>{OUT.filter(([k]) => r[k]).map(([, l]) => l).join(', ') || '-'}</td></Row>))}</Table> : <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No report fits both choices.</p>}
    </div>
  )
}

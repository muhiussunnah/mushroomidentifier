'use client'

import { useState } from 'react'
import { LABELS, AMT_TEXT, type Amt } from './DrCoffeeLabels'
import { Box, Pick } from '@/components/tools/g6/KUi'
import { Table, Row, A, td, strong } from '@/components/tools/ui'
const shortDate = (iso: string) => new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

const AMTS: { k: string; l: string }[] = [{ k: 'all', l: 'Any' }, { k: 'each', l: AMT_TEXT.each }, { k: 'total', l: AMT_TEXT.total }, { k: 'none', l: AMT_TEXT.none }]
const PARTS = [{ k: 'all', l: 'Any' }, { k: 'Fruiting body', l: 'Fruiting body' }, { k: 'Mycelium or both', l: 'Mycelium, or mycelium and fruiting body' }, { k: 'Not stated', l: 'Not stated' }]
const MUSH = ['all', ...Array.from(new Set(LABELS.flatMap((x) => x.mush))).sort()]

/** The label table, filtered by what the label discloses, the part of the mushroom and the mushroom named. */
export default function DrLabelFilter() {
  const [a, setA] = useState('all'); const [p, setP] = useState('all'); const [m, setM] = useState('all')
  const list = LABELS.filter((x) => (a === 'all' || x.amt === (a as Amt)) && (p === 'all' || x.part === p) && (m === 'all' || x.mush.includes(m)))
  return (
    <div className="my-6">
      <Box title="Filter the labels">
        <div className="grid gap-3 sm:grid-cols-3">
          <Pick label="Mushroom amount on the label" value={a} onChange={setA} opts={AMTS} />
          <Pick label="Part of the mushroom" value={p} onChange={setP} opts={PARTS} />
          <Pick label="Mushroom named" value={m} onChange={setM} opts={MUSH.map((x) => ({ k: x, l: x === 'all' ? 'Any' : x }))} />
        </div>
        <p className="text-sm mt-3 font-semibold" style={{ color: 'var(--text-primary)' }} aria-live="polite">{list.length} of {LABELS.length} labels fit.</p>
      </Box>
      {list.length > 0 && <Table head={['Coffee', 'Type', 'Mushrooms named', 'Part used', 'Mushroom amount', 'Caffeine', 'Also in the scoop', 'Source']}>{list.map((x) => (
        <Row key={x.id} mark={x.amt === 'each'}>
          <td className={td} style={{ minWidth: 130 }}><span style={strong}>{x.brand}</span><span className="block text-xs">{x.name}</span></td>
          <td className={td}>{x.fmt}</td>
          <td className={td} style={{ minWidth: 150 }}>{x.mush.length > 4 ? `${x.mush.length}: ` : ''}{x.mush.join(', ')}</td>
          <td className={td}>{x.part}</td>
          <td className={td} style={{ minWidth: 170 }}><span style={x.amt === 'each' ? strong : {}}>{x.amtText}</span>{x.share ? <span className="block text-xs">{Math.round(x.share * 100)}% of the scoop</span> : null}</td>
          <td className={`${td} whitespace-nowrap`}>{x.caf ? `${x.caf} mg` : 'Not stated'}</td>
          <td className={td} style={{ minWidth: 160 }}>{x.extra}</td>
          <td className={td}><A href={x.u}>{x.src}</A><span className="block text-xs whitespace-nowrap">read {shortDate(x.d)}</span></td>
        </Row>))}</Table>}
    </div>
  )
}

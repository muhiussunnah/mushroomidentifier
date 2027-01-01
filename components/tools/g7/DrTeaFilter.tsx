'use client'

import { useState } from 'react'
import { HUB } from './DrTeaData'
import { Box, Pick } from '@/components/tools/g6/KUi'
import { Table, Row, A, td, strong } from '@/components/tools/ui'

type Count = { trials: number; hot: number }
const WATER = [{ k: 'all', l: 'Any' }, { k: 'Yes', l: 'Yes, hot water extracts it' }, { k: 'No', l: 'No' }, { k: 'Partly', l: 'Partly' }, { k: 'Not measured', l: 'Not measured' }]

/** Compounds by mushroom and whether hot water carries them, filtered by mushroom and by solubility. `counts` are the PubMed clinical-trial counts. */
export default function DrTeaFilter({ counts }: { counts: Record<string, Count> }) {
  const [m, setM] = useState('all'); const [w, setW] = useState('all')
  const rows = HUB.filter((h) => m === 'all' || h.key === m).flatMap((h) => h.comps.filter((c) => w === 'all' || c.water === w).map((c) => ({ h, c })))
  const one = HUB.find((h) => h.key === m)
  return (
    <div className="my-6">
      <Box title="Which compounds reach the cup?">
        <div className="grid gap-3 sm:grid-cols-2">
          <Pick label="Mushroom" value={m} onChange={setM} opts={[{ k: 'all', l: 'All seven' }, ...HUB.map((h) => ({ k: h.key, l: h.name }))]} />
          <Pick label="Does hot water extract it?" value={w} onChange={setW} opts={WATER} />
        </div>
        <div className="rounded-xl p-3 mt-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }} aria-live="polite">
          <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>{rows.length} {rows.length === 1 ? 'compound group fits' : 'compound groups fit'}.</p>
          {one && <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>{one.name} in people:</strong> {one.human} PubMed lists {counts[one.key].trials} clinical-trial records for it, and {counts[one.key].hot} of them name a hot-water product or tea.</p>}
        </div>
      </Box>
      {rows.length > 0 && <Table head={['Mushroom', 'Compound', 'In hot water?', 'What the source found', 'Source']}>{rows.map(({ h, c }) => (
        <Row key={h.key + c.name} mark={c.water === 'Yes'}><td className={td} style={strong}>{h.name}</td><td className={td} style={{ minWidth: 150 }}>{c.name}</td><td className={td} style={strong}>{c.water}</td><td className={td} style={{ minWidth: 240 }}>{c.note}</td><td className={td}><A href={c.u}>{c.s}</A></td></Row>))}</Table>}
    </div>
  )
}

'use client'

import { useState } from 'react'
import { TT_STUDIES } from './DrTeaData'
import { Box, Pick, Num, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'
import { Table, Row, A, td, strong } from '@/components/tools/ui'

const KINDS = [{ k: 'all', l: 'Any product' }, { k: 'PSK', l: 'PSK (Krestin), hot-water extract of mycelium' }, { k: 'PSP', l: 'PSP, extract made in China' }, { k: 'Mycelium powder', l: 'Dried mycelium powder' }, { k: 'tea', l: 'Home tea from wild brackets' }]
const PSK_G = 3

/** The human studies of turkey tail products, filtered by what was actually given, with a reminder of what a home brew is not. */
export default function DrStudyFilter() {
  const [k, setK] = useState('all'); const [g, setG] = useState('5')
  const list = TT_STUDIES.filter((s) => k === 'all' || s.kind === k); const grams = pos(g)
  return (
    <div className="my-6">
      <Box title="What did the turkey tail studies use?">
        <div className="grid gap-3 sm:grid-cols-2">
          <Pick label="Product given" value={k} onChange={setK} opts={KINDS} />
          <Num label="Dried turkey tail you brew a day, grams" value={g} onChange={setG} />
        </div>
        <div className="rounded-xl p-3 mt-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }} aria-live="polite">
          <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>{k === 'tea' ? 'No human study of home-brewed turkey tail tea turned up in our search.' : `${list.length} of ${TT_STUDIES.length} study rows fit.`}</p>
          {grams > 0 && <Line><Em>{fx(grams, 1)} g of dried bracket is not {fx(grams, 1)} g of PSK.</Em> The trials gave {PSK_G} g a day of a purified extract made from cultured mycelium. Your tea holds only what a short simmer draws out of the wild mushroom, and no paper we found measures how much that is.</Line>}
        </div>
      </Box>
      {k !== 'tea' && list.length > 0 && <Table head={['Product', 'How it is made', 'Amount', 'Who was studied', 'Size', 'What was found', 'Source']}>{list.map((s) => (
        <Row key={s.id}><td className={td} style={{ ...strong, minWidth: 130 }}>{s.product}</td><td className={td} style={{ minWidth: 150 }}>{s.made}</td><td className={td} style={{ minWidth: 120 }}>{s.dose}</td><td className={td} style={{ minWidth: 140 }}>{s.who}</td><td className={td} style={{ minWidth: 120 }}>{s.n}</td><td className={td} style={{ minWidth: 220 }}>{s.found}</td><td className={td}><A href={s.u}>{s.s}</A></td></Row>))}</Table>}
    </div>
  )
}

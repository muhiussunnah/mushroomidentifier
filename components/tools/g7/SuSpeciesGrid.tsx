'use client'

import { useState } from 'react'
import { Box, Pick, Note } from '@/components/tools/g6/KUi'
import { Table, Row, A, td, strong } from '@/components/tools/ui'

export type Sp = { k: string; name: string; latin: string; all: number; trials: number; rct: number; ct: number; ctDone: number; ctResults: number; labels: number; onMarket: number; urlTrials: string; ctUrl: string }
const SORT = [
  { k: 'trials', l: 'Papers tagged as a human trial' }, { k: 'rct', l: 'Randomized trials' }, { k: 'ct', l: 'Registered studies' }, { k: 'all', l: 'All papers' }, { k: 'onMarket', l: 'Products on the market' }, { k: 'per', l: 'Products per published trial' },
]
const SHOW = [{ k: 'all', l: 'All 15 mushrooms' }, { k: 'ten', l: '10 or more human trials' }, { k: 'few', l: 'Fewer than 10 human trials' }, { k: 'none', l: 'No human trial on PubMed' }]
const f = (n: number) => n.toLocaleString('en-US')
const per = (s: Sp) => (s.trials ? s.onMarket / s.trials : Infinity)

/** The 15 mushrooms side by side: research counts and label counts, sortable. */
export default function SuSpeciesGrid({ rows }: { rows: Sp[] }) {
  const [by, setBy] = useState('trials'); const [show, setShow] = useState('all')
  const val = (s: Sp) => (by === 'per' ? per(s) : (s[by as keyof Sp] as number))
  const list = rows.filter((s) => show === 'all' || (show === 'ten' ? s.trials >= 10 : show === 'few' ? s.trials > 0 && s.trials < 10 : s.trials === 0)).sort((a, b) => val(b) - val(a) || b.all - a.all)
  const first = list[0]
  return (
    <div className="my-6">
      <Box title="Compare functional mushrooms by evidence">
        <div className="grid gap-3 sm:grid-cols-2">
          <Pick label="Sort by" value={by} onChange={setBy} opts={SORT} />
          <Pick label="Show" value={show} onChange={setShow} opts={SHOW} />
        </div>
        <p className="text-sm mt-3" style={{ color: 'var(--text-muted)' }} aria-live="polite">{list.length ? <><strong style={{ color: 'var(--text-primary)' }}>{first.name}</strong> is first of {list.length}: {f(first.trials)} trial {first.trials === 1 ? 'paper' : 'papers'}, {f(first.ct)} registered {first.ct === 1 ? 'study' : 'studies'} and {f(first.onMarket)} products on the market.</> : 'No mushroom fits.'}</p>
        <Note>A trial count shows how much a mushroom has been tested in people. It does not show that the trials found a benefit.</Note>
      </Box>
      {list.length > 0 && <Table head={['Mushroom', 'All papers', 'Human trials', 'Randomized', 'Registered studies', 'Products on the market', 'Products per trial']}>{list.map((s) => (
        <Row key={s.k}><td className={td} style={{ minWidth: 140 }}><span className="block" style={strong}>{s.name}</span><span className="text-xs italic">{s.latin}</span></td><td className={td}>{f(s.all)}</td><td className={td} style={strong}><A href={s.urlTrials}>{f(s.trials)}</A></td><td className={td}>{f(s.rct)}</td><td className={td}><A href={s.ctUrl}>{f(s.ct)}</A><span className="block text-xs">{s.ctDone} completed</span></td><td className={td}>{f(s.onMarket)}<span className="block text-xs">{f(s.labels)} labels ever</span></td><td className={td}>{s.trials ? f(Math.round(per(s))) : 'No trial'}</td></Row>))}</Table>}
    </div>
  )
}

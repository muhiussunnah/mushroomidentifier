'use client'

import { useState } from 'react'
import { Box, Pick, Note } from '@/components/tools/g6/KUi'
import { RAW_ROWS, type How, type RawRow } from './KsRawData'

const HOW = [{ k: 'raw', l: 'Raw, for example in a salad' }, { k: 'light', l: 'Lightly cooked, still firm or cool inside' }, { k: 'cooked', l: 'Cooked through, hot in the middle' }]
const HEAD: Record<string, string> = { ok: 'Fine by the sources we read', care: 'Not advised as is', no: 'Do not eat it this way' }
const STYLE: Record<string, React.CSSProperties> = {
  ok: { border: '1px solid var(--border-hover)', background: 'var(--accent-bg)', color: 'var(--text-primary)' },
  care: { border: '2px solid #8a5a00', background: 'var(--bg-secondary)', color: 'var(--text-primary)' },
  no: { border: '2px solid #b42318', background: 'var(--bg-secondary)', color: 'var(--text-primary)' },
}

/** Mushroom type and how it is served in; what the published sources say about eating it that way out. Text and links come from KsRawData. */
export default function KsRawCheck() {
  const [type, setType] = useState('agaricus'); const [how, setHow] = useState<string>('raw')
  const r = RAW_ROWS.find((x) => x.k === type) as RawRow; const v = r.by[how as How]
  return (
    <Box title="Can I eat this mushroom raw?">
      <div className="grid gap-3 sm:grid-cols-2 mb-4">
        <Pick label="Mushroom" value={type} onChange={setType} opts={RAW_ROWS} />
        <Pick label="How it will be eaten" value={how} onChange={setHow} opts={HOW} />
      </div>
      <div className="rounded-xl p-4" style={STYLE[v.m]} aria-live="polite">
        <div className="font-playfair text-xl font-bold mb-1">{HEAD[v.m]}</div>
        <p className="text-sm">{v.t}</p>
        <p className="text-sm mt-2">Sources: {r.src.map((s, i) => (<span key={s.u}>{i ? ', ' : ''}<a href={s.u} target="_blank" rel="noopener nofollow" className="font-bold underline">{s.t}</a></span>))}</p>
      </div>
      <Note>The picker repeats published findings for store-bought or expertly identified mushrooms. It cannot tell you that a mushroom you found is edible, and it is not medical advice.</Note>
    </Box>
  )
}

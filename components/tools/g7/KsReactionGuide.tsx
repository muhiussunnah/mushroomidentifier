'use client'

import { useState } from 'react'
import { Box, Pick, Note } from '@/components/tools/g6/KUi'
import { PATTERNS, type Pattern } from './KsAllergyData'

const red: React.CSSProperties = { border: '2px solid #b42318', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }
const calm: React.CSSProperties = { border: '1px solid var(--border-hover)', background: 'var(--accent-bg)', color: 'var(--text-primary)' }

/** Picks one described reaction pattern and shows what the published sources call it. An explainer, not a diagnosis. */
export default function KsReactionGuide() {
  const [k, setK] = useState('fast')
  const p = PATTERNS.find((x) => x.k === k) as Pattern
  return (
    <Box title="Which kind of reaction does this sound like?">
      <div className="mb-4"><Pick label="What happened" value={k} onChange={setK} opts={PATTERNS} /></div>
      <div className="rounded-xl p-4" style={p.urgent ? red : calm} aria-live="polite">
        <div className="font-playfair text-xl font-bold mb-1">{p.head}</div>
        <p className="text-sm">{p.t}</p>
        {k === 'fast' && <p className="text-sm mt-2 font-bold">Trouble breathing, a swollen throat or faintness is an emergency. Use epinephrine if it has been prescribed and call 911.</p>}
        <p className="text-sm mt-2">Sources: {p.src.map((s, i) => (<span key={s.u + s.t}>{i ? ', ' : ''}<a href={s.u} target="_blank" rel="noopener nofollow" className="font-bold underline">{s.t}</a></span>))}</p>
      </div>
      <Note>This explainer matches a description to what published sources call it. It cannot diagnose you. Only an allergist can confirm or rule out a mushroom allergy, with a history and testing.</Note>
    </Box>
  )
}

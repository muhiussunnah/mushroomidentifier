'use client'

import { useState } from 'react'
import { Box, Pick, Note } from '@/components/tools/g6/KUi'
import { SOURCES, method, type SrcKey } from './MfCleanData'

const FORM = [{ k: 'fresh', l: 'Fresh morels' }, { k: 'dried', l: 'Dried morels' }]
const STATE = [
  { k: 'clean', l: 'Clean and dry, little dirt' },
  { k: 'dirt', l: 'Gritty or sandy, dirt in the pits' },
  { k: 'bugs', l: 'Insects or slugs inside' },
  { k: 'soft', l: 'Soft, slimy, bruised or smelly' },
  { k: 'flood', l: 'Picked where floodwater stood' },
]
const PLAN_FRESH = [{ k: 'today', l: 'Cooking today' }, { k: 'fridge', l: 'Keeping in the fridge' }, { k: 'freeze', l: 'Freezing' }, { k: 'dry', l: 'Drying' }]
const PLAN_DRIED = [{ k: 'today', l: 'Cooking today' }, { k: 'store', l: 'Storing' }]
const TONE: Record<string, React.CSSProperties> = {
  ok: { border: '1px solid var(--border-hover)', background: 'var(--accent-bg)', color: 'var(--text-primary)' },
  care: { border: '2px solid #8a5a00', background: 'var(--bg-secondary)', color: 'var(--text-primary)' },
  stop: { border: '2px solid #b42318', background: 'var(--bg-secondary)', color: 'var(--text-primary)' },
}

const Tags = ({ src }: { src: SrcKey[] }) => (
  <span className="block text-xs mt-1" style={{ color: 'var(--text-faint)' }}>
    Source: {src.map((k, i) => (<span key={k}>{i > 0 ? ', ' : ''}<a href={SOURCES[k].url} target="_blank" rel="noopener nofollow" className="underline">{SOURCES[k].short}</a></span>))}
  </span>
)

/** Three choices in, one sourced method out: steps, how long it keeps, and the cooking rule. */
export default function MfCleanPicker() {
  const [form, setForm] = useState('fresh'); const [state, setState] = useState('bugs'); const [plan, setPlan] = useState('today')
  const dried = form === 'dried'
  const plans = dried ? PLAN_DRIED : PLAN_FRESH
  const planOk = plans.some((x) => x.k === plan) ? plan : 'today'
  const a = method({ form, state, plan: planOk })
  return (
    <Box title="Morel cleaning and storage picker">
      <div className={`grid gap-3 mb-4 ${dried ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
        <Pick label="What you have" value={form} onChange={setForm} opts={FORM} />
        {!dried && <Pick label="How they look" value={state} onChange={setState} opts={STATE} />}
        <Pick label="Your plan" value={planOk} onChange={setPlan} opts={plans} />
      </div>
      <div className="rounded-xl p-4" style={TONE[a.tone]} aria-live="polite">
        <div className="font-playfair text-xl font-bold mb-2">{a.head}</div>
        <ol className="space-y-3 text-sm list-decimal pl-5">
          {a.steps.map((s) => (<li key={s.t}>{s.t}<Tags src={s.src} /></li>))}
        </ol>
        <p className="text-sm mt-4"><strong>How long it keeps:</strong> {a.keeps}</p>
        {a.cook && <p className="text-sm mt-2"><strong>Then cook them all the way through.</strong> FDA says proper cooking can lower the risk of illness but is no guarantee. Alaska Extension gives 10 to 15 minutes of slow sauteing until fully cooked and tender. No source here supports eating morels raw.</p>}
      </div>
      <Note>The picker repeats what the linked sources publish and shows both sides where they differ. It cannot tell you that a mushroom is a true morel.</Note>
    </Box>
  )
}

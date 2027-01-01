'use client'

import { useState } from 'react'
import { Box, Pick, Num, Note } from '@/components/tools/g6/KUi'
import { pos } from '@/components/tools/g6/kmath'
import { SEE, SMELL, STORE, STATE, moldVerdict } from './KsMoldData'

const STYLE: Record<string, React.CSSProperties> = {
  toss: { border: '2px solid #b42318', background: 'var(--bg-secondary)', color: 'var(--text-primary)' },
  care: { border: '2px solid #8a5a00', background: 'var(--bg-secondary)', color: 'var(--text-primary)' },
  keep: { border: '1px solid var(--border-hover)', background: 'var(--accent-bg)', color: 'var(--text-primary)' },
}

/** What you see and smell, how old and how stored in; toss, check or keep out, with each reason and its source. Rules live in KsMoldData.moldVerdict. */
export default function KsMoldCheck() {
  const [see, setSee] = useState('white'); const [smell, setSmell] = useState('earthy'); const [store, setStore] = useState('fridge'); const [state, setState] = useState('raw'); const [days, setDays] = useState('5')
  const v = moldVerdict({ see, smell, store, state, days: Math.round(pos(days)) })
  return (
    <Box title="Moldy, slimy or fine? Check your mushrooms">
      <div className="grid gap-3 sm:grid-cols-2 mb-3">
        <Pick label="What you see" value={see} onChange={setSee} opts={SEE} />
        <Pick label="What you smell" value={smell} onChange={setSmell} opts={SMELL} />
      </div>
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 mb-4">
        <Pick label="Raw or cooked" value={state} onChange={setState} opts={STATE} />
        <Num label={state === 'cooked' ? 'Days since cooking' : 'Days since you bought them'} value={days} onChange={setDays} step="1" />
        {state === 'raw' && <div className="col-span-2 sm:col-span-1"><Pick label="How stored" value={store} onChange={setStore} opts={STORE} /></div>}
      </div>
      <div className="rounded-xl p-4" style={STYLE[v.level]} aria-live="polite">
        <div className="font-playfair text-xl font-bold mb-1">{v.head}</div>
        {v.reasons.length ? <ul className="text-sm space-y-2">{v.reasons.map((r) => (<li key={r.t}>{r.t} <a href={r.u} target="_blank" rel="noopener nofollow" className="font-bold underline">{r.who}</a></li>))}</ul>
          : <p className="text-sm">Nothing you entered is a spoilage sign in the sources we read. Cook them within the usual fridge time of about 5 to 7 days.</p>}
        {v.level !== 'toss' && <p className="text-sm mt-2">FDA reminds shoppers that food can make you sick even when it does not look, smell or taste spoiled, so this check cannot clear a mushroom. It can only catch the visible signs.</p>}
        {(see === 'color' || see === 'white') && <p className="text-sm mt-2">Do not sniff moldy food to test it, says NC State Extension.</p>}
      </div>
      <Note>For store-bought mushrooms only. The checker applies published food safety rules to what you enter. It cannot see your food and is not a guarantee.</Note>
    </Box>
  )
}

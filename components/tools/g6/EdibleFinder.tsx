'use client'

import { useState } from 'react'
import { Box, Pick, Note } from './KUi'
import { TASTES, USES, MON, type Taste, type Use } from './edible'

export type Card = { k: string; name: string; latin: string; from: string; taste: Taste[]; flavor: string; texture: string; use: Use[]; months: number[]; season: string; price: string; href: string; look: string; by: string; u: string }

/** Filter 34 edible mushrooms by taste, use, origin and month. */
export default function EdibleFinder({ cards }: { cards: Card[] }) {
  const [t, setT] = useState(''); const [u, setU] = useState(''); const [f, setF] = useState(''); const [mo, setMo] = useState(''); const [all, setAll] = useState(false)
  const hit = cards.filter((c) => (!t || c.taste.includes(t as Taste)) && (!u || c.use.includes(u as Use)) && (!f || c.from === f || c.from === 'both') && (!mo || c.from === 'farmed' || c.from === 'both' || c.months.includes(Number(mo))))
  const show = all ? hit : hit.slice(0, 6); const any = [{ k: '', l: 'Any' }]
  return (
    <Box title="Find an edible mushroom">
      <div className="grid gap-3 sm:grid-cols-2 mb-4">
        <Pick label="Taste" value={t} onChange={setT} opts={[...any, ...TASTES]} />
        <Pick label="Use" value={u} onChange={setU} opts={[...any, ...USES]} />
        <Pick label="Where from" value={f} onChange={setF} opts={[{ k: '', l: 'Store or wild' }, { k: 'farmed', l: 'Farmed, from a store' }, { k: 'wild', l: 'Gathered wild' }]} />
        <Pick label="Month" value={mo} onChange={setMo} opts={[...any, ...MON.map((l, i) => ({ k: String(i), l }))]} />
      </div>
      <p className="text-sm font-semibold mb-3" aria-live="polite" style={{ color: 'var(--text-primary)' }}>{hit.length ? `${hit.length} of ${cards.length} fit${show.length < hit.length ? `, showing ${show.length}` : ''}.` : 'Nothing fits all four. Set one filter back to Any.'}</p>
      <div className="grid gap-3 sm:grid-cols-2">{show.map((c) => (
        <div key={c.k} className="rounded-xl p-4 text-sm" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
          <div className="font-playfair text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{c.href ? <a href={c.href} className="underline underline-offset-2" style={{ color: 'var(--accent)' }}>{c.name}</a> : c.name}</div>
          <div className="italic text-xs mb-1">{c.latin}</div>
          <p>{c.flavor}. {c.texture}.</p>
          <p className="mt-1">{c.from === 'farmed' ? 'Farmed, sold all year.' : `${c.from === 'both' ? 'Farmed all year. Wild' : 'Wild'}${c.season ? ` mostly ${c.season}.` : ', no clear season in the records.'}`}{c.price ? ` ${c.price}.` : ''}</p>
          {c.from !== 'farmed' && <p className="mt-2 rounded-lg p-2" style={{ border: '1px solid #b42318', color: 'var(--text-primary)' }}>Wild: {c.look || 'have an expert confirm it before you cook it.'}</p>}
        </div>))}</div>
      {hit.length > 6 && <button type="button" onClick={() => setAll(!all)} className="mt-4 px-4 py-2 rounded-lg text-sm font-semibold" style={{ border: '1px solid var(--border-hover)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>{all ? 'Show fewer' : `Show all ${hit.length}`}</button>}
      <Note>This finder is for cooking ideas. It cannot identify a mushroom you found.</Note>
    </Box>
  )
}

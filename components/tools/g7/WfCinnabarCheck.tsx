'use client'

import { useState } from 'react'
import { Box, Pick, Choice, Note, Tag, STATES, RED, AMBER, num } from './WfUi'

/* Features read on January 1, 2027.
   Cinnabar chanterelle and jack-o'-lantern: Missouri Dept. of Conservation field guide (cap width 1/4 to 1 1/2 in against 2 to 8 in).
   False chanterelle, waxcaps: Wikipedia (Hygrophoropsis aurantiaca, Hygrocybe cantharellus, H. miniata, H. coccinea). Scarlet cup: the Missouri cinnabar page. */
type Row = { k: string; name: string; latin: string; size: string[]; under: string[]; grows: string[]; status: string; tone: 'ok' | 'bad' | 'warn'; tell: string }
const ROWS: Row[] = [
  { k: 'cinnabar', name: 'Cinnabar chanterelle', latin: 'Cantharellus cinnabarinus', size: ['small'], under: ['ridges'], grows: ['soil'], status: 'Eaten by foragers', tone: 'ok', tell: 'Cap 1/4 to 1 1/2 inches, red-orange fading to pink. Thick-edged ridges that fork and run down the stem. In moss, leaves and grass, often under oaks.' },
  { k: 'jack', name: "Jack-o'-lantern", latin: 'Omphalotus illudens', size: ['mid', 'big'], under: ['gills'], grows: ['wood'], status: 'Poisonous', tone: 'bad', tell: 'Cap 2 to 8 inches, orange to yellowish orange. Narrow, crowded, sharp-edged gills that do not fork. In clusters on stumps, tree bases or buried wood.' },
  { k: 'false', name: 'False chanterelle', latin: 'Hygrophoropsis aurantiaca', size: ['small', 'mid'], under: ['gills'], grows: ['soil', 'wood'], status: 'Not recommended', tone: 'warn', tell: 'Cap up to 3 inches, yellow-orange and felt-like. Thin, crowded, forked gills, soft flesh and a brown stem base. In woods and on wood chips.' },
  { k: 'waxcap', name: 'Red and orange waxcaps', latin: 'Hygrocybe cantharellus, H. miniata, H. coccinea', size: ['small'], under: ['waxy'], grows: ['soil'], status: 'Not a chanterelle', tone: 'warn', tell: 'Caps from 1/4 to 2 inches, scarlet to orange, on thin stems. True gills that are thick and widely spaced, not forked ridges.' },
  { k: 'cup', name: 'Scarlet cup', latin: 'Sarcoscypha species', size: ['small'], under: ['none'], grows: ['twigs'], status: 'Not a chanterelle', tone: 'warn', tell: 'A red cup with no ridges and no real stem, on dead branches and twigs, mostly in spring.' },
]
const TONE = { ok: undefined, bad: RED, warn: AMBER }

/** Four answers in, the red or orange mushroom that fits. `counts[state][k]` is confirmed records. */
export default function WfCinnabarCheck({ counts, start }: { counts: Record<string, Record<string, number>>; start: string }) {
  const [st, setSt] = useState(start); const [size, setSize] = useState('small'); const [under, setUnder] = useState('ridges'); const [grows, setGrows] = useState('soil')
  const here = counts[st] ?? {}
  const rows = ROWS.map((r) => ({ r, ok: [r.size.includes(size), r.under.includes(under), r.grows.includes(grows)].filter(Boolean).length, n: here[r.k] ?? 0 })).sort((a, b) => b.ok - a.ok || b.n - a.n)
  const top = rows[0]
  return (
    <Box title="Cinnabar chanterelle or a look-alike?">
      <div className="grid gap-4 mb-4">
        <Choice label="Cap width" value={size} onChange={setSize} opts={[{ k: 'small', l: 'Under 2 inches' }, { k: 'mid', l: '2 to 4 inches' }, { k: 'big', l: 'Over 4 inches' }]} />
        <Choice label="Under the cap" value={under} onChange={setUnder} opts={[{ k: 'ridges', l: 'Blunt, forked ridges' }, { k: 'gills', l: 'Thin, crowded gills' }, { k: 'waxy', l: 'Thick, widely spaced gills' }, { k: 'none', l: 'Smooth, no stem' }]} />
        <Choice label="Growing" value={grows} onChange={setGrows} opts={[{ k: 'soil', l: 'From soil, one by one' }, { k: 'wood', l: 'Clustered on wood or a tree base' }, { k: 'twigs', l: 'On dead twigs' }]} />
        <Pick label="Your state" value={st} onChange={setSt} opts={STATES.map((s) => ({ k: s, l: s }))} />
      </div>
      <div aria-live="polite">
        <div className="rounded-xl p-4 mb-3" style={{ border: `2px solid ${TONE[top.r.tone] ?? 'var(--accent)'}`, background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
          <div className="font-playfair text-xl font-bold mb-1">{top.ok === 3 ? `Fits best: ${top.r.name}` : top.ok === 2 ? `Closest: ${top.r.name}, but one answer does not fit` : 'No clear fit. Treat it as unknown.'}</div>
          <p className="text-sm">{top.r.tell} {top.n ? `${num(top.n)} confirmed records in ${st}.` : `No confirmed record in ${st}.`}</p>
          {top.r.k === 'cinnabar' && top.ok === 3 && <p className="text-sm mt-2">Three matching features are a reason to look closer, not an identification. Only an expert who has the mushroom in hand can confirm it.</p>}
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {rows.slice(1).map(({ r, ok, n }) => (
            <div key={r.k} className="rounded-xl p-3 text-sm" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
              <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>{r.name} <span className="italic font-normal text-xs">({r.latin})</span></div>
              <div className="flex flex-wrap gap-2 my-1"><Tag color={TONE[r.tone]}>{r.status}</Tag><Tag>Fits {ok} of 3</Tag><Tag>{n ? `${num(n)} in ${st}` : `None in ${st}`}</Tag></div>
              <p>{r.tell}</p>
            </div>
          ))}
        </div>
      </div>
      <Note>The checker compares three features from the Missouri Department of Conservation field guide and Wikipedia. It cannot see your mushroom. Young jack-o&apos;-lanterns can be small, so a small cap alone proves nothing.</Note>
    </Box>
  )
}

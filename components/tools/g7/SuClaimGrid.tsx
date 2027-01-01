'use client'

import { useState } from 'react'
import { Box, Pick, Tile, Note, Line, Em } from '@/components/tools/g6/KUi'
import { A } from '@/components/tools/ui'
import { BEST, LEVEL } from './SuChagaData'

export type Claim = { k: string; name: string; all: number; animal: number; cellOnly: number; trialTagged: number; url: string }

/** Pick a claimed chaga benefit: how many papers mention it, how many of those are animal or cell work, and the best study we found. */
export default function SuClaimGrid({ claims, total }: { claims: Claim[]; total: number }) {
  const [k, setK] = useState(claims[0].k)
  const c = claims.find((x) => x.k === k) ?? claims[0]; const b = BEST.find((x) => x.k === k)
  const rest = c.all - c.animal - c.cellOnly
  return (
    <Box title="Chaga evidence check">
      <Pick label="Claimed benefit" value={k} onChange={setK} opts={claims.map((x) => ({ k: x.k, l: x.name }))} />
      <div aria-live="polite">
        <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mt-4">
          <Tile big={String(c.trialTagged)} small="human trials on PubMed" />
          <Tile big={String(c.animal)} small="papers that mention mice, rats or other animals" />
          <Tile big={String(c.cellOnly)} small="papers on cells only" />
          <Tile big={String(c.all)} small={`of ${total} chaga papers mention this topic`} />
        </div>
        <Line><Em>{c.name}: no human trial.</Em> {rest > 0 ? `The other ${rest} papers are reviews, chemistry or work that names neither animals nor cells. ` : ''}A paper can sit under more than one topic.</Line>
        {b && (
          <div className="rounded-xl p-4 mt-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)', color: 'var(--text-primary)' }}>
            <p className="text-sm font-bold mb-1">Best evidence we found: {LEVEL[b.level].toLowerCase()}</p>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{b.what}. {b.found} <A href={b.u}>{b.s}</A>. {b.size}.</p>
          </div>
        )}
        <p className="text-sm mt-3"><A href={c.url}>Open this search on PubMed</A></p>
      </div>
      <Note>Counts are PubMed records whose title or summary holds the words for each topic. A result in mice or in a dish does not tell you what chaga does in a person.</Note>
    </Box>
  )
}

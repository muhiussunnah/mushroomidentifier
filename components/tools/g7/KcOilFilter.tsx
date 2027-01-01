'use client'

import { useState } from 'react'
import { Box, Pick, Note } from '@/components/tools/g6/KUi'

export type OilRow = { code: string; brand: string; name: string; color: string; cls: string; terms: string[]; base: string[]; species: string; pct: string; ingredients: string; sizes: number; updated: string; url: string }

const COLORS = [{ k: 'all', l: 'Black and white' }, { k: 'white', l: 'White truffle oil' }, { k: 'black', l: 'Black truffle oil' }, { k: 'not stated', l: 'Color not stated' }]
const KINDS = [{ k: 'all', l: 'Any ingredient list' }, { k: 'truffle', l: 'Lists a real truffle' }, { k: 'extract', l: 'Extract or concentrate, no truffle' }, { k: 'flavor', l: 'Aroma or flavoring only' }]
const TAG: Record<string, { l: string; c: string }> = { truffle: { l: 'Lists truffle', c: 'var(--accent)' }, extract: { l: 'Extract only', c: '#8a5a00' }, flavor: { l: 'Flavoring only', c: '#b42318' } }

/** Truffle oil labels, filtered by colour and by what the ingredient list names. Every row links to its label record. */
export default function KcOilFilter({ rows }: { rows: OilRow[] }) {
  const [color, setColor] = useState('all'); const [kind, setKind] = useState('all'); const [all, setAll] = useState(false)
  const hit = rows.filter((r) => (color === 'all' || r.color === color) && (kind === 'all' || r.cls === kind))
  const real = hit.filter((r) => r.cls === 'truffle').length
  const shown = all ? hit : hit.slice(0, 8)
  return (
    <Box title="Truffle oil label checker">
      <div className="grid gap-3 sm:grid-cols-2 mb-4">
        <Pick label="Black or white" value={color} onChange={(v) => { setColor(v); setAll(false) }} opts={COLORS} />
        <Pick label="What the label lists" value={kind} onChange={(v) => { setKind(v); setAll(false) }} opts={KINDS} />
      </div>
      <p className="text-sm mb-4 rounded-xl p-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)', color: 'var(--text-primary)' }} aria-live="polite">
        <strong>{hit.length} {hit.length === 1 ? 'label' : 'labels'}</strong> match. {hit.length ? `${real} of them ${real === 1 ? 'lists' : 'list'} a truffle as an ingredient${hit.length ? ` (${Math.round((real / hit.length) * 100)}%)` : ''}.` : 'Change a filter to see labels.'}
      </p>
      <ul className="space-y-3">
        {shown.map((r) => (
          <li key={r.code} className="rounded-xl p-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{r.brand}</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ border: `1px solid ${TAG[r.cls].c}`, color: TAG[r.cls].c }}>{TAG[r.cls].l}</span>
              <span className="text-xs" style={{ color: 'var(--text-faint)' }}>{r.color === 'not stated' ? 'color not stated' : `${r.color} truffle oil`}</span>
            </div>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}><span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Ingredients:</span> {r.ingredients}.</p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-faint)' }}>
              {r.species ? `Species named: ${r.species}. ` : ''}{r.pct ? `Amount stated: ${r.pct}. ` : ''}Label record updated {r.updated.slice(0, 4)}{r.sizes > 1 ? `, ${r.sizes} bottle sizes` : ''}.{' '}
              <a href={r.url} target="_blank" rel="noopener nofollow" className="underline underline-offset-2" style={{ color: 'var(--accent)' }}>Open Food Facts record</a>
            </p>
          </li>
        ))}
      </ul>
      {hit.length > 8 && (
        <button type="button" onClick={() => setAll(!all)} className="mt-4 px-4 py-3 rounded-lg text-sm font-semibold" style={{ background: 'var(--accent)', color: '#fff', border: 0, minHeight: 44 }}>{all ? 'Show fewer' : `Show all ${hit.length} labels`}</button>
      )}
      <Note>Ingredient lists are shown as the label record prints them. A brand can change its recipe, so read the bottle in your hand before you buy.</Note>
    </Box>
  )
}

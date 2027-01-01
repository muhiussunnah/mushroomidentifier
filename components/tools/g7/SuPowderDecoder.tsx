'use client'

import { useState } from 'react'
import { Box, Pick, Note } from '@/components/tools/g6/KUi'
import { PTERMS } from './SuPowderTerms'

const PANEL = [{ k: 'supp', l: 'Supplement Facts' }, { k: 'food', l: 'Nutrition Facts' }, { k: 'dk', l: 'I cannot tell' }]
const Tick = ({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) => (
  <label className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold cursor-pointer" style={{ minHeight: 44, border: '1px solid var(--border-hover)', background: on ? 'var(--accent-bg)' : 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
    <input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} /> {label}
  </label>
)

/** Tick the words on a jar of mushroom powder: what each means, and how many of the supplement powders in the NIH label database print it. */
export default function SuPowderDecoder({ counts, n }: { counts: Record<string, number>; n: number }) {
  const [panel, setPanel] = useState('supp'); const [on, setOn] = useState<string[]>(['extract'])
  const flip = (k: string, v: boolean) => setOn(v ? [...on, k] : on.filter((x) => x !== k)); const has = (k: string) => on.includes(k)
  const hits = PTERMS.filter((t) => has(t.k))
  const gaps = [!has('fruit') && !has('myc') && !has('grain') && 'the part of the fungus', !has('betaNum') && 'a measured beta-glucan amount'].filter(Boolean) as string[]
  return (
    <Box title="Mushroom powder label decoder">
      <Pick label="Which panel is on the pack" value={panel} onChange={setPanel} opts={PANEL} />
      <p className="text-xs font-bold uppercase tracking-wide mt-4 mb-2" style={{ color: 'var(--text-faint)' }}>Tick the words you see</p>
      <div className="grid gap-2 sm:grid-cols-2">{PTERMS.map((t) => (<Tick key={t.k} label={t.name} on={has(t.k)} onChange={(v) => flip(t.k, v)} />))}</div>
      <div className="mt-4" aria-live="polite">
        <div className="rounded-xl p-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)', color: 'var(--text-primary)' }}>
          <p className="text-sm"><strong>{panel === 'food' ? 'A Nutrition Facts panel means it is sold as a food: a cooking powder.' : panel === 'supp' ? 'A Supplement Facts panel means it is sold as a dietary supplement.' : 'Find the facts panel first. Its title tells you how the product is sold.'}</strong> {panel === 'food' ? 'Read the ingredient list. A plain cooking powder has one ingredient, the mushroom. Salt, yeast extract or flavorings make it a seasoning blend.' : panel === 'supp' ? 'The FDA does not approve supplements before sale, so the label is the only description you get.' : 'Nutrition Facts is for foods, Supplement Facts for dietary supplements.'}</p>
        </div>
        <div className="space-y-2 mt-3">{hits.map((t) => (
          <div key={t.k} className="rounded-xl p-3 text-sm" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{t.name}.</strong> {t.mean} <span style={{ color: 'var(--text-primary)' }}>{counts[t.k]} of {n} supplement powders ({Math.round((100 * counts[t.k]) / n)}%) print it.</span>
            <span className="block text-xs mt-1">Check: {t.check}</span>
          </div>))}</div>
        {panel !== 'food' && <p className="text-sm mt-3" style={{ color: 'var(--text-muted)' }}>{gaps.length ? `Not on this label yet: ${gaps.join(' and ')}.` : 'This label names the part and gives a measured beta-glucan amount. Most do not.'}</p>}
      </div>
      <Note>This explains words. It cannot tell whether a label is true or whether a powder does anything for you.</Note>
    </Box>
  )
}

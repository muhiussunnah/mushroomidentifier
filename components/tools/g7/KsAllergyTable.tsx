'use client'

import { useState } from 'react'
import { Pick } from '@/components/tools/g6/KUi'

export type CaseRow = { id: string; cat: string; sp: string; species: string; reaction: string; route: string; n: string; country: string; year: number; pmid: string | null; read: string; note: string }
const CATS = [{ k: 'all', l: 'All kinds of exposure' }, { k: 'eaten', l: 'Eaten' }, { k: 'inhaled', l: 'Inhaled (spores, dust, mostly at work)' }, { k: 'skin', l: 'Skin contact' }, { k: 'shiitake', l: 'Shiitake dermatitis (not a true allergy)' }]
const SPECIES = [{ k: 'all', l: 'All mushrooms' }, { k: 'agaricus', l: 'White button, cremini, portobello' }, { k: 'shiitake', l: 'Shiitake' }, { k: 'oyster', l: 'Oyster and king oyster' }, { k: 'enoki', l: 'Enoki' }, { k: 'bolete', l: 'Porcini and other boletes' }, { k: 'beech', l: 'Beech (bunashimeji)' }, { k: 'other', l: 'Other and unnamed' }]

/** The published case reports and studies, filtered by mushroom and by how the person was exposed. Rows come from lib/data/g7-ks-allergy.json through the page. */
export default function KsAllergyTable({ rows }: { rows: CaseRow[] }) {
  const [cat, setCat] = useState('all'); const [sp, setSp] = useState('all')
  const list = rows.filter((r) => (cat === 'all' || r.cat === cat) && (sp === 'all' || r.sp === sp))
  return (
    <div className="my-6">
      <div className="grid gap-3 sm:grid-cols-2 mb-3">
        <Pick label="Mushroom" value={sp} onChange={setSp} opts={SPECIES} />
        <Pick label="How the person was exposed" value={cat} onChange={setCat} opts={CATS} />
      </div>
      <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }} aria-live="polite"><strong style={{ color: 'var(--text-primary)' }}>{list.length} of {rows.length} papers</strong> match.</p>
      <div className="rounded-2xl overflow-x-auto" style={{ border: '1px solid var(--border)' }}>
        <table className="w-full text-sm">
          <thead><tr style={{ background: 'var(--bg-card)' }}>{['Mushroom', 'Reaction', 'Exposure', 'Patients', 'Country, year', 'What the paper reports'].map((h) => (<th key={h} className="text-left p-3 font-semibold whitespace-nowrap" style={{ color: 'var(--accent)' }}>{h}</th>))}</tr></thead>
          <tbody>
            {list.map((r) => (
              <tr key={r.id} style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                <td className="p-3 align-top font-semibold" style={{ color: 'var(--text-primary)', minWidth: 120 }}>{r.species}</td>
                <td className="p-3 align-top" style={{ minWidth: 150 }}>{r.reaction}</td>
                <td className="p-3 align-top" style={{ minWidth: 140 }}>{r.route}</td>
                <td className="p-3 align-top whitespace-nowrap">{r.n}</td>
                <td className="p-3 align-top whitespace-nowrap">{r.country}, {r.pmid ? <a href={`https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`} target="_blank" rel="noopener nofollow" className="font-semibold underline" style={{ color: 'var(--accent)' }}>{r.year}</a> : r.year}</td>
                <td className="p-3 align-top" style={{ minWidth: 240 }}>{r.note}</td>
              </tr>
            ))}
            {!list.length && <tr><td className="p-3" colSpan={6} style={{ color: 'var(--text-muted)' }}>No paper in our table matches both filters.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="text-xs mt-2" style={{ color: 'var(--text-faint)' }}>The year links to the PubMed record. A case report shows that a reaction can happen, not how often it does.</p>
    </div>
  )
}

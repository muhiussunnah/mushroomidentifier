'use client'

import { useState } from 'react'
import { A, card, field, labelCls } from '@/components/tools/ui'
import { ABBR, BLM_QUOTE, ECFR, FEDERAL, LAND_LABEL, PARK_LABEL, toneOf, type Club, type Forest, type Land, type Park, type StateRow } from './MfForageData'

type Props = { states: StateRow[]; parks: Park[]; forests: Forest[]; regional: Club[]; read: string; pick: string }

const muted: React.CSSProperties = { color: 'var(--text-muted)' }
const faint: React.CSSProperties = { color: 'var(--text-faint)' }
const head: React.CSSProperties = { color: 'var(--text-primary)' }
const inner: React.CSSProperties = { background: 'var(--bg-secondary)', border: '1px solid var(--border)' }

const Pill = ({ tone, children }: { tone: string; children: React.ReactNode }) => (
  <span className="inline-block px-2 py-1 rounded-md text-xs font-bold" style={{ border: `1px solid ${tone}`, color: tone }}>{children}</span>
)

function LandCard({ x }: { x: Land }) {
  return (
    <li className="rounded-xl p-3" style={inner}>
      <div className="flex flex-wrap items-center gap-2 mb-1">
        <span className="font-bold text-sm" style={head}>{x.land}</span>
        <Pill tone={toneOf(x.st)}>{LAND_LABEL[x.st]}</Pill>
      </div>
      {x.st === 'unchecked' ? (
        <p className="text-sm" style={muted}>We could not open a page of the agency or the state code that states the rule. Ask the agency before you pick.</p>
      ) : (
        <>
          {x.limit && <p className="text-sm" style={muted}><strong style={head}>Limit:</strong> {x.limit}.</p>}
          {x.note && <p className="text-sm" style={muted}>{x.note}</p>}
          {!x.named && !x.note && <p className="text-sm" style={muted}>The rule does not name mushrooms.</p>}
          <p className="text-xs mt-2" style={faint}>&quot;{x.q}&quot; {x.u && x.src ? <A href={x.u}>{x.src}</A> : null}</p>
        </>
      )}
    </li>
  )
}

/** Pick a state: the state-land rules we could verify, the federal rules that apply everywhere, the national parks we read, and the clubs NAMA lists. */
export default function MfForagePicker({ states, parks, forests, regional, read, pick }: Props) {
  const [name, setName] = useState(pick)
  const s = states.find((x) => x.n === name) ?? states[0]
  const ab = ABBR[s.n]
  const myParks = parks.filter((p) => p.s.includes(ab))
  const myForests = forests.filter((f) => f.s.includes(ab))
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card} id="picker">
      <h3 className="font-playfair text-xl font-bold mb-3" style={head}>Foraging rules and clubs in your state</h3>
      <label className="block text-sm mb-4" style={{ maxWidth: 360 }}>
        <span className={labelCls} style={faint}>State</span>
        <select value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={{ ...field, minHeight: 44 }}>
          {states.map((x) => (<option key={x.n} value={x.n}>{x.n}</option>))}
        </select>
      </label>

      <div aria-live="polite">
        <h4 className="font-bold text-base mb-2" style={head}>State land in {s.n}</h4>
        <ul className="space-y-2 mb-5" style={{ listStyle: 'none', padding: 0, margin: '0 0 20px' }}>{s.lands.map((x) => (<LandCard key={x.k} x={x} />))}</ul>

        <h4 className="font-bold text-base mb-2" style={head}>Federal land in {s.n}</h4>
        <ul className="space-y-2" style={{ listStyle: 'none', padding: 0, margin: '0 0 20px' }}>
          <li className="rounded-xl p-3" style={inner}>
            <div className="flex flex-wrap items-center gap-2 mb-1"><span className="font-bold text-sm" style={head}>National forests</span><Pill tone="#8a5a00">Set by each forest</Pill></div>
            <p className="text-sm" style={muted}>{FEDERAL[1].rule} <A href={ECFR.usfs}>{FEDERAL[1].cite}</A></p>
            {myForests.length > 0 ? (
              <ul className="text-sm mt-2 space-y-1" style={{ ...muted, listStyle: 'none', padding: 0 }}>
                {myForests.map((f) => (<li key={f.n}><strong style={head}>{f.n}:</strong> {f.use} Reported by <A href={f.u}>{f.src}</A>, {f.date}.</li>))}
              </ul>
            ) : (
              <p className="text-sm mt-2" style={muted}>No national forest in {s.n} was checked. Call the ranger district for the free amount and any permit.</p>
            )}
          </li>
          <li className="rounded-xl p-3" style={inner}>
            <div className="flex flex-wrap items-center gap-2 mb-1"><span className="font-bold text-sm" style={head}>National parks and other Park Service sites</span><Pill tone="#b42318">Banned unless the park lists it</Pill></div>
            {myParks.length > 0 ? (
              <ul className="text-sm space-y-1" style={{ ...muted, listStyle: 'none', padding: 0 }}>
                {myParks.map((p) => (<li key={p.n}><strong style={head}>{p.n}:</strong> <span style={{ color: toneOf(p.st), fontWeight: 700 }}>{PARK_LABEL[p.st]}</span>{p.limit ? `, ${p.limit}` : ''}. {p.u ? <A href={p.u}>Compendium</A> : null}</li>))}
              </ul>
            ) : (
              <p className="text-sm" style={muted}>We read no park compendium for {s.n}. The default rule applies until a park says otherwise.</p>
            )}
            <p className="text-xs mt-2" style={faint}>Default rule: <A href={ECFR.nps}>36 CFR 2.1</A>. A park that is not on this list was not checked.</p>
          </li>
          <li className="rounded-xl p-3" style={inner}>
            <div className="flex flex-wrap items-center gap-2 mb-1"><span className="font-bold text-sm" style={head}>BLM land</span><Pill tone="var(--accent)">Small amounts for personal use</Pill></div>
            <p className="text-sm" style={muted}>{FEDERAL[2].rule} <A href={ECFR.blm}>{FEDERAL[2].cite}</A></p>
            <p className="text-xs mt-2" style={faint}>&quot;{BLM_QUOTE}&quot; <A href={ECFR.blmPage}>Bureau of Land Management</A></p>
          </li>
          <li className="rounded-xl p-3" style={inner}>
            <div className="flex flex-wrap items-center gap-2 mb-1"><span className="font-bold text-sm" style={head}>National wildlife refuges</span><Pill tone="#b42318">Banned without a special permit</Pill></div>
            <p className="text-sm" style={muted}>{FEDERAL[3].rule} <A href={ECFR.fws}>{FEDERAL[3].cite}</A></p>
          </li>
        </ul>

        <h4 className="font-bold text-base mb-2" style={head}>Mushroom clubs in {s.n}</h4>
        {s.clubs.length > 0 ? (
          <ul className="grid gap-2 sm:grid-cols-2" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {s.clubs.map((c) => (
              <li key={c.n} className="rounded-xl p-3 text-sm" style={inner}>
                <span className="font-bold block" style={head}>{c.n}</span>
                <span style={muted}>{c.w ? <A href={c.w}>Club website</A> : 'Contact details are on the NAMA list'}{c.y ? `. NAMA member since ${c.y}` : ''}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-sm" style={muted}>
            <p className="mb-2">The North American Mycological Association lists no affiliated club under {s.n}. These regional groups are on its list:</p>
            <ul className="space-y-1" style={{ listStyle: 'none', padding: 0 }}>{regional.map((c) => (<li key={c.n}>{c.w ? <A href={c.w}>{c.n}</A> : c.n}</li>))}</ul>
          </div>
        )}
      </div>
      <p className="text-xs mt-4" style={faint}>Rules read on {read}. Each answer shows the words of the rule and links the page we read. &quot;Not checked&quot; means we found no page to read, not that picking is allowed. Rules change, and parks and forests can post local closures, so confirm with the land manager before you pick.</p>
    </div>
  )
}

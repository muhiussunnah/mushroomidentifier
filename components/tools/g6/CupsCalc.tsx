'use client'

import { useState } from 'react'
import { COFFEES, AMOUNTS } from './lionsCoffee'

const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
const LIMIT = 400
const num = (x: string) => { const v = Number(x.replace(',', '.')); return Number.isFinite(v) && v > 0 ? v : 0 }
const n0 = (x: number) => Math.round(x).toLocaleString('en-US'); const n1 = (x: number) => (Math.round(x * 10) / 10).toLocaleString('en-US')

/** Cups of one coffee that hold the lion's mane amount of one trial. Arithmetic only. */
export default function CupsCalc() {
  const list = COFFEES.filter((c) => c.lm || c.blend)
  const [id, setId] = useState(list[0].id); const [own, setOwn] = useState('250'); const [ocaf, setOcaf] = useState(''); const [amt, setAmt] = useState('1800')
  const c = list.find((x) => x.id === id); const mine = id === 'own'
  const per = mine ? num(own) : c?.lm ?? c?.blend ?? 0; const best = !mine && !c?.lm; const caf = mine ? num(ocaf) : c?.caf ?? 0; const price = mine ? 0 : c?.price ?? 0
  const goal = Number(amt); const cups = per > 0 ? goal / per : 0; const total = cups * caf; const t = AMOUNTS.find((x) => x.mg === goal)
  const box = 'rounded-xl p-3'; const bs: React.CSSProperties = { background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }
  return (
    <div className="rounded-2xl p-4 md:p-6 my-6" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>How many cups hold a trial amount?</h3>
      <div className="grid gap-3 md:grid-cols-2 mb-3">
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Coffee</span><select value={id} onChange={(e) => setId(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Coffee">{list.map((x) => (<option key={x.id} value={x.id}>{x.brand} {x.name} ({x.lm ? `${x.lm} mg` : `${n0(x.blend as number)} mg blend`})</option>))}<option value="own">Another brand: type the mg</option></select></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Amount used in a trial</span><select value={amt} onChange={(e) => setAmt(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Amount used in a trial">{AMOUNTS.map((x) => (<option key={x.mg} value={x.mg}>{n0(x.mg)} mg</option>))}</select></label>
      </div>
      {mine && <div className="grid gap-3 grid-cols-2 mb-3">
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Lion&apos;s mane per cup, mg</span><input type="number" min="0" step="any" inputMode="decimal" value={own} onChange={(e) => setOwn(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Lion's mane per cup in milligrams" /></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Caffeine per cup, mg</span><input type="number" min="0" step="any" inputMode="decimal" value={ocaf} onChange={(e) => setOcaf(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Caffeine per cup in milligrams" /></label>
      </div>}
      {t && <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>{t.t}. <a href={`https://pubmed.ncbi.nlm.nih.gov/${t.id}/`} target="_blank" rel="noopener nofollow" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>Read the study</a></p>}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3" aria-live="polite">
        <div className={box} style={bs}><span className={cap} style={{ color: 'var(--text-faint)' }}>Cups to match</span><span className="font-playfair text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{cups ? `${best ? 'At least ' : ''}${n1(cups)}` : '-'}</span></div>
        <div className={box} style={bs}><span className={cap} style={{ color: 'var(--text-faint)' }}>Caffeine in them</span><span className="font-playfair text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{cups && caf ? `${n0(total)} mg` : 'Not stated'}</span></div>
        <div className={box} style={bs}><span className={cap} style={{ color: 'var(--text-faint)' }}>Cost</span><span className="font-playfair text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{cups && price ? `$${(cups * price).toFixed(2)}` : 'Not known'}</span></div>
        <p className="col-span-2 md:col-span-3 text-sm" style={{ color: 'var(--text-muted)' }}>
          {best && 'This label gives only a total for all its mushrooms. We count the whole blend as lion\'s mane, so the real number of cups is higher. '}
          {total > LIMIT ? `That much coffee passes the ${LIMIT} mg of caffeine a day the FDA cites for most adults.` : cups && caf ? `The caffeine stays under the ${LIMIT} mg a day the FDA cites for most adults.` : ''}
        </p>
      </div>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>This is arithmetic, not advice on how much to take. Extracts and plain powders are not equal gram for gram, and the trials did not use coffee.</p>
    </div>
  )
}

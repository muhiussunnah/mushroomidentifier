'use client'

import { useState } from 'react'
import { TOPICS, MUSH } from './cautions'

const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'

/** Medicine or condition in, published cautions for the mushrooms on the label out. */
export default function CautionCheck() {
  const [k, setK] = useState(TOPICS[0].key); const [on, setOn] = useState<string[]>(['reishi', 'chaga', 'cordyceps', 'lion', 'turkey', 'shiitake'])
  const t = TOPICS.find((x) => x.key === k) ?? TOPICS[0]; const hits = t.rows.filter((r) => on.includes(r.m)); const none = on.filter((m) => !t.rows.some((r) => r.m === m))
  const flip = (m: string) => setOn(on.includes(m) ? on.filter((x) => x !== m) : [...on, m])
  return (
    <div className="rounded-2xl p-4 md:p-6 my-6" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Check a medicine or condition</h3>
      <label className="block text-sm mb-4"><span className={cap} style={{ color: 'var(--text-faint)' }}>This applies to me</span><select value={k} onChange={(e) => setK(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Medicine or condition">{TOPICS.map((x) => (<option key={x.key} value={x.key}>{x.label}</option>))}</select></label>
      <fieldset className="mb-4"><legend className={cap} style={{ color: 'var(--text-faint)' }}>Mushrooms on your label</legend>
        <div className="flex flex-wrap gap-2">{Object.keys(MUSH).map((m) => (<label key={m} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold cursor-pointer" style={{ ...field, background: on.includes(m) ? 'var(--accent-bg)' : 'var(--bg-secondary)' }}><input type="checkbox" checked={on.includes(m)} onChange={() => flip(m)} /> {MUSH[m]}</label>))}</div>
      </fieldset>
      <div aria-live="polite">
        <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{hits.length ? `${hits.length} published ${hits.length === 1 ? 'caution' : 'cautions'} for your label` : 'No published caution for these mushrooms in the sources we read'}</p>
        <div className="space-y-2">{hits.map((r, i) => (
          <div key={r.m + i} className="rounded-xl p-3 text-sm" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)', color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>{MUSH[r.m]}.</strong> {r.t} <span className="block text-xs mt-1">Evidence: {r.ev}. Source: <a href={r.u} target="_blank" rel="noopener nofollow" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{r.s}</a></span></div>))}
        </div>
        {t.plus && <p className="text-sm mt-3" style={{ color: 'var(--text-muted)' }}>{t.plus}</p>}
        {none.length > 0 && hits.length > 0 && <p className="text-xs mt-3" style={{ color: 'var(--text-faint)' }}>Nothing found for: {none.map((m) => MUSH[m].toLowerCase()).join(', ')}. That can mean nobody has studied it.</p>}
      </div>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>This is a reading list to take to your doctor or pharmacist. It is not medical advice, and an empty result does not clear a product.</p>
    </div>
  )
}

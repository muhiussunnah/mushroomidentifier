'use client'

import { useState } from 'react'
import { TERMS } from './labelTerms'

const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'

/** Paste a label line, get each term explained with the share of NIH labels that state it. */
export default function LabelReader({ share, what, sample }: { share: Record<string, number>; what: string; sample: string }) {
  const [text, setText] = useState(sample)
  const hits = TERMS.filter((t) => t.re.test(text) && !(t.not && t.not.test(text))); const has = (k: string) => hits.some((t) => t.key === k); const mg = /\d ?(?:mg|g)\b/i.test(text)
  const gaps = [!mg && 'an amount in mg', !has('fruit') && !has('myc') && !has('spore') && 'the part of the mushroom', !has('beta') && 'a beta-glucan percentage'].filter(Boolean) as string[]
  return (
    <div className="rounded-2xl p-4 md:p-6 my-6" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Decode your label</h3>
      <label className="block text-sm mb-4"><span className={cap} style={{ color: 'var(--text-faint)' }}>Type or paste the ingredient line</span><textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} className="w-full px-3 py-2 rounded-lg text-base" style={field} aria-label="Ingredient line from the label" /></label>
      <div aria-live="polite">
        <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{hits.length ? `${hits.length} label ${hits.length === 1 ? 'term' : 'terms'} found` : 'No label term found yet'}</p>
        <div className="space-y-2">{hits.map((t) => (<div key={t.key} className="rounded-xl p-3 text-sm" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)', color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>{t.name}.</strong> {t.mean}{t.key in share ? ` ${share[t.key]}% of ${what} mention it.` : ''}<span className="block text-xs mt-1">Ask: {t.ask}</span></div>))}</div>
        {text.trim() && <p className="text-sm mt-3" style={{ color: 'var(--text-muted)' }}>{gaps.length ? `Not in this line: ${gaps.join(', ')}.` : 'This line gives an amount, a part and a beta-glucan figure. That is more than most labels do.'}</p>}
      </div>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>This reads words, not quality. It cannot tell whether the label is true.</p>
    </div>
  )
}

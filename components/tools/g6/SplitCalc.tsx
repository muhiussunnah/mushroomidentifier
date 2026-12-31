'use client'

import { useState } from 'react'

const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
const num = (x: string) => { const v = Number(x.replace(/,/g, '')); return Number.isFinite(v) && v > 0 ? v : 0 }
const n0 = (x: number) => Math.round(x).toLocaleString('en-US')

/** Number of mushrooms and total mg in, average mg per mushroom out, placed among the NIH labels. */
export default function SplitCalc({ per, median }: { per: number[]; median: number }) {
  const [k, setK] = useState('10'); const [t, setT] = useState('1330')
  const n = num(k); const mg = num(t); const avg = n && mg ? mg / n : 0
  const below = per.filter((x) => x < avg).length; const same = per.filter((x) => Math.round(avg) === x).length; const pct = Math.round((below / per.length) * 100); const top = 700
  return (
    <div className="rounded-2xl p-4 md:p-6 my-6" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Milligrams per mushroom</h3>
      <div className="grid gap-3 grid-cols-2 mb-4">
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Mushrooms</span><input type="number" min="1" step="1" inputMode="numeric" value={k} onChange={(e) => setK(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Number of mushrooms on the label" /></label>
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Total mg</span><input type="number" min="0" step="any" inputMode="decimal" value={t} onChange={(e) => setT(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Total milligrams per serving" /></label>
      </div>
      <div className="rounded-xl p-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }} aria-live="polite">
        <div className="font-playfair text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>{avg ? `${n0(avg)} mg per mushroom` : 'Type both numbers'}</div>
        {avg > 0 && <>
          <div className="relative rounded-full mt-3 mb-2" style={{ height: 12, background: 'var(--bg-secondary)', border: '1px solid var(--border-hover)' }}>
            <div className="rounded-full" style={{ width: `${Math.min(100, (avg / top) * 100)}%`, height: '100%', background: 'var(--accent)' }} />
            <span aria-hidden="true" style={{ position: 'absolute', left: `${(median / top) * 100}%`, top: -4, width: 2, height: 18, background: 'var(--text-primary)' }} />
          </div>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>That is more than {pct}% of the {per.length} labels we could work out{same > 1 ? `, and the same as ${same} of them` : ''}. The black line marks the middle label at {n0(median)} mg.</p>
        </>}
      </div>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>This is an average. A proprietary blend can hold a lot of the first mushroom and very little of the last one.</p>
    </div>
  )
}

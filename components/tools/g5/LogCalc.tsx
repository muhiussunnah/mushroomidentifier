'use client'

import { useState } from 'react'
import { TREES, RATE, LOG_SRC, type Rate } from './logs'

const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
type Key = 'shiitake' | 'oyster' | 'lion' | 'reishi'
const KIND: Record<Key, { l: string; plug: string; saw: string; first: string; logs: number }> = {
  shiitake: { l: 'Shiitake', plug: '12 to 24 months', saw: '9 to 12 months', first: '6 to 24 months', logs: 20 }, oyster: { l: 'Oyster', plug: '4 to 12 months', saw: '4 to 12 months', first: '3 to 18 months', logs: 20 },
  lion: { l: "Lion's mane", plug: '12 to 24 months', saw: '12 to 18 months', first: '12 to 24 months', logs: 14 }, reishi: { l: 'Reishi', plug: '15 to 18 months', saw: '9 to 12 months', first: '6 to 24 months', logs: 20 },
}
const COLOR = ['#b3261e', '#9a6700', '#2e7d32', '#14532d']
const val = (s: string) => { const n = Number(s.replace(',', '.')); return Number.isFinite(n) && n > 0 ? n : 0 }

/** Holes, plugs or sawdust spawn, waiting time and shiitake yield for a set of logs, plus the tree check. */
export default function LogCalc() {
  const [k, setK] = useState<Key>('shiitake'); const [tree, setTree] = useState(TREES[0].n); const [logs, setLogs] = useState('5'); const [dia, setDia] = useState(5); const [len, setLen] = useState(40); const [gap, setGap] = useState(5); const [sp, setSp] = useState<'plug' | 'saw'>('plug')
  const n = Math.round(val(logs)); const rows = dia; const per = Math.max(1, Math.floor(len / gap)); const holes = rows * per * n
  const t = TREES.find((x) => x.n === tree) ?? TREES[0]; const rate: Rate | undefined = t[k]; const kind = KIND[k]
  const vol = (n * dia * dia * len) / (kind.logs * 25 * 40)
  const box = (big: string, small: string) => (<div key={small} className="rounded-xl p-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }}><div className="font-playfair text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{big}</div><div className="text-xs" style={{ color: 'var(--text-muted)' }}>{small}</div></div>)
  const sel = (label: string, v: string | number, set: (s: string) => void, opts: [string | number, string][]) => (<label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>{label}</span><select value={v} onChange={(e) => set(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label={label}>{opts.map(([a, b]) => (<option key={a} value={a}>{b}</option>))}</select></label>)
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Mushroom log calculator</h3>
      <div className="grid gap-3 md:grid-cols-2 mb-3">
        {sel('Mushroom', k, (s) => setK(s as Key), (Object.keys(KIND) as Key[]).map((x) => [x, KIND[x].l]))}
        {sel('Tree', tree, setTree, TREES.map((x) => [x.n, x.n]))}
      </div>
      <div className="grid gap-3 grid-cols-2 md:grid-cols-5 mb-4">
        <label className="block text-sm"><span className={cap} style={{ color: 'var(--text-faint)' }}>Logs</span><input type="number" min="1" step="1" inputMode="numeric" value={logs} onChange={(e) => setLogs(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Number of logs" /></label>
        {sel('Diameter', dia, (s) => setDia(Number(s)), [3, 4, 5, 6, 7, 8].map((x) => [x, `${x} in`]))}
        {sel('Length', len, (s) => setLen(Number(s)), [18, 24, 36, 40, 48].map((x) => [x, `${x} in`]))}
        {sel('Hole gap', gap, (s) => setGap(Number(s)), [3, 4, 5, 6, 8].map((x) => [x, `${x} in`]))}
        {sel('Spawn', sp, (s) => setSp(s as 'plug' | 'saw'), [['plug', 'Plugs'], ['saw', 'Sawdust']])}
      </div>
      <p className="text-sm mb-4 rounded-xl p-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-muted)' }} aria-live="polite">
        <strong style={{ color: rate ? COLOR[rate.r] : 'var(--text-primary)' }}>{rate ? RATE[rate.r] : 'Untested'}</strong>: {t.n} for {kind.l.toLowerCase()}. {rate ? `Based on ${rate.s.split('').map((x) => LOG_SRC[x].n).join(', ')}.${rate.mixed ? ' They do not agree.' : ''}` : 'None of our sources rates this pair.'}
      </p>
      {n > 0 ? (
        <div className="grid gap-3 grid-cols-2 md:grid-cols-4" aria-live="polite">
          {box(holes.toLocaleString('en-US'), `holes (${rows * per} per log, ${rows} rows)`)}
          {sp === 'plug' ? box(`${Math.ceil(holes / 100) * 100}`, 'plugs to buy, in packs of 100') : box(`${Math.max(0.5, Math.ceil(vol * 2) / 2)}`, '5 lb bags of sawdust spawn')}
          {box(kind[sp], 'to the first mushrooms')}
          {k === 'shiitake' ? box(`${(n * 0.5).toLocaleString('en-US')} to ${n.toLocaleString('en-US')} lb`, 'fresh shiitake a year, once fruiting') : box(k === 'lion' ? 'Once a year' : k === 'oyster' ? '1 to 3 a year' : 'Up to 2 a year', 'usual number of crops')}
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter at least one log.</p>)}
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>Uses one row of holes per inch of log diameter. Drill 5/16 inch holes for plugs and 7/16 inch for sawdust, about 1 inch deep. Yields vary a lot with rain, tree and care.</p>
    </div>
  )
}

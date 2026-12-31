'use client'

import { useRef, useState, type ReactNode } from 'react'
import { Pick } from './GrowUi'
import { LSPECIES, STAGES } from './cycleData'

const ink = 'var(--text-primary)'; const acc = 'var(--accent)'
const cap = (y: number, w: number, h: number) => `M${-w} ${y} Q${-w} ${y - h} 0 ${y - h} Q${w} ${y - h} ${w} ${y} Z`
const line = { fill: 'none', stroke: ink, strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
const solid = { fill: 'var(--bg-secondary)', stroke: ink, strokeWidth: 1.8, strokeLinejoin: 'round' as const }
/** One small flat drawing per stage, centered on 0,0. */
const ICON: ReactNode[] = [
  <g key="0">{[[-9, -6], [7, -10], [1, 4], [-10, 11], [12, 9]].map(([x, y]) => (<ellipse key={`${x}${y}`} cx={x} cy={y} rx="4.6" ry="3.2" {...solid} />))}</g>,
  <g key="1"><path d="M-3 2 C4 2 4 -8 11 -9 S18 -2 21 -7 M8 -8 C10 -14 14 -15 17 -17" {...line} /><ellipse cx="-9" cy="3" rx="7.5" ry="5.5" {...solid} /></g>,
  <g key="2"><path d="M0 18 V2 M0 6 C-8 4 -10 -4 -18 -6 M0 2 C6 -2 6 -10 14 -14 M-10 -2 C-10 -10 -5 -12 -6 -19 M6 -6 C12 -4 16 0 21 -2 M0 12 C8 12 10 8 17 10 M0 14 C-8 14 -10 10 -18 13" {...line} /></g>,
  <g key="3"><path d="M-22 14 H22" {...line} />{[[-12, 6], [0, 9], [12, 5]].map(([x, h]) => (<g key={x}><path d={`M${x} 14 V${14 - h}`} {...line} strokeWidth={4} /><circle cx={x} cy={14 - h - 3} r="3.8" {...solid} /></g>))}</g>,
  <g key="4"><path d="M-22 18 H22" {...line} /><path d="M-5 18 V3 H5 V18 Z" {...solid} /><path d={`${cap(5, 13, 19)}`} {...solid} /></g>,
  <g key="5"><path d="M-24 20 H24" {...line} /><path d="M-4 20 L-3 -2 H3 L4 20 Z" {...solid} /><path d={cap(0, 22, 17)} {...solid} /><path d="M-14 0 L-3 4 M-7 0 L-2 5 M0 0 V5 M7 0 L2 5 M14 0 L3 4" {...line} strokeWidth={1.2} /></g>,
  <g key="6"><path d="M-3 10 L-2 -8 H2 L3 10 Z" {...solid} /><path d={cap(-6, 20, 14)} {...solid} />{[[-15, 0], [-10, 7], [-16, 12], [10, 2], [16, 6], [9, 12], [18, 15], [-7, 17], [3, 18]].map(([x, y]) => (<circle key={`${x}${y}`} cx={x} cy={y} r="1.6" fill={acc} />))}</g>,
]
const C = 200; const R = 142
/** Where each arrow sits between two stages, kept clear of the labels. */
const GAP = [0.5, 0.66, 0.64, 0.5, 0.36, 0.34, 0.5]
const at = (i: number, r = R) => { const a = ((-90 + (i * 360) / 7) * Math.PI) / 180; return [Math.round((C + r * Math.cos(a)) * 10) / 10, Math.round((C + r * Math.sin(a)) * 10) / 10] }
const PRINT = `#lc-copy{display:none}@media print{body.lc-printing>*{display:none!important}body.lc-printing{background:#fff!important}body.lc-printing>#lc-copy{display:block!important;border:0;padding:12px;--text-primary:#111;--text-muted:#333;--text-faint:#555;--bg-card:#fff;--bg-secondary:#f3f3f3;--border:#999;--accent:#333}#lc-copy svg{max-width:440px;margin:0 auto;display:block}#lc-copy .lc-grid{display:block}}`

/** Tap a stage, pick a species, see what happens and how long it takes. The print button prints a copy with the diagram and stage list only. */
export default function LifeCycle() {
  const [i, setI] = useState(0); const [k, setK] = useState('oyster')
  const s = STAGES[i]; const sp = LSPECIES.find((x) => x.k === k) ?? LSPECIES[0]
  const box = useRef<HTMLDivElement>(null)
  const print = () => {
    if (!box.current) return
    document.getElementById('lc-copy')?.remove()
    const c = box.current.cloneNode(true) as HTMLElement; c.id = 'lc-copy'; c.querySelectorAll('.lc-hide, style').forEach((n) => n.remove())
    document.body.appendChild(c); document.body.classList.add('lc-printing')
    window.addEventListener('afterprint', () => { c.remove(); document.body.classList.remove('lc-printing') }, { once: true })
    window.print()
  }
  return (
    <div ref={box} className="rounded-2xl p-5 md:p-6 mb-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
      <style dangerouslySetInnerHTML={{ __html: PRINT }} />
      <h2 className="font-serif text-xl font-bold mb-3" style={{ color: ink }}>The mushroom life cycle in 7 stages</h2>
      <div className="lc-hide md:max-w-xs mb-3"><Pick label="Show days for" value={k} set={setK} opts={LSPECIES.map((x) => [x.k, x.n])} /></div>
      <div className="lc-grid grid gap-4 md:grid-cols-2 items-center">
        <svg viewBox="0 0 400 420" className="w-full h-auto" role="img" aria-label={`Circular diagram of the mushroom life cycle: ${STAGES.map((x) => x.n).join(', ')}, then back to spore`}>
          <circle cx={C} cy={C} r={R} fill="none" stroke="var(--border)" strokeWidth="2" />
          {STAGES.map((x, j) => { const [px, py] = at(j + GAP[j]); const deg = (j + GAP[j]) * (360 / 7); return (<path key={x.n} d="M-6 -6 L5 0 L-6 6" transform={`translate(${px} ${py}) rotate(${deg})`} fill="none" stroke="var(--text-faint)" strokeWidth="2.4" strokeLinecap="round" />) })}
          {STAGES.map((x, j) => { const [px, py] = at(j); const on = j === i; return (
            <g key={x.n} transform={`translate(${px} ${py})`} onClick={() => setI(j)} style={{ cursor: 'pointer' }}>
              <circle r="35" fill="var(--bg-card)" stroke={on ? acc : 'var(--border)'} strokeWidth={on ? 4 : 2} />
              {ICON[j]}
              <text y="52" textAnchor="middle" fontSize="14" fontWeight={on ? 700 : 600} fill={on ? acc : ink} stroke="var(--bg-card)" strokeWidth="6" paintOrder="stroke">{`${j + 1}. ${x.short}`}</text>
            </g>
          ) })}
          <text x={C} y={C - 4} textAnchor="middle" fontSize="16" fontWeight="700" fill={ink}>{sp.n}</text>
          <text className="lc-hide" x={C} y={C + 16} textAnchor="middle" fontSize="12.5" fill="var(--text-muted)">tap a stage</text>
        </svg>
        <div className="lc-hide">
          <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Life cycle stages">
            {STAGES.map((x, j) => (<button key={x.n} type="button" aria-pressed={j === i} onClick={() => setI(j)} className="rounded-lg px-3 py-2 text-sm font-semibold" style={{ background: j === i ? acc : 'var(--bg-secondary)', color: j === i ? 'var(--bg-primary)' : ink, border: '1px solid var(--border)' }}>{j + 1}. {x.short}</button>))}
          </div>
          <div aria-live="polite">
            <h3 className="font-bold text-lg mb-1" style={{ color: ink }}>{i + 1}. {s.n}</h3>
            <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>{s.what}</p>
            <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}><strong style={{ color: ink }}>What you see:</strong> {s.see}</p>
            {i > 0 && i < 6 && <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}><strong style={{ color: ink }}>{sp.n}:</strong> {sp.d[i] ?? 'no day count in the guides and trials we read'}.</p>}
            {i === 6 && <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}><strong style={{ color: ink }}>How many:</strong> one gilled mushroom can drop 30,000 spores a second.</p>}
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{sp.line}. <span className="text-xs">Sources: {sp.src.map(([n, u], j) => (<span key={u}>{j ? ', ' : ''}<a href={u} target="_blank" rel="noopener nofollow" className="underline">{n}</a></span>))}</span></p>
          </div>
        </div>
      </div>
      <ol className="hidden print:block text-sm mt-4 space-y-1">{STAGES.map((x, j) => (<li key={x.n}><strong>{j + 1}. {x.n}.</strong> {x.what} {sp.d[j] ? `(${sp.n}: ${sp.d[j]}.)` : ''}</li>))}<li>From mushroomidentifiers.com</li></ol>
      <button type="button" onClick={print} className="lc-hide mt-4 rounded-lg px-4 py-2 text-sm font-semibold" style={{ background: 'var(--bg-secondary)', color: ink, border: '1px solid var(--border)' }}>Print this diagram</button>
    </div>
  )
}

'use client'

import { useState } from 'react'

export type Single = { id: string; label: string; w: number; h: number; shape: 'bar' | 'bracket' | 'ball' | 'cap' | 'column'; dims: string; weight: string; line: string }
export type Whole = { id: string; label: string; acres: number; line: string }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const cap = 'block text-xs font-bold uppercase tracking-wide mb-1'
const MAN = 69 /* 5 ft 9 in */; const FIELD = 57600 / 43560 /* football field with end zones, acres */; const PARK = 843
const GOLD = '#d9a23b'; const BROWN = '#8a5a24'; const INK = '#33483a'
const n0 = (n: number) => Math.round(n).toLocaleString('en-US')

function Fungus({ s, x, base }: { s: Single; x: number; base: number }) {
  const y = base - s.h
  if (s.shape === 'ball') return <circle cx={x + s.w / 2} cy={base - s.h / 2} r={s.h / 2} fill="#efe6d2" stroke={BROWN} strokeWidth={Math.max(0.4, s.h / 60)} />
  if (s.shape === 'bracket') return <path d={`M${x} ${base} A${s.w / 2} ${s.h} 0 0 1 ${x + s.w} ${base} Z`} fill={GOLD} stroke={BROWN} strokeWidth={Math.max(0.4, s.h / 60)} />
  if (s.shape === 'cap') { const t = Math.min(s.h * 0.55, s.w * 0.5); return (<g stroke={BROWN} strokeWidth={Math.max(0.3, s.h / 60)}><rect x={x + s.w / 2 - s.w * 0.1} y={y + t * 0.8} width={s.w * 0.2} height={s.h - t * 0.8} fill="#efe6d2" /><path d={`M${x} ${y + t} A${s.w / 2} ${t} 0 0 1 ${x + s.w} ${y + t} Z`} fill={GOLD} /></g>) }
  return <rect x={x} y={y} width={s.w} height={s.h} rx={Math.min(s.w, s.h) * 0.4} fill={GOLD} stroke={BROWN} strokeWidth={Math.max(0.4, Math.min(s.w, s.h) / 60)} />
}
function Person({ x, base }: { x: number; base: number }) {
  return (<g fill={INK}><circle cx={x + 10} cy={base - MAN + 5} r={5} /><rect x={x + 3} y={base - MAN + 11.5} width={14} height={27} rx={5} /><rect x={x + 4} y={base - 33} width={5.4} height={33} rx={2} /><rect x={x + 10.6} y={base - 33} width={5.4} height={33} rx={2} /></g>)
}

/** Record mushrooms drawn to scale next to a person, and whole fungi next to a park and a football field. */
export default function ScaleView({ singles, wholes }: { singles: Single[]; wholes: Whole[] }) {
  const [mode, setMode] = useState<'one' | 'all'>('one'); const [si, setSi] = useState(singles[0].id); const [wi, setWi] = useState(wholes[0].id); const [mine, setMine] = useState('3')
  const s = singles.find((x) => x.id === si) as Single; const w = wholes.find((x) => x.id === wi) as Whole
  const H = Math.max(s.h, MAN) + 8; const W = Math.max(20 + 10 + s.w + 10, H * 1.6); const m = Number(mine.replace(',', '.')); const big = Math.max(s.w, s.h)
  const side = Math.sqrt(w.acres * 43560); const pSide = Math.sqrt(PARK * 43560); const top = Math.max(side, pSide); const pad = top * 0.04
  const btn = (on: boolean): React.CSSProperties => on ? { background: 'var(--accent)', color: '#fff', border: '1px solid var(--accent)' } : field
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>See the records drawn to scale</h3>
      <div className="flex flex-wrap gap-2 mb-4">
        <button type="button" onClick={() => setMode('one')} aria-pressed={mode === 'one'} className="px-4 py-2 rounded-lg text-sm font-semibold" style={btn(mode === 'one')}>Single mushrooms</button>
        <button type="button" onClick={() => setMode('all')} aria-pressed={mode === 'all'} className="px-4 py-2 rounded-lg text-sm font-semibold" style={btn(mode === 'all')}>Whole living fungus</button>
      </div>
      {mode === 'one' ? (<>
        <label className="block text-sm mb-3"><span className={cap} style={{ color: 'var(--text-faint)' }}>Record</span><select value={si} onChange={(e) => setSi(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Record mushroom">{singles.map((x) => (<option key={x.id} value={x.id}>{x.label}</option>))}</select></label>
        <div className="rounded-xl p-2" style={{ background: '#ffffff', border: '1px solid var(--border)' }}><svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${s.label} drawn to scale next to a person 5 feet 9 inches tall`} style={{ width: '100%', maxHeight: 340, display: 'block' }}><line x1={0} x2={W} y1={H - 2} y2={H - 2} stroke="#8d9b8d" strokeWidth={W / 400} /><Person x={4} base={H - 2} /><Fungus s={s} x={34} base={H - 2} /></svg></div>
        <div className="rounded-xl p-4 mt-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }} aria-live="polite">
          <div className="font-playfair text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{s.dims}</div>
          <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{s.weight ? `${s.weight}. ` : ''}{s.line} The person is 5 feet 9 inches tall.</div>
          <label className="block text-sm mt-3"><span className={cap} style={{ color: 'var(--text-faint)' }}>Your biggest find, inches across or tall</span><input type="number" min="0" step="any" inputMode="decimal" value={mine} onChange={(e) => setMine(e.target.value)} className="w-full md:w-40 px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Size of your find in inches" /></label>
          {m > 0 && <div className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>{m >= big ? 'Yours is as big as this one. Take a photo with a ruler in it.' : `This one is ${big / m >= 10 ? n0(big / m) : (big / m).toFixed(1)} times as big across as yours.`}</div>}
        </div>
      </>) : (<>
        <label className="block text-sm mb-3"><span className={cap} style={{ color: 'var(--text-faint)' }}>Fungus</span><select value={wi} onChange={(e) => setWi(e.target.value)} className="w-full px-3 py-2 rounded-lg text-base font-semibold" style={field} aria-label="Whole fungus">{wholes.map((x) => (<option key={x.id} value={x.id}>{x.label}</option>))}</select></label>
        <div className="rounded-xl p-2" style={{ background: '#ffffff', border: '1px solid var(--border)' }}><svg viewBox={`0 0 ${side + pSide + pad * 3} ${top + pad * 2}`} role="img" aria-label={`${w.label}, ${n0(w.acres)} acres, drawn as a square next to Central Park, 843 acres`} style={{ width: '100%', maxHeight: 340, display: 'block' }}><rect x={pad} y={pad + top - side} width={side} height={side} fill={GOLD} stroke={BROWN} strokeWidth={top / 250} /><rect x={pad * 2 + side} y={pad + top - pSide} width={pSide} height={pSide} fill="#cfe0cd" stroke={INK} strokeWidth={top / 250} /><rect x={pad * 1.4} y={pad + top - pad * 0.4 - 160} width={360} height={160} fill="#b42318" /></svg></div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>{[[GOLD, w.label], ['#cfe0cd', 'Central Park, 843 acres'], ['#b42318', 'One football field']].map(([c, l]) => (<span key={l} className="inline-flex items-center gap-1"><span style={{ width: 14, height: 14, background: c, borderRadius: 3, display: 'inline-block' }} />{l}</span>))}</div>
        <div className="rounded-xl p-4 mt-3" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }} aria-live="polite">
          <div className="font-playfair text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{n0(w.acres)} acres</div>
          <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{n0(w.acres / FIELD)} football fields. As a square, each side would be {(side / 5280).toFixed(side < 2640 ? 2 : 1)} miles, about {n0((side / 5280 / 3) * 60)} minutes on foot. {w.line}</div>
        </div>
      </>)}
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>Shapes are simplified. Sizes are to scale. The real fungi are not square: the shapes only show area. A football field here includes both end zones.</p>
    </div>
  )
}

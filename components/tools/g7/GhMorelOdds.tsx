'use client'

import { useState } from 'react'
import { Note, Panel, Pick, Num, num } from '@/components/tools/g6/GrowUi'
import { MO, WAYS, G_LB, type Rate } from './GhMorelData'

const AMBER = '#8a5a00'
const link: React.CSSProperties = { color: 'var(--accent)' }
const lb = (v: number) => (v < 0.1 ? `${(v * 16).toLocaleString('en-US', { maximumFractionDigits: 1 })} oz` : `${v.toLocaleString('en-US', { maximumFractionDigits: v >= 10 ? 0 : 1 })} lb`)
/** Pounds a bed of this size would give at one published rate: per foot of row, or per square foot of bed. */
const pounds = (r: Rate, len: number, wide: number) => (r.basis === 'row' ? (r.perFt ?? 0) * len : ((r.gFt2 ?? 0) * len * wide) / G_LB)

/** Pick the way you plan to grow morels: what trials exist for it, the best and worst published result, what nobody has shown, and what those published rates would mean for a bed of your size. Nothing here is a forecast. */
export default function GhMorelOdds() {
  const [k, setK] = useState('kit'); const [len, setLen] = useState(String(MO.calc.ffBedFt)); const [wide, setWide] = useState(String(MO.calc.ffBedWide))
  const w = WAYS.find((x) => x.k === k) ?? WAYS[0]
  const L = num(len); const W = num(wide)
  const rates = w.rates.map((key) => MO.rates.find((r) => r.k === key)).filter((r): r is Rate => Boolean(r))
  const line = (label: string, text: string) => (<p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>{label}</strong> {text}</p>)
  return (
    <Panel title="What are my odds? Evidence by method">
      <div className="grid gap-3 sm:grid-cols-3 mb-4">
        <div className="sm:col-span-3"><Pick label="How do you plan to grow them?" value={k} set={setK} opts={WAYS.map((x) => [x.k, x.n])} /></div>
        {rates.length ? (<><Num label="Bed length, ft" value={len} set={setLen} min="1" /><Num label="Bed width, ft" value={wide} set={setWide} min="1" /></>) : null}
      </div>
      <div aria-live="polite">
        <p className="text-sm mb-3 rounded-xl p-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
          <strong style={{ color: w.tone === 'low' ? AMBER : 'var(--text-primary)' }}>{w.grade}</strong>
        </p>
        {line('What has been shown:', w.shown)}
        {line('Best published result:', w.best)}
        {line('Weakest published result:', w.worst)}
        {line('What nobody has shown:', w.missing)}
        {rates.length && L > 0 && W > 0 ? (
          <div className="rounded-xl overflow-x-auto mt-4 mb-2" style={{ border: '1px solid var(--border)' }}>
            <table className="w-full text-sm">
              <thead><tr style={{ background: 'var(--accent-bg)' }}><th className="text-left p-2 font-semibold" style={link}>If your {L} by {W} ft bed matched</th><th className="text-left p-2 font-semibold whitespace-nowrap" style={link}>Fresh morels</th></tr></thead>
              <tbody>
                {rates.map((r) => (
                  <tr key={r.k} style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                    <td className="p-2 align-top"><strong style={{ color: 'var(--text-primary)' }}>{r.n}</strong><span className="block text-xs">{r.who}: {r.calc}</span></td>
                    <td className="p-2 align-top whitespace-nowrap" style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{r.under ? 'Under ' : r.over ? 'Over ' : ''}{lb(pounds(r, L, W))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {rates.length && !(L > 0 && W > 0) ? (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter a bed length and width to see the numbers.</p>) : null}
        <p className="text-xs mt-3" style={{ color: 'var(--text-faint)' }}>Sources: {w.src.map((s, i) => (<span key={s}>{i ? ', ' : ''}<a href={MO.sources[s].u} target="_blank" rel="noopener nofollow" className="underline underline-offset-2" style={link}>{MO.sources[s].n}</a></span>))}.</p>
      </div>
      <Note>These are other people&apos;s results scaled to your bed, not a forecast. Row figures use the bed length only, because the Michigan State rows were 3 ft wide. Area figures use length times width. Many trial beds gave nothing at all.</Note>
    </Panel>
  )
}

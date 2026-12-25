'use client'

import { useState } from 'react'
import { GROW, toC } from './grow'

const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const LO = 40; const HI = 85
const pc = (n: number) => ((n - LO) / (HI - LO)) * 100

/** Slide to your room temperature and see which mushrooms will fruit in it. */
export default function GrowMatch() {
  const [t, setT] = useState(68)
  const ok = GROW.filter((g) => t >= g.t[0] && t <= g.t[1]); const near = GROW.filter((g) => !ok.includes(g) && t >= g.t[0] - 3 && t <= g.t[1] + 3)
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>What can I grow at my room temperature?</h3>
      <label className="block mb-4"><span className="font-playfair text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>{t}°F <span className="text-base font-normal" style={{ color: 'var(--text-muted)' }}>({toC(t)}°C)</span></span>
        <input type="range" min={LO} max={HI} value={t} onChange={(e) => setT(Number(e.target.value))} className="w-full mt-2" style={{ accentColor: '#14532d' }} aria-label="Room temperature in Fahrenheit" /></label>
      <div className="mb-4">
        {GROW.map((g) => { const on = ok.includes(g); return (
          <div key={g.n} className="flex items-center gap-3 py-1 text-sm"><span className="shrink-0" style={{ width: 132, color: on ? 'var(--text-primary)' : 'var(--text-faint)', fontWeight: on ? 700 : 400 }}>{g.n.replace(/ \(.*\)/, '').replace('Button, cremini, portobello', 'Button')}</span>
            <span className="relative flex-1" style={{ height: 16, background: 'var(--bg-secondary)', borderRadius: 4 }}><span className="absolute" style={{ left: `${pc(g.t[0])}%`, width: `${pc(g.t[1]) - pc(g.t[0])}%`, top: 2, height: 12, background: on ? '#14532d' : '#b9c4b9', borderRadius: 4 }} /><span className="absolute" style={{ left: `calc(${pc(t)}% - 1px)`, width: 2, top: 0, height: 16, background: '#c2650f' }} /></span></div>) })}
      </div>
      <p className="text-sm rounded-xl p-4" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)', color: 'var(--text-muted)' }} aria-live="polite"><strong style={{ color: 'var(--text-primary)' }}>{ok.length ? `${ok.length} will fruit at ${t}°F:` : `None of these fruit well at ${t}°F.`}</strong> {ok.map((g) => g.n).join('; ')}{ok.length ? '.' : ''}{near.length ? ` Close, within 3 degrees: ${near.map((g) => g.n).join('; ')}.` : ''}</p>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>Bars run from {LO} to {HI}°F and show the fruiting range printed by growers. Spawn usually runs warmer than this, near 70 to 77°F.</p>
    </div>
  )
}

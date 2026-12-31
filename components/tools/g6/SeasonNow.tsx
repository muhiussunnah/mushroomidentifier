'use client'

import { useEffect, useState } from 'react'
import { Note, Panel, Pick } from './GrowUi'
import { MONTHS, TRUFFLES, share, yes } from './truffles'

const REG: [string, string][] = [['all', 'Everywhere'], ['eu', 'Europe'], ['us', 'United States'], ['south', 'Australia and New Zealand']]
/** Live list for today's date (read in the browser, never on the server) plus a 12-month strip per truffle. */
export default function SeasonNow() {
  const [now, setNow] = useState<Date | null>(null); const [r, setR] = useState('all'); const [m, setM] = useState('today')
  useEffect(() => { setNow(new Date()) }, [])
  const day = m !== 'today' ? (Number(m) + 1) * 100 + 15 : now ? (now.getMonth() + 1) * 100 + now.getDate() : 0
  const cur = day ? Math.floor(day / 100) - 1 : -1
  const list = TRUFFLES.filter((t) => r === 'all' || t.r === r)
  const on = day ? list.map((t) => ({ t, n: yes(t, day) })).filter((x) => x.n > 0).sort((a, b) => b.n / b.t.s.length - a.n / a.t.s.length || b.n - a.n) : []
  const label = m !== 'today' ? `Mid ${MONTHS[Number(m)]}` : now ? `${MONTHS[now.getMonth()]} ${now.getDate()}` : ''
  return (
    <Panel title="Truffles in season now">
      <div className="grid gap-3 grid-cols-2 md:max-w-md mb-4">
        <Pick label="Region" value={r} set={setR} opts={REG} />
        <Pick label="When" value={m} set={setM} opts={[['today', 'Today'], ...MONTHS.map((x, i) => [String(i), x] as [string, string])]} />
      </div>
      <div aria-live="polite" className="mb-5">
        {!day ? (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Reading today&apos;s date from your device.</p>) : on.length === 0 ? (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>{label}: no fresh truffle from this region. Try another region.</p>) : (
          <>
            <p className="text-sm mb-2 font-semibold" style={{ color: 'var(--text-primary)' }}>{label}: {on.length} in season</p>
            <ul className="grid gap-2 md:grid-cols-2" style={{ listStyle: 'none', padding: 0, margin: 0 }}>{on.map(({ t, n }) => (
              <li key={t.k} className="rounded-xl p-3 text-sm" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}><span className="font-bold block" style={{ color: 'var(--text-primary)' }}>{t.n}</span><span style={{ color: 'var(--text-muted)' }}>{n === t.s.length ? (n === 1 ? 'In season, one source' : `In season, all ${n} sources agree`) : `${n} of ${t.s.length} sources say yes`}</span></li>
            ))}</ul>
          </>
        )}
      </div>
      <div className="space-y-3">
        {list.map((t) => { const sh = MONTHS.map((_, i) => share(t, i)); const full = MONTHS.filter((_, i) => sh[i] === 1); const part = MONTHS.filter((_, i) => sh[i] > 0 && sh[i] < 1); return (
          <div key={t.k}>
            <p className="text-sm mb-1 font-semibold" style={{ color: 'var(--text-primary)' }}>{t.n}</p>
            <div className="grid grid-cols-12 gap-1" role="img" aria-label={`${t.n}. Every source: ${full.join(', ') || 'none'}. Some sources: ${part.join(', ') || 'none'}.`}>
              {sh.map((v, i) => (<div key={MONTHS[i]} className="h-6 rounded flex items-center justify-center text-[10px] font-semibold" style={{ background: v === 1 ? 'var(--accent)' : v > 0 ? 'var(--accent-bg)' : 'var(--bg-secondary)', color: v === 1 ? 'var(--bg-primary)' : 'var(--text-muted)', border: v > 0 ? '1px solid var(--accent)' : '1px solid var(--border)', outline: i === cur ? '2px solid var(--text-primary)' : 'none', outlineOffset: '1px' }}>{MONTHS[i][0]}</div>))}
            </div>
          </div>
        ) })}
      </div>
      <Note>Solid green: every source we read says yes. Outlined: the sources disagree. Pale: out of season. A month counts when its 15th day falls inside the printed season.</Note>
    </Panel>
  )
}

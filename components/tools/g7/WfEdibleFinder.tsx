'use client'

import { useState } from 'react'
import { Box, Pick, Bars, Note, Tag, More, MONTHS, STATES, RED, AMBER, num, pct } from './WfUi'

export type WfGroup = { k: string; name: string; latin: string; say: string; by: string; look: string; level: string; lookBy: string; href: string }
const tone = (level: string) => (level === 'Deadly' || level === 'Poisonous' ? RED : level === 'Caution' ? AMBER : undefined)
const LEVEL: Record<string, string> = { Deadly: 'Deadly look-alike', Poisonous: 'Poisonous look-alike', Caution: 'Caution', 'None named': 'No poisonous look-alike named' }

/** State and month in, the listed wild mushrooms with confirmed records there and then, most recorded first. `states[state][group]` holds 12 monthly counts. */
export default function WfEdibleFinder({ groups, states, start }: { groups: WfGroup[]; states: Record<string, Record<string, number[]>>; start: { state: string; month: number } }) {
  const [st, setSt] = useState(start.state); const [mo, setMo] = useState(String(start.month)); const [all, setAll] = useState(false)
  const m = Number(mo); const here = states[st] ?? {}
  const rows = groups.map((g) => ({ g, months: here[g.k] ?? Array(12).fill(0) })).map((r) => ({ ...r, n: r.months[m], year: r.months.reduce((a: number, b: number) => a + b, 0) }))
  const hit = rows.filter((r) => r.n > 0).sort((a, b) => b.n - a.n)
  const other = rows.filter((r) => r.n === 0 && r.year > 0).sort((a, b) => b.year - a.year)
  const show = all ? hit : hit.slice(0, 6)
  const best = (months: number[]) => MONTHS[months.indexOf(Math.max(...months))]
  return (
    <Box title="Wild edible mushroom finder">
      <div className="grid gap-3 grid-cols-2 mb-4">
        <Pick label="State" value={st} onChange={(v) => { setSt(v); setAll(false) }} opts={STATES.map((s) => ({ k: s, l: s }))} />
        <Pick label="Month" value={mo} onChange={(v) => { setMo(v); setAll(false) }} opts={MONTHS.map((l, i) => ({ k: String(i), l }))} />
      </div>
      <p className="text-sm font-semibold mb-3" aria-live="polite" style={{ color: 'var(--text-primary)' }}>
        {hit.length
          ? `${st}, ${MONTHS[m]}: ${hit.length} of the ${groups.length} listed kinds have confirmed records. Most recorded: ${hit.slice(0, 3).map((r) => r.g.name).join(', ')}.`
          : `${st}, ${MONTHS[m]}: none of the ${groups.length} listed kinds has a confirmed record. ${other.length ? 'Try another month.' : ''}`}
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        {show.map((r, i) => (
          <div key={r.g.k} className="rounded-xl p-4 text-sm" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
            <div className="font-playfair text-lg font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>{i + 1}. {r.g.href ? <a href={r.g.href} className="underline underline-offset-2" style={{ color: 'var(--accent)' }}>{r.g.name}</a> : r.g.name}</div>
            <div className="italic text-xs mb-2">{r.g.latin}</div>
            <p className="mb-2"><strong style={{ color: 'var(--text-primary)' }}>{num(r.n)} {r.n === 1 ? 'record' : 'records'} in {MONTHS[m]}</strong>, {pct(r.n, r.year)}% of its {num(r.year)} in {st}. Best month here: {best(r.months)}.</p>
            <Bars m={r.months} on={[m]} label={`${r.g.name} records by month in ${st}`} />
            <p className="mt-2"><strong style={{ color: 'var(--text-primary)' }}>Source says:</strong> {r.g.say} <span className="text-xs">({r.g.by})</span></p>
            <div className="mt-2 rounded-lg p-2" style={{ border: `1px solid ${tone(r.g.level) ?? 'var(--border-hover)'}`, color: 'var(--text-primary)' }}>
              <Tag color={tone(r.g.level)}>{LEVEL[r.g.level] ?? r.g.level}</Tag>
              <p className="mt-1">{r.g.look} <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({r.g.lookBy})</span></p>
            </div>
          </div>
        ))}
      </div>
      {hit.length > 6 && <More open={all} onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${hit.length}`}</More>}
      {other.length > 0 && <p className="text-sm mt-4" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>Recorded in {st}, but not in {MONTHS[m]}:</strong> {other.map((r) => `${r.g.name} (best in ${best(r.months)})`).join(', ')}.</p>}
      <Note>A record means someone photographed that species there in that month and other users agreed on the name. It does not identify your mushroom. Only an expert who has the mushroom in hand can confirm it, and nothing here is advice to eat a wild find.</Note>
    </Box>
  )
}

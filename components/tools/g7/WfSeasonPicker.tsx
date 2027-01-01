'use client'

import { useState } from 'react'
import { Box, Pick, Bars, Note, Tag, Choice, MONTHS, STATES, RED, num } from './WfUi'
import { SEASONS, shares, part, sum, label, p1, type WfSp, type WfState } from './wfSeason'

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
const flagOf = (s: WfSp) => (s.f ? { t: s.f, c: RED } : s.e ? { t: 'Eaten by foragers', c: undefined } : null)

/** One state, one season: how the season compares with the year, the species recorded most in it, and the species that are bound to it there. */
export default function WfSeasonPicker({ season, idx, span, states, species, start }: { season: string; idx: number[]; span: string; states: Record<string, WfState>; species: Record<string, WfSp>; start: string }) {
  const [st, setSt] = useState(start); const [show, setShow] = useState('all')
  const s = states[st]; const sh = shares(s.m); const mine = SEASONS.findIndex((x) => x.name.toLowerCase() === season)
  const rank = [...sh].sort((a, b) => b - a).indexOf(sh[mine]) + 1; const top = sh.indexOf(Math.max(...sh))
  const bestMonth = idx.reduce((a, i) => (s.m[i] > s.m[a] ? i : a), idx[0])
  const list = s.top.filter(([id]) => (show === 'all' ? true : show === 'eat' ? !!species[id].e && !species[id].f : !!species[id].f)).slice(0, 10)
  const cap = season.charAt(0).toUpperCase() + season.slice(1)
  return (
    <Box title={`${cap} mushrooms by state`}>
      <div className="grid gap-3 sm:grid-cols-2 mb-4">
        <Pick label="State" value={st} onChange={setSt} opts={STATES.map((x) => ({ k: x, l: x }))} />
        <Choice label="Show" value={show} onChange={setShow} opts={[{ k: 'all', l: 'All' }, { k: 'eat', l: 'Eaten by foragers' }, { k: 'bad', l: 'Poisonous' }]} />
      </div>
      <div aria-live="polite">
        <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
          <strong style={{ color: 'var(--text-primary)' }}>{st}, {span}: {num(part(s.m, idx))} confirmed records, {p1(sh[mine])}% of the year.</strong>{' '}
          {rank === 1 ? `${cap} is the busiest season here.` : `${cap} ranks ${rank} of 4 here. The busiest season is ${SEASONS[top].name.toLowerCase()} with ${p1(sh[top])}%.`} {MONTHS[bestMonth]} is the strongest {season} month.
        </p>
        <Bars m={s.m} on={idx} height={64} label={`${st}: mushroom records by month, ${season} months marked`} />
        <h4 className="font-playfair text-base font-bold mt-5 mb-2" style={{ color: 'var(--text-primary)' }}>{show === 'all' ? `Recorded most in ${season}` : show === 'eat' ? `Eaten by foragers, among the ${s.top.length} most recorded` : `Poisonous, among the ${s.top.length} most recorded`}</h4>
        {list.length ? (
          <div className="grid gap-2 grid-cols-2 md:grid-cols-5">
            {list.map(([id, n]) => { const x = species[id]; const f = flagOf(x); return (
              <div key={id} className="rounded-xl overflow-hidden text-sm" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {x.p ? <img src={`/tools/species/${id}.jpg`} alt={`${label(x)} (${x.n})`} loading="lazy" width={240} height={150} style={{ width: '100%', height: 96, objectFit: 'cover', display: 'block' }} /> : <div style={{ height: 96, background: 'var(--accent-bg)' }} />}
                <div className="p-2">
                  <div className="font-semibold leading-tight" style={{ color: 'var(--text-primary)' }}>{label(x)}</div>
                  {x.c && <div className="text-xs italic" style={{ color: 'var(--text-faint)' }}>{x.n}</div>}
                  <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{num(n)} records</div>
                  {f && <div className="mt-1"><Tag color={f.c}>{f.t}</Tag></div>}
                </div>
              </div>) })}
          </div>
        ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>None of the {s.top.length} most recorded {season} species in {st} carries that label.</p>)}
        <h4 className="font-playfair text-base font-bold mt-5 mb-2" style={{ color: 'var(--text-primary)' }}>Mostly {season} species in {st}</h4>
        {s.own.length ? (
          <ul className="text-sm space-y-1" style={{ color: 'var(--text-muted)' }}>
            {s.own.map(([id, n, year]) => { const x = species[id]; const f = flagOf(x); return (
              <li key={id}><strong style={{ color: 'var(--text-primary)' }}>{label(x)}</strong>{x.c ? <i> ({x.n})</i> : null}: {Math.round((n / year) * 100)}% of its {num(year)} records here. {f && <Tag color={f.c}>{f.t}</Tag>}</li>) })}
          </ul>
        ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>No species with at least {s.min} records in {st} has half of them in {season}.</p>)}
      </div>
      <Note>Species with at least {s.min} confirmed records in {st} and half or more of them from {span}. Counts are photos that other users confirmed, read on {day(s.d)}. A card without a red label is not a statement that the mushroom can be eaten, and &quot;eaten by foragers&quot; is not advice to eat a wild find: only an expert with the mushroom in hand can confirm it.</Note>
    </Box>
  )
}

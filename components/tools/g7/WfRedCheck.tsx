'use client'

import { useState } from 'react'
import { Box, Pick, Choice, Bars, Note, Tag, MONTHS, STATES, RED as DANGER, AMBER, num } from './WfUi'
import { RED, COLORS, SPOTS, bad, type RedRow, type Color, type Spots } from './wfRed'

type Props = { counts: Record<string, Record<string, number>>; months: Record<string, number[]>; forms: Record<string, [number, number]>; start: string }
const ANY = { k: '', l: 'Not sure' }
const fit = (r: RedRow, a: { color: string; spots: string; ring: string; base: string; under: string }) => {
  const checks: [string, boolean | null][] = [
    ['cap color', a.color ? r.color.includes(a.color as Color) : null],
    ['spots', a.spots ? r.spots.includes(a.spots as Spots) : null],
    ['ring', a.ring ? r.ring.includes(a.ring as 'yes' | 'no') : null],
    ['stem base', a.base ? r.base.includes(a.base as 'bulb' | 'sack' | 'plain') : null],
    ['underside', a.under ? r.under === a.under : null],
  ]
  const asked = checks.filter(([, v]) => v !== null)
  return { yes: asked.filter(([, v]) => v).length, asked: asked.length, miss: asked.filter(([, v]) => !v).map(([n]) => n) }
}

/** Five features and a state in, the candidates that fit, best match first. `counts[state][k]` is confirmed records, `months[k]` the US records by month. */
export default function WfRedCheck({ counts, months, forms, start }: Props) {
  const [st, setSt] = useState(start); const [color, setColor] = useState('red'); const [spots, setSpots] = useState('white'); const [ring, setRing] = useState(''); const [base, setBase] = useState(''); const [under, setUnder] = useState('gills')
  const here = counts[st] ?? {}; const f = forms[st]; const named = f ? f[0] + f[1] : 0
  const formNote = named >= 20 ? `In ${st}, ${Math.round((f[0] / named) * 100)}% of the ${num(named)} records named to a color form are the yellow one.` : ''
  const rows = RED.map((r) => ({ r, f: fit(r, { color, spots, ring, base, under }), n: here[r.k] ?? 0 }))
    .filter((x) => x.f.miss.length <= 1 && !x.f.miss.includes('underside'))
    .sort((a, b) => a.f.miss.length - b.f.miss.length || b.n - a.n)
  const best = rows.filter((x) => x.f.miss.length === 0 && x.n > 0)
  return (
    <Box title="Red, orange or yellow cap: which mushroom is it?">
      <div className="grid gap-4 mb-4">
        <Choice label="Cap color" value={color} onChange={setColor} opts={COLORS} />
        <Choice label="Spots (warts) on the cap" value={spots} onChange={setSpots} opts={SPOTS} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Choice label="Ring on the stem" value={ring} onChange={setRing} opts={[{ k: 'yes', l: 'Yes' }, { k: 'no', l: 'No' }, ANY]} />
          <Choice label="Under the cap" value={under} onChange={setUnder} opts={[{ k: 'gills', l: 'Gills' }, { k: 'pores', l: 'Pores (sponge)' }]} />
        </div>
        <Choice label="Base of the stem, dug out" value={base} onChange={setBase} opts={[{ k: 'bulb', l: 'Bulb with rings or flakes' }, { k: 'sack', l: 'White sack' }, { k: 'plain', l: 'Plain or powdery' }, ANY]} />
        <Pick label="Your state" value={st} onChange={setSt} opts={STATES.map((s) => ({ k: s, l: s }))} />
      </div>
      <div aria-live="polite">
        <p className="text-sm font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
          {rows.length === 0 ? 'Nothing on our list fits those answers. Set one answer to "Not sure", or treat the mushroom as unknown.'
            : best.length ? `Best fit with records in ${st}: ${best[0].r.name} (${num(best[0].n)} confirmed ${best[0].n === 1 ? 'record' : 'records'}). ${bad(best[0].r.status) ? 'It is poisonous.' : ''}`
              : `${rows.length} ${rows.length === 1 ? 'candidate fits' : 'candidates fit'}, but none with every answer and a record in ${st}.`}
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {rows.map(({ r, f: m, n }) => (
            <div key={r.k} className="rounded-xl p-4 text-sm" style={{ background: 'var(--bg-secondary)', border: `1px solid ${bad(r.status) ? DANGER : 'var(--border)'}`, color: 'var(--text-muted)' }}>
              <div className="font-playfair text-lg font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>{r.name}</div>
              <div className="italic text-xs mb-2">{r.latin}</div>
              <div className="flex flex-wrap gap-2 mb-2"><Tag color={bad(r.status) ? DANGER : AMBER}>{r.status}</Tag><Tag>{m.miss.length ? `Fits all but ${m.miss[0]}` : m.asked ? `Fits ${m.yes} of ${m.asked} answers` : 'No answers yet'}</Tag></div>
              <p className="mb-2">{r.look} Cap {r.cap === 'not given by our source' ? 'size is not given by our source' : `${r.cap} wide`}.</p>
              <p className="mb-2"><strong style={{ color: 'var(--text-primary)' }}>{n ? `${num(n)} confirmed ${n === 1 ? 'record' : 'records'} in ${st}.` : `No confirmed record in ${st}.`}</strong> {r.where}</p>
              {months[r.k] && <Bars m={months[r.k]} on={[months[r.k].indexOf(Math.max(...months[r.k]))]} label={`${r.name}: US records by month, most in ${MONTHS[months[r.k].indexOf(Math.max(...months[r.k]))]}`} />}
              {r.k === 'fly' && formNote && <p className="mt-2">{formNote}</p>}
              <p className="mt-2" style={{ color: 'var(--text-primary)' }}>{r.why}</p>
            </div>
          ))}
        </div>
      </div>
      <Note>The checker sorts a short list by what you see. It cannot name your mushroom. Warts wash off in rain and colors fade, so a red cap with no spots can still be a fly agaric. If a child or a pet has eaten any of these, call Poison Control at 1-800-222-1222 or your vet right away.</Note>
    </Box>
  )
}

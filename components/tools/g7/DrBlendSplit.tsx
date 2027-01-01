'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'

export type SplitRow = { k: string; name: string; lo: number; hi: number; n: number }
const SHARE = [{ k: '0.1667', l: 'An even split: one sixth of the blend' }, { k: '0.25', l: 'A quarter of the blend' }, { k: '0.5', l: 'Half of the blend' }, { k: '1', l: 'All of it (the most it could be)' }, { k: '0.05', l: 'A small share: one twentieth' }]

/** What a blend total can and cannot tell you: milligrams of one mushroom under an assumed share, next to the daily amounts trials used. */
export default function DrBlendSplit({ total, caf, rows, mushrooms }: { total: number; caf: number; rows: SplitRow[]; mushrooms: number }) {
  const [k, setK] = useState(rows[0].k); const [share, setShare] = useState('0.1667'); const [cups, setCups] = useState('1')
  const row = rows.find((x) => x.k === k) ?? rows[0]; const c = pos(cups); const s = Number(share)
  const perCup = s === 0.1667 ? total / mushrooms : total * s; const day = perCup * c; const need = perCup > 0 ? row.lo / perCup : 0
  return (
    <Box title="How much of one mushroom could be in the blend?">
      <div className="grid gap-3 sm:grid-cols-3 mb-4">
        <Pick label="Mushroom" value={k} onChange={setK} opts={rows.map((x) => ({ k: x.k, l: x.name }))} />
        <Pick label="Share of the blend you assume" value={share} onChange={setShare} opts={SHARE} />
        <Num label="Cups a day" value={cups} onChange={setCups} />
      </div>
      {c > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
            <Tile big={`${fx(perCup)} mg`} small={`${row.name.toLowerCase()} per cup, if your assumption holds`} />
            <Tile big={`${fx(day)} mg`} small="per day at your cups" />
            <Tile big={`${fx(row.lo)} to ${fx(row.hi)} mg`} small={`a day in ${row.n} trials of ${row.name.toLowerCase()} alone`} />
            <Tile big={`${fx(need, 1)}`} small="cups to reach the lowest trial amount" />
          </div>
          <Line><Em>{day >= row.lo ? 'At this assumption your cups reach the lowest amount a trial used.' : 'At this assumption your cups stay below every trial amount.'}</Em> {fx(need, 1)} cups would carry about {fx(need * caf)} mg of caffeine at {caf} mg a cup{need * caf > 400 ? ', more than the 400 mg a day the FDA cites for most adults' : ''}.</Line>
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter your cups a day.</p>)}
      <Note>The label prints only the total for {mushrooms} mushrooms, so the share is your guess, not a fact. Trial amounts are what studies gave people, not advice on how much to take, and most trials used capsules or powders, not coffee.</Note>
    </Box>
  )
}

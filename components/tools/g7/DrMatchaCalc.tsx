'use client'

import { useState } from 'react'
import { MATCHAS, CAF } from './DrMatchaData'
import { Box, Pick, Num, Tile, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'

const LIMIT = 400
const stated = MATCHAS.filter((m) => m.caf)

/** Caffeine a day from a mushroom matcha (label figure) or from plain matcha (measured range per gram). */
export default function DrMatchaCalc() {
  const [id, setId] = useState(stated[0].id); const [g, setG] = useState('2'); const [cups, setCups] = useState('1')
  const plain = id === 'plain'; const m = stated.find((x) => x.id === id); const c = pos(cups); const grams = pos(g)
  const lo = plain ? grams * CAF.lo : m?.caf ?? 0; const hi = plain ? grams * CAF.hi : m?.caf ?? 0
  const day = (v: number) => v * c; const range = (a: number, b: number) => (Math.round(a) === Math.round(b) ? `${fx(a)} mg` : `${fx(a)} to ${fx(b)} mg`)
  return (
    <Box title="Matcha caffeine calculator">
      <div className="grid gap-3 sm:grid-cols-3 mb-4">
        <Pick label="Drink" value={id} onChange={setId} opts={[...stated.map((x) => ({ k: x.id, l: `${x.brand} ${x.name} (${x.caf} mg)` })), { k: 'plain', l: 'Plain matcha: type the grams' }]} />
        {plain && <Num label="Matcha per cup, grams" value={g} onChange={setG} />}
        <Num label="Cups a day" value={cups} onChange={setCups} />
      </div>
      {c > 0 && hi > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 md:grid-cols-3">
            <Tile big={range(lo, hi)} small="caffeine per cup" />
            <Tile big={range(day(lo), day(hi))} small="caffeine a day" />
            <Tile big={`${fx((day(hi) / LIMIT) * 100)}%`} small={`of ${LIMIT} mg a day, at the high end`} />
          </div>
          <Line>{plain ? <><Em>Measured matcha holds {CAF.lo} to {CAF.hi} mg of caffeine per gram.</Em> The spread comes from the leaf, the harvest and the brand, so a label figure beats this estimate when you have one.</> : <><Em>{m?.brand} states {m?.cafText}.</Em> That is the maker&apos;s figure, not a lab test of your bag.</>} {day(hi) > LIMIT ? `At the high end that passes the ${LIMIT} mg a day the FDA cites for most adults.` : `That stays under the ${LIMIT} mg a day the FDA cites for most adults.`}</Line>
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter your cups a day{plain ? ' and the grams of matcha' : ''}.</p>)}
      <Note>Arithmetic on label figures and published measurements. Count your other coffee, tea and soda too. If you are pregnant or take medicine, ask your doctor for your own limit.</Note>
    </Box>
  )
}

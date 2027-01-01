'use client'

import { useState } from 'react'
import { Box, Num, Tile, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'
import { FDA } from './DrDecafData'


/** A day of regular, mushroom and decaf coffee against a caffeine limit you set. */
export default function DrDecafCalc({ mushroomMg }: { mushroomMg: number }) {
  const [limit, setLimit] = useState(String(FDA.limit)); const [reg, setReg] = useState('1'); const [mush, setMush] = useState('1'); const [mg, setMg] = useState(String(mushroomMg)); const [dec, setDec] = useState('1')
  const L = pos(limit); const r = pos(reg); const m = pos(mush); const d = pos(dec); const per = pos(mg)
  const lo = r * FDA.regLo + m * per + d * FDA.decLo; const hi = r * FDA.regHi + m * per + d * FDA.decHi
  const swapLo = (r + d) * FDA.decLo + m * per; const swapHi = (r + d) * FDA.decHi + m * per
  return (
    <Box title="Daily caffeine: regular, mushroom and decaf">
      <div className="grid gap-3 grid-cols-2 md:grid-cols-5 mb-4">
        <Num label="Your daily limit, mg" value={limit} onChange={setLimit} />
        <Num label="Regular coffee, 12 oz mugs" value={reg} onChange={setReg} />
        <Num label="Mushroom coffee, cups" value={mush} onChange={setMush} />
        <Num label="Its caffeine per cup, mg" value={mg} onChange={setMg} />
        <Num label="Decaf, 8 oz cups" value={dec} onChange={setDec} />
      </div>
      <div aria-live="polite">
        <div className="grid gap-3 grid-cols-2 md:grid-cols-3">
          <Tile big={`${fx(lo)} to ${fx(hi)} mg`} small="caffeine in your day" />
          <Tile big={L ? `${fx((lo / L) * 100)}% to ${fx((hi / L) * 100)}%` : '-'} small="of your limit" />
          <Tile big={`${fx(swapLo)} to ${fx(swapHi)} mg`} small="if the regular mugs were decaf cups" />
        </div>
        <Line><Em>{L && hi > L ? (lo > L ? 'Over your limit, even at the low end.' : 'Could pass your limit at the high end.') : 'Under your limit at both ends.'}</Em> Decaf is counted at {FDA.decLo} to {FDA.decHi} mg a cup and regular coffee at {FDA.regLo} to {FDA.regHi} mg a 12 ounce mug, the ranges the FDA gives. The mushroom coffee uses the number you type.</Line>
      </div>
      <Note>The 400 mg starting value is the amount the FDA cites for most adults. It is not your personal limit. If you are pregnant, have a heart condition or take medicine that reacts with caffeine, use the number your doctor gave you.</Note>
    </Box>
  )
}

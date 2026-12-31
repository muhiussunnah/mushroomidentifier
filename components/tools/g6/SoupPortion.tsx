'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from './KUi'
import { fx, pos } from './kmath'

export type SoupPick = { id: number; name: string; form: 'condensed' | 'ready'; canG: number; kcal: number; na: number; fat: number; sat: number }

/** Calories, sodium and fat per portion of a dish made with canned cream of mushroom soup. */
export default function SoupPortion({ soups, start }: { soups: SoupPick[]; start: number }) {
  const [id, setId] = useState(String(start)); const [cans, setCans] = useState('1'); const [por, setPor] = useState('6')
  const s = soups.find((x) => String(x.id) === id) ?? soups[0]
  const p = pos(por) || 1; const g = (pos(cans) * s.canG) / p; const at = (v: number) => (v * g) / 100
  return (
    <Box title="Soup calories per portion">
      <div className="grid gap-3 sm:grid-cols-3 mb-4">
        <Pick label="Soup" value={id} onChange={setId} opts={soups.map((x) => ({ k: String(x.id), l: `${x.name}${x.form === 'ready' ? ' (ready to serve)' : ''}` }))} />
        <Num label="Cans you use" value={cans} onChange={setCans} />
        <Num label="Portions in the dish" value={por} onChange={setPor} step="1" />
      </div>
      <div className="grid gap-3 grid-cols-2" aria-live="polite">
        <Tile big={`${fx(at(s.kcal))} kcal`} small="per portion, from the soup alone" />
        <Tile big={`${fx(at(s.na))} mg`} small={`sodium per portion, ${fx((at(s.na) / 2300) * 100)}% of the 2,300 mg Daily Value`} />
        <Tile big={`${fx(at(s.fat), 1)} g`} small="fat per portion" />
        <Tile big={`${fx(s.kcal * s.canG / 100)} kcal`} small={`whole can (${fx(s.canG)} g), with ${fx(s.na * s.canG / 100)} mg sodium`} />
      </div>
      <Line><Em>Remember:</Em> this counts the soup only. {s.form === 'condensed' ? 'A 10.5 oz can of condensed soup goes in undiluted in most casseroles. If you eat it as soup, water adds nothing, but a can of milk does.' : 'Ready to serve soup is already diluted, so it is thinner in a casserole.'}</Line>
      <Note>Label values from USDA FoodData Central, worked out from the values per 100 g.</Note>
    </Box>
  )
}

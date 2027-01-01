'use client'

import { useState } from 'react'
import { Box, Pick, Tile, Note, Line, Em } from '@/components/tools/g6/KUi'
import { DISHES } from './kcEnoki'

const WHO = [{ k: 'all', l: 'Healthy adults and older children' }, { k: 'risk', l: 'Pregnant, 65 or older, or weak immune system' }]
const red: React.CSSProperties = { border: '2px solid #b42318', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }

/** When to add enoki to a dish and for how long, from published food agency advice. */
export default function KcEnokiTool() {
  const [dish, setDish] = useState('ramen'); const [who, setWho] = useState('all')
  const d = DISHES.find((x) => x.k === dish) ?? DISHES[0]
  const raw = d.k === 'raw'
  return (
    <Box title="When do the enoki go in?">
      <div className="grid gap-3 sm:grid-cols-2 mb-4">
        <Pick label="Dish or method" value={dish} onChange={setDish} opts={DISHES.map((x) => ({ k: x.k, l: x.l }))} />
        <Pick label="Who is eating" value={who} onChange={setWho} opts={WHO} />
      </div>
      <div aria-live="polite">
        {raw ? (
          <div className="rounded-xl p-4" style={red}>
            <div className="font-playfair text-xl font-bold mb-1">Cook them first</div>
            <p className="text-sm">{d.why}</p>
          </div>
        ) : (
          <>
            <Tile big={d.time} small="for the enoki itself" />
            <Line><Em>When to add:</Em> {d.add}.</Line>
            <Line>{d.why}</Line>
          </>
        )}
        {who === 'risk' && <div className="rounded-xl p-3 mt-3 text-sm" style={red}><Em>Higher risk:</Em> CDC and FDA say not to eat raw enoki at all and to cook it thoroughly. Canada&apos;s rule for this group is only thoroughly cooked enoki: 70 C (158 F) for at least 2 minutes. When in doubt, boil it.</div>}
        <Line><Em>Before and after:</Em> keep raw enoki away from food that will not be cooked, and wash hands, boards, knives and tongs that touched it.</Line>
      </div>
      <Note>Times are the minimums food agencies in Canada, Australia and New Zealand publish, or the time a named recipe uses. US agencies say &quot;cook thoroughly&quot; and give no number. Cooking lowers the risk. A recalled pack goes in the trash, cooked or not.</Note>
    </Box>
  )
}

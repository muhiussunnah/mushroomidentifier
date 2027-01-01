'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note } from '@/components/tools/g6/KUi'
import { fx, pos, spoon } from '@/components/tools/g6/kmath'
import { BASE, JARS, PROCESS, ML_PER_TBSP } from './kcPickle'

const Q = ['', '1/4', '1/2', '3/4']
/** Whole tablespoons as cups and spoons a cook can measure: 23 -> "1 1/4 cups + 3 tbsp". */
const measure = (tbsp: number) => {
  const q = Math.floor(tbsp / 4), rest = tbsp - q * 4, whole = Math.floor(q / 4), part = Q[q % 4]
  const cups = [whole || '', part].filter(Boolean).join(' ')
  return [cups ? `${cups} ${q > 4 ? 'cups' : 'cup'}` : '', rest ? `${rest} tbsp` : ''].filter(Boolean).join(' + ') || '0'
}
const ml = (tbsp: number) => `${fx(tbsp * ML_PER_TBSP)} ml`
/** Low-acid solids are rounded down, so a small batch never holds more onion or pimento than the tested share. */
const solid = (tbsp: number) => (tbsp >= 3 ? measure(Math.floor(tbsp)) : `${fx(Math.floor(tbsp * 3 * 2) / 2, 1)} tsp`)

/** The tested NCHFP recipe scaled to a number of half-pint jars, with the processing time for the reader's altitude. */
export default function KcBrineCalc() {
  const [jars, setJars] = useState('4'); const [alt, setAlt] = useState('a')
  const n = Math.min(36, Math.round(pos(jars))); const f = n / JARS
  const oz = Math.floor(BASE.mushroomOz * f); const vinegar = Math.ceil(BASE.vinegar * f - 1e-9), lemon = Math.ceil(BASE.lemon * f - 1e-9), oil = Math.round(BASE.oil * f)
  const p = PROCESS.find((x) => x.k === alt) ?? PROCESS[0]
  const lines: [string, string, string][] = n ? [
    ['Small whole button mushrooms', `${Math.floor(oz / 16) ? `${Math.floor(oz / 16)} lb ` : ''}${oz % 16 ? `${oz % 16} oz` : ''}`.trim(), `${fx(oz * 28.35)} g, no more`],
    ['Bottled lemon juice, for the simmering water', measure(lemon), ml(lemon)],
    ['White distilled vinegar, 5% acidity', measure(vinegar), `${ml(vinegar)}, rounded up, never down`],
    ['Olive or salad oil', measure(oil), ml(oil)],
    ['Oregano leaves', spoon(BASE.herb * f), ''],
    ['Dried basil leaves', spoon(BASE.herb * f), ''],
    ['Canning or pickling salt', spoon(BASE.salt * f), ''],
    ['Finely chopped onion', solid(BASE.onion * f), 'no more'],
    ['Diced pimento', solid(BASE.pimento * f), 'no more'],
    ['Garlic', `${n} quarter ${n === 1 ? 'clove' : 'cloves'}`, `1 per jar, from ${Math.ceil(n / 4)} ${Math.ceil(n / 4) === 1 ? 'clove' : 'cloves'}`],
    ['Black peppercorns', `${2 * n} to ${3 * n}`, '2 to 3 per jar'],
  ] : []
  return (
    <Box title="Pickled mushroom brine calculator">
      <div className="grid gap-3 grid-cols-2 mb-4">
        <Num label="Half-pint jars" value={jars} onChange={setJars} step="1" />
        <Pick label="Your altitude" value={alt} onChange={setAlt} opts={PROCESS.map((x) => ({ k: x.k, l: x.l }))} />
      </div>
      {n ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 mb-4">
            <Tile big={`${p.min} min`} small={`in a boiling-water canner at ${p.l}`} />
            <Tile big={`${fx(f * 100)}%`} small={`of the tested batch of ${JARS} jars`} />
          </div>
          <ul className="text-sm divide-y" style={{ color: 'var(--text-muted)', borderColor: 'var(--border)' }}>
            {lines.map(([what, amount, note]) => (
              <li key={what} className="py-2 flex flex-wrap justify-between gap-x-4" style={{ borderColor: 'var(--border)' }}>
                <span>{what}</span>
                <span className="text-right"><strong style={{ color: 'var(--text-primary)' }}>{amount}</strong>{note ? <span className="text-xs" style={{ color: 'var(--text-faint)' }}> ({note})</span> : null}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter a number of jars from 1 to 36.</p>)}
      <Note>Every amount is the tested recipe multiplied by your jars divided by {JARS}. Vinegar and lemon juice are rounded up to the next tablespoon, and mushrooms, onion and pimento are rounded down, so the share of acid never drops. Half-pint jars only: the source gives no time for pints. 1/2 inch headspace.</Note>
    </Box>
  )
}

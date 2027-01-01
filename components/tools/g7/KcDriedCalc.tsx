'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'

export type DriedOpt = { k: string; name: string; measured: boolean; kcal: number; protein: number; fiber: number | null; piece?: { l: string; g: number } }

/** Protein, calories and fiber in an amount of dried mushrooms, and the same after soaking. `soak` = soaked weight per unit of dry weight, from a grower's pack. */
export default function KcDriedCalc({ opts, soak, dv }: { opts: DriedOpt[]; soak: number; dv: number }) {
  const [k, setK] = useState(opts[0].k); const [amt, setAmt] = useState('15'); const [unit, setUnit] = useState('g')
  const o = opts.find((x) => x.k === k) ?? opts[0]
  const units = [{ k: 'g', l: 'grams' }, { k: 'oz', l: 'ounces' }, ...(o.piece ? [{ k: 'p', l: o.piece.l }] : [])]
  const u = units.some((x) => x.k === unit) ? unit : 'g'
  const g = pos(amt) * (u === 'oz' ? 28.3495 : u === 'p' && o.piece ? o.piece.g : 1)
  const protein = (o.protein * g) / 100, kcal = (o.kcal * g) / 100, fiber = o.fiber === null ? null : (o.fiber * g) / 100
  return (
    <Box title="Dried mushroom nutrition calculator">
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-4 mb-4">
        <div className="col-span-2"><Pick label="Dried mushroom" value={k} onChange={setK} opts={opts.map((x) => ({ k: x.k, l: `${x.name}${x.measured ? ' (USDA measured)' : ' (estimate)'}` }))} /></div>
        <Num label="Amount, dried" value={amt} onChange={setAmt} />
        <Pick label="Unit" value={u} onChange={setUnit} opts={units} />
      </div>
      {g > 0 ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-3">
            <Tile big={`${fx(protein, 1)} g`} small={`protein, ${fx((protein / dv) * 100)}% of the Daily Value`} />
            <Tile big={fx(kcal)} small="calories" />
            <Tile big={fiber === null ? 'no data' : `${fx(fiber, 1)} g`} small="fiber" />
          </div>
          <Line><Em>After soaking:</Em> about {fx(g * soak)} g on the plate ({fx((g * soak) / 28.3495, 1)} oz), with the same {fx(protein, 1)} g of protein. That is {fx(o.protein / soak, 1)} g of protein and {fx(o.kcal / soak)} calories per 100 g of soaked mushroom.</Line>
          {!o.measured && <Line><Em>Estimate:</Em> USDA has no dried record for this kind. The figures are its fresh record with the water taken down to 9.5%. For the two kinds USDA did measure, this math missed by a factor of about two, so read it as a rough guide.</Line>}
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter an amount.</p>)}
      <Note>Per 100 g values are USDA FoodData Central. Soaked weight uses 4 times the dry weight, the figure a grower prints on its pack. Some nutrients move into the soaking water, so use the liquid if you want them.</Note>
    </Box>
  )
}

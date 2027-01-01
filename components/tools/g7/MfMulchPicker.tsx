'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'
import type { Group, FreshRow } from './MfMulchData'

type Props = {
  /** The nine mulch groups of the Penn State trial, lowest count first. */
  groups: Group[]
  /** Fresh mushroom compost trial: percent of compost and percent fewer spore masses. */
  fresh: FreshRow[]
  /** Aged compost trial: percent fewer spore masses for the pooled 10 to 40% blends and for 100% compost. */
  agedCut: { blend: number; full: number }
  /** Square feet of white target the counts were made on. */
  target: number
}

const NEAR = [
  { k: 'house', l: 'Light siding, windows or a parked car within 20 ft' },
  { k: 'far', l: 'Nothing light-colored within 20 ft' },
]
const warn: React.CSSProperties = { border: '2px solid #8a5a00', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }
const calm: React.CSSProperties = { border: '1px solid var(--border-hover)', background: 'var(--accent-bg)', color: 'var(--text-primary)' }

/** Pick a mulch and a compost share: the trial count for that mulch, the measured cut for that blend, and the volumes for a bed. */
export default function MfMulchPicker({ groups, fresh, agedCut, target }: Props) {
  const [mulch, setMulch] = useState('pile'); const [near, setNear] = useState('house'); const [pct, setPct] = useState('40')
  const [len, setLen] = useState('20'); const [wid, setWid] = useState('4'); const [deep, setDeep] = useState('3')
  const stone = mulch === 'stone'
  const g = groups.find((x) => x.k === mulch)
  const rank = g ? groups.indexOf(g) + 1 : 0
  const best = groups[0]; const worst = groups[groups.length - 1]
  const share = Number(pct)
  const cut = fresh.find((r) => r.pct === share)?.cut ?? 0
  const cuFt = (pos(len) * pos(wid) * pos(deep)) / 12
  const compostFt = (cuFt * share) / 100
  const avoid = mulch === 'pile' || mulch === 'five' // the two groups the paper tells readers to avoid
  const opts = [...groups.map((x) => ({ k: x.k, l: x.name })), { k: 'stone', l: 'Stone, gravel or black plastic (no wood)' }]
  return (
    <Box title="Mulch picker and compost blend calculator">
      <div className="grid gap-3 sm:grid-cols-2 mb-4">
        <Pick label="Mulch you have or plan to buy" value={mulch} onChange={setMulch} opts={opts} />
        <Pick label="What is near the bed" value={near} onChange={setNear} opts={NEAR} />
      </div>
      <div className="rounded-xl p-4" style={avoid && near === 'house' ? warn : calm} aria-live="polite">
        {stone && <>
          <div className="font-playfair text-xl font-bold mb-1">No wood, no artillery fungus</div>
          <p className="text-sm">The Penn State authors call black plastic covered with stone the best control in critical spots. The Connecticut station lists stone, pea gravel, marble chips and black plastic for beds right next to homes and cars. University of Maine Extension says inorganic mulch does not support the fungus at all.</p>
        </>}
        {g && <>
          <div className="font-playfair text-xl font-bold mb-1">{g.name}: {fx(g.mean)} spore masses{g.n > 1 ? ' on average' : ''}</div>
          <p className="text-sm">Rank {rank} of {groups.length}, where 1 is the fewest. {g.n > 1 ? `The ${g.n} mulches of this kind ran from ${fx(g.min)} to ${fx(g.max)}.` : 'One mulch of this kind was tested.'} The counts are spore masses stuck to {target} sq ft of white wall after about 4 years.</p>
          <p className="text-sm mt-2">{g.says}</p>
          {g.k !== worst.k && <p className="text-sm mt-2">The worst group, {worst.name.toLowerCase()}, collected {fx(worst.mean / g.mean, 1)} times as many.</p>}
          {g.k === worst.k && <p className="text-sm mt-2">That is {fx(g.mean / best.mean, 1)} times the count on {best.name.toLowerCase()}.</p>}
          {near === 'house' && avoid && <p className="text-sm mt-2 font-semibold">The paper says to avoid this kind of mulch where artillery fungus matters. With light siding or a car in range, the options it points to are large bark nuggets, a mushroom compost blend, or stone over black plastic.</p>}
          {near === 'house' && !avoid && <p className="text-sm mt-2">Every mulch in the trial carried some spore masses by year 4. The authors advise replacing even the better mulches, or covering them with a fresh layer, on a regular basis.</p>}
          {near === 'far' && <p className="text-sm mt-2">With nothing light-colored in range, the fungus is one more decomposer in the mulch. The Connecticut station says it is not a pathogen of plants, animals or people.</p>}
        </>}
      </div>
      {!stone && <>
        <div className="grid gap-3 grid-cols-2 sm:grid-cols-4 mt-5 mb-4">
          <Pick label="Mushroom compost in the blend" value={pct} onChange={setPct} opts={fresh.map((r) => ({ k: String(r.pct), l: r.pct ? `${r.pct}%` : 'None' }))} />
          <Num label="Bed length, feet" value={len} onChange={setLen} />
          <Num label="Bed width, feet" value={wid} onChange={setWid} />
          <Num label="Depth, inches" value={deep} onChange={setDeep} />
        </div>
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-4">
            <Tile big={share ? `${cut}% fewer` : 'No change'} small="spore masses in the fresh compost trial" />
            <Tile big={`${fx(cuFt, 1)} cu ft`} small={`total, or ${fx(cuFt / 27, 2)} cu yd`} />
            <Tile big={`${fx(compostFt, 1)} cu ft`} small="mushroom compost" />
            <Tile big={`${fx(cuFt - compostFt, 1)} cu ft`} small="wood or bark mulch" />
          </div>
          <Line>
            {share === 0 && <>With no compost the trial plots were the baseline. <Em>The 40% blend cut spore masses by {fresh.find((r) => r.pct === 40)?.cut}%.</Em></>}
            {share > 0 && share < 100 && <><Em>At {share}% fresh mushroom compost by volume, the 2011 trial counted {cut}% fewer spore masses than on plain mulch.</Em> In the earlier trial with aged compost, the 10 to 40% blends together had {fx(agedCut.blend)}% fewer.</>}
            {share === 100 && <><Em>Pure mushroom compost had {cut}% fewer spore masses in the fresh trial and {fx(agedCut.full)}% fewer in the aged trial.</Em></>}
          </Line>
        </div>
      </>}
      <Note>Counts come from Penn State field plots in Pennsylvania. The 2005 blend trial used oak and hickory wood chips, so the cut on your mulch may differ. Volume is length times width times depth.</Note>
    </Box>
  )
}

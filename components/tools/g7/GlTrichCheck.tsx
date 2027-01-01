'use client'

import { useState } from 'react'
import { Note, Num, Panel, Pick } from '@/components/tools/g6/GrowUi'
import GlVerdict from './GlVerdict'
import { check } from './GlTrichData'

/** Where it grows, what it looks like, how many days and the smell in: what the sources say it is and what to do. */
export default function GlTrichCheck() {
  const [where, setWhere] = useState('block'); const [see, setSee] = useState('white'); const [days, setDays] = useState('2'); const [smell, setSmell] = useState('none'); const [stage, setStage] = useState('run')
  const d = Math.max(0, Math.min(60, Math.floor(Number(days) || 0)))
  const v = check({ where, see, days: d, smell, stage })
  const garden = where === 'garden'
  return (
    <Panel title="Green mold checker">
      <div className="grid gap-3 sm:grid-cols-2 mb-3">
        <Pick label="Where is it" value={where} set={setWhere} opts={[['block', 'Sawdust block or straw bag'], ['grain', 'Grain jar or spawn bag'], ['compost', 'Compost bed or casing'], ['garden', 'In a garden product I bought']]} />
        {!garden && <Pick label="What you see" value={see} set={setSee} opts={[['white', 'White patch, brighter or fluffier than the rest'], ['dots', 'White patch with the first green specks'], ['green', 'Green powdery patch'], ['wide', 'Green over much of the surface'], ['spots', 'Brown spots on the mushrooms']]} />}
      </div>
      {!garden && <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 mb-4">
        <Num label="Days since you first saw it" value={days} set={setDays} min="0" max="60" />
        <Pick label="Smell" value={smell} set={setSmell} opts={[['none', 'Fresh, like mushrooms'], ['coconut', 'Sweet, like coconut'], ['musty', 'Musty or earthy'], ['sour', 'Sour']]} />
        <Pick label="Stage" value={stage} set={setStage} opts={[['run', 'Still turning white'], ['fruit', 'Fruiting or between flushes']]} />
      </div>}
      <GlVerdict tone={v.tone} head={v.head} why={v.why} act={v.act} />
      <Note>The checker repeats what the sources on this page report. It cannot name a mold from a description, and only a lab can tell Trichoderma species apart.</Note>
    </Panel>
  )
}

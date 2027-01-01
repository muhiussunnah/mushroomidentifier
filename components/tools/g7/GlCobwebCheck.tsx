'use client'

import { useState } from 'react'
import { Note, Panel, Pick } from '@/components/tools/g6/GrowUi'
import GlVerdict from './GlVerdict'
import { cobweb } from './GlCobwebData'

/** Six looks in, one reading out: cobweb mold, maybe, or mushroom mycelium, with the source of each sign. */
export default function GlCobwebCheck() {
  const [color, setColor] = useState('gray'); const [build, setBuild] = useState('wispy'); const [speed, setSpeed] = useState('unknown'); const [where, setWhere] = useState('top'); const [fruit, setFruit] = useState('none'); const [air, setAir] = useState('unknown')
  const v = cobweb({ color, build, speed, where, fruit, air })
  return (
    <Panel title="Cobweb mold or mycelium?">
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 mb-4">
        <Pick label="1. Color" value={color} set={setColor} opts={[['white', 'Bright white, like the rest'], ['gray', 'Grayish, duller than the mycelium'], ['pink', 'Powdery, or with a pink tinge']]} />
        <Pick label="2. Build" value={build} set={setBuild} opts={[['flat', 'Dense or ropey, flat on the surface'], ['fluffy', 'Fluffy but low'], ['wispy', 'Thin wisps standing up, like a cobweb']]} />
        <Pick label="3. Growth in 24 hours" value={speed} set={setSpeed} opts={[['unknown', 'Not measured yet'], ['slow', 'Under 7 mm (1/4 in)'], ['mid', '7 to 10 mm'], ['fast', '10 to 20 mm (up to 3/4 in)'], ['race', 'More than 20 mm, or most of the surface']]} />
        <Pick label="4. Where it is" value={where} set={setWhere} opts={[['top', 'On the surface or over mushrooms'], ['deep', 'All through the substrate'], ['unknown', 'Hard to say']]} />
        <Pick label="5. Mushrooms it touches" value={fruit} set={setFruit} opts={[['none', 'No mushrooms yet, or they look fine'], ['rot', 'Soft, wet and brown'], ['spots', 'Brown spots on the caps']]} />
        <Pick label="6. Air in the tent or tub" value={air} set={setAir} opts={[['unknown', 'Not sure'], ['humid', 'Very humid with little fresh air'], ['fresh', 'Aired often']]} />
      </div>
      <GlVerdict tone={v.tone} head={v.head} why={v.why} act={v.act} sure={v.score >= 5 ? 'fairly sure' : v.score >= 3 ? 'not sure' : 'fairly sure it is not cobweb'} />
      <Note>The signs come from the factsheets listed below. The weighting is ours, and no checker can replace a look under a microscope.</Note>
    </Panel>
  )
}

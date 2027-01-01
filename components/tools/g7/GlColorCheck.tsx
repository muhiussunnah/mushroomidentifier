'use client'

import { useState } from 'react'
import { Note, Panel, Pick } from '@/components/tools/g6/GrowUi'
import GlVerdict from './GlVerdict'
import { LOOKS, extra } from './GlColorData'

/** The look, the smell and one day of change in: the likely cause, how far looks can be trusted, and what to do. */
export default function GlColorCheck() {
  const [look, setLook] = useState('green'); const [smell, setSmell] = useState('fresh'); const [change, setChange] = useState('unknown')
  const l = LOOKS.find((x) => x.k === look) ?? LOOKS[0]
  const more = extra({ look, smell, change }, l)
  const tone = more.length && l.tone === 'ok' ? 'watch' : l.tone
  return (
    <Panel title="Mycelium or mold? Pick what you see">
      <div className="grid gap-3 sm:grid-cols-3 mb-4">
        <div className="sm:col-span-3"><Pick label="What it looks like" value={look} set={setLook} opts={LOOKS.map((x) => [x.k, x.see])} /></div>
        <Pick label="Smell" value={smell} set={setSmell} opts={[['fresh', 'Fresh, like mushrooms'], ['musty', 'Damp or musty'], ['sour', 'Sour or rotten'], ['none', 'Cannot smell it (sealed)']]} />
        <div className="sm:col-span-2"><Pick label="Change over the last 24 hours" value={change} set={setChange} opts={[['unknown', 'I just noticed it'], ['same', 'No change'], ['fast', 'Much bigger overnight'], ['powder', 'Turned powdery or changed color']]} /></div>
      </div>
      <GlVerdict tone={tone} head={l.cause} sure={l.sure.toLowerCase()} why={[l.why, ...more]} act={l.act} />
      <p className="text-sm mt-3" style={{ color: 'var(--text-muted)' }}>Source for this line: {l.u ? <a href={l.u} target="_blank" rel="noopener nofollow" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{l.who}</a> : l.who}.</p>
      <Note>&quot;How sure&quot; is our own rating of how far the look alone can be trusted. A photo or a description cannot identify a mold.</Note>
    </Panel>
  )
}

'use client'

import { useState } from 'react'
import { Box, Pick, Num, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'
import { FOD_ROWS, MANNITOL, CUTOFF_G, DRIED_SHIITAKE_G, mannitolMg, type FodRow } from './KsFodmapData'

const HEAD: Record<string, string> = { high: 'High FODMAP', low: 'Low FODMAP at the stated serve', mid: 'Lower, but not low', none: 'Not published openly by Monash' }
const STYLE: Record<string, React.CSSProperties> = {
  high: { border: '2px solid #8a5a00', background: 'var(--bg-secondary)', color: 'var(--text-primary)' },
  mid: { border: '2px solid #8a5a00', background: 'var(--bg-secondary)', color: 'var(--text-primary)' },
  low: { border: '1px solid var(--border-hover)', background: 'var(--accent-bg)', color: 'var(--text-primary)' },
  none: { border: '1px solid var(--border-hover)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' },
}

/** Mushroom type and form in; Monash's open rating, the serve it states and the lab figures out, with a mannitol estimate for a portion where a lab value exists. */
export default function KsFodmapPick() {
  const [k, setK] = useState('button'); const [g, setG] = useState('75'); const [form, setForm] = useState('fresh'); const [caps, setCaps] = useState('2')
  const r = FOD_ROWS.find((x) => x.k === k) as FodRow
  const mg = mannitolMg(pos(g), form === 'fresh' ? MANNITOL.fresh : MANNITOL.blanched)
  const dry = pos(caps) * DRIED_SHIITAKE_G
  return (
    <Box title="Is this mushroom low FODMAP?">
      <div className="mb-4"><Pick label="Mushroom type and form" value={k} onChange={setK} opts={FOD_ROWS} /></div>
      <div className="rounded-xl p-4" style={STYLE[r.rating]} aria-live="polite">
        <div className="font-playfair text-xl font-bold mb-1">{HEAD[r.rating]}</div>
        <p className="text-sm"><strong>Serve Monash states openly:</strong> {r.serve}.</p>
        <p className="text-sm mt-2">{r.note}</p>
        <p className="text-sm mt-2">Sources: {r.src.map((s, i) => (<span key={s.u + s.t}>{i ? ', ' : ''}<a href={s.u} target="_blank" rel="noopener nofollow" className="font-bold underline">{s.t}</a></span>))}</p>
      </div>
      {k === 'button' && <div className="mt-4">
        <div className="grid gap-3 grid-cols-2"><Num label="Portion, grams" value={g} onChange={setG} /><Pick label="State" value={form} onChange={setForm} opts={[{ k: 'fresh', l: 'Fresh (738 mg per 100 g)' }, { k: 'blanched', l: 'Blanched in water (543 mg per 100 g)' }]} /></div>
        <div aria-live="polite"><Line><Em>About {fx(mg / 1000, 2)} g of mannitol</Em> in {fx(pos(g))} g, by one lab&apos;s measurement. That is {fx(mg / 1000 / CUTOFF_G, 1)} times the 0.20 g per serve that a 2023 review reports as the low FODMAP cut-off for mannitol.</Line></div>
      </div>}
      {k === 'shiitake' && <div className="mt-4">
        <div className="grid gap-3 grid-cols-2"><Num label="Dried shiitake caps" value={caps} onChange={setCaps} step="1" /></div>
        <div aria-live="polite"><Line><Em>About {fx(mannitolMg(dry, MANNITOL.shiitakeDryLo) / 1000, 2)} to {fx(mannitolMg(dry, MANNITOL.shiitakeDryHi) / 1000, 2)} g of mannitol</Em> in {fx(dry, 1)} g of dried shiitake (USDA weighs one dried cap at 3.6 g). The reported cut-off is 0.20 g per serve.</Line></div>
      </div>}
      <Note>Estimates multiply a published lab value by your portion. Mushrooms vary with variety, age and storage, and these are not Monash serving sizes. A dietitian trained in the FODMAP diet is the right guide for your own limits.</Note>
    </Box>
  )
}

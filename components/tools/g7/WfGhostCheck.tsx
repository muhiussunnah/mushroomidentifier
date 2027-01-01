'use client'

import { useState } from 'react'
import { Box, Pick, Choice, Note, Tag, MONTHS, STATES, num } from './WfUi'
import { PLANTS, HUES, FLOWERS, type Hue, type Flowers } from './wfGhost'

/** Color, flowers per stem and state in: ghost pipe or one of its look-alikes. `counts[state][k]` is confirmed records, `peak[k]` the top month in the US (0 to 11). */
export default function WfGhostCheck({ counts, peak, start }: { counts: Record<string, Record<string, number>>; peak: Record<string, number>; start: string }) {
  const [st, setSt] = useState(start); const [hue, setHue] = useState<string>('white'); const [fl, setFl] = useState<string>('one')
  const here = counts[st] ?? {}
  const rows = PLANTS.map((p) => ({ p, ok: (p.hue.includes(hue as Hue) ? 1 : 0) + (p.flowers === (fl as Flowers) ? 1 : 0), n: here[p.k] ?? 0 })).filter((x) => x.ok > 0).sort((a, b) => b.ok - a.ok || b.n - a.n)
  const full = rows.filter((x) => x.ok === 2)
  return (
    <Box title="Ghost pipe or a look-alike?">
      <div className="grid gap-4 mb-4">
        <Choice label="Color of the plant" value={hue} onChange={setHue} opts={HUES} />
        <Choice label="Flowers" value={fl} onChange={setFl} opts={FLOWERS} />
        <Pick label="Your state" value={st} onChange={setSt} opts={STATES.map((s) => ({ k: s, l: s }))} />
      </div>
      <div aria-live="polite">
        <p className="text-sm font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
          {full.length === 0 ? 'No plant on our list has both. The nearest ones are below.' : `${full.map((x) => x.p.name).join(' or ')} ${full.length === 1 ? 'fits' : 'fit'} both answers.${full[0].n ? ` ${full[0].p.name} has ${num(full[0].n)} confirmed records in ${st}.` : ` None has a confirmed record in ${st}.`}`}
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {rows.slice(0, 6).map(({ p, ok, n }) => (
            <div key={p.k} className="rounded-xl p-4 text-sm" style={{ background: 'var(--bg-secondary)', border: `1px solid ${ok === 2 ? 'var(--accent)' : 'var(--border)'}`, color: 'var(--text-muted)' }}>
              <div className="font-playfair text-lg font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>{p.name}</div>
              <div className="italic text-xs mb-2">{p.latin}</div>
              <div className="flex flex-wrap gap-2 mb-2"><Tag color={ok === 2 ? 'var(--accent)' : undefined}>{ok === 2 ? 'Fits both' : 'Fits one'}</Tag><Tag>{n ? `${num(n)} in ${st}` : `None in ${st}`}</Tag></div>
              <p className="mb-1">{p.tell}</p>
              <p><strong style={{ color: 'var(--text-primary)' }}>Height:</strong> {p.tall}. <strong style={{ color: 'var(--text-primary)' }}>Where:</strong> {p.where} Most US records in {MONTHS[peak[p.k]]}.</p>
            </div>
          ))}
        </div>
      </div>
      <Note>All of these are plants without green leaves. None is a mushroom. Counts are confirmed iNaturalist records. Please leave the plant where it grows. These plants live on fungi or on tree roots, and no reliable way to propagate ghost pipe is known.</Note>
    </Box>
  )
}

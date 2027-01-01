'use client'

import { useState } from 'react'
import { Box, Note } from '@/components/tools/g6/KUi'
import { LIKES, TASTES, gluText, type Like } from './kcTaste'

/** Pick a flavor you like and see which mushrooms our sources describe that way, with the measured glutamate next to each. */
export default function KcTastePick() {
  const [like, setLike] = useState<Like>('mild')
  const hit = TASTES.filter((t) => t.like.includes(like))
  return (
    <Box title="Which mushroom suits your taste?">
      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Flavor you like">
        {LIKES.map((l) => (
          <button key={l.k} type="button" onClick={() => setLike(l.k)} aria-pressed={like === l.k} className="px-4 rounded-lg text-sm font-semibold" style={{ minHeight: 44, border: '1px solid var(--border-hover)', background: like === l.k ? 'var(--accent)' : 'var(--bg-secondary)', color: like === l.k ? '#fff' : 'var(--text-primary)' }}>{l.l}</button>
        ))}
      </div>
      <ul className="space-y-3" aria-live="polite">
        {hit.map((t) => (
          <li key={t.k} className="rounded-xl p-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
            <div className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{t.name}</div>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t.note}. <span className="text-xs" style={{ color: 'var(--text-faint)' }}>({t.noteBy})</span></p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-faint)' }}>Free glutamate: {gluText(t)}{t.glu ? ' mg per 100 g' : ''}{t.gmp ? `. Guanylate: ${t.gmp} mg per 100 g` : ''}.</p>
          </li>
        ))}
      </ul>
      <Note>Glutamate and guanylate are the two compounds behind the savory taste called umami. Numbers are from the Umami Information Center and vary with the sample and the season.</Note>
    </Box>
  )
}

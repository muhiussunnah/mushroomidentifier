'use client'

/* Result box shared by the three contamination checkers (trichoderma, cobweb mold, mycelium or mold). */
const TONE: Record<string, React.CSSProperties> = {
  ok: { border: '1px solid var(--border-hover)', background: 'var(--accent-bg)' },
  watch: { border: '2px solid #8a5a00', background: 'var(--bg-secondary)' },
  bad: { border: '2px solid #b42318', background: 'var(--bg-secondary)' },
}

export default function GlVerdict({ tone, head, why, act, sure }: { tone: 'ok' | 'watch' | 'bad'; head: string; why: string[]; act: string[]; sure?: string }) {
  return (
    <div className="rounded-xl p-4" style={{ ...TONE[tone], color: 'var(--text-primary)' }} aria-live="polite">
      <div className="font-playfair text-xl font-bold mb-1">{head}</div>
      {sure && <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: 'var(--text-faint)' }}>How sure from looks alone: {sure}</p>}
      {why.map((w) => (<p key={w} className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>{w}</p>))}
      {act.length > 0 && <ul className="text-sm mt-2 space-y-1 list-disc pl-5">{act.map((a) => (<li key={a}>{a}</li>))}</ul>}
    </div>
  )
}

'use client'

import { useEffect, useState } from 'react'

export type Word = { w: string; say: string; alt?: string; wrong?: string }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const btn: React.CSSProperties = { background: 'var(--accent)', color: '#fff', border: 0 }

/** Buttons that read a mushroom name aloud with the browser's own US English voice. */
export default function Say({ words }: { words: Word[] }) {
  const [ok, setOk] = useState(true)
  const [slow, setSlow] = useState(false)
  useEffect(() => { setOk(typeof window !== 'undefined' && 'speechSynthesis' in window) }, [])
  const speak = (w: string) => {
    const s = window.speechSynthesis; s.cancel()
    const u = new SpeechSynthesisUtterance(w); u.lang = 'en-US'; u.rate = slow ? 0.55 : 0.9
    const v = s.getVoices().find((x) => x.lang === 'en-US'); if (v) u.voice = v
    s.speak(u)
  }
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <h3 className="font-playfair text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Hear mushroom names</h3>
        {ok && <label className="text-sm flex items-center gap-2" style={{ color: 'var(--text-muted)' }}><input type="checkbox" checked={slow} onChange={(e) => setSlow(e.target.checked)} /> Slow</label>}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {words.map((x) => (
          <div key={x.w} className="rounded-xl p-3 flex items-center gap-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
            {ok && <button type="button" onClick={() => speak(x.w)} className="rounded-full font-bold text-sm" style={{ ...btn, width: 40, height: 40, flexShrink: 0 }} aria-label={`Hear ${x.w}`}>▶</button>}
            <div><div className="font-semibold" style={{ color: 'var(--text-primary)' }}>{x.w}</div><div className="text-sm" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--accent)' }}>{x.say}</strong>{x.alt ? ` or ${x.alt}` : ''}</div></div>
          </div>))}
      </div>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>{ok ? 'The voice comes from your own device, so it can sound a little different from the respelling. Capitals mark the stressed part.' : 'This browser has no speech voice. Use the respellings: capitals mark the stressed part.'}</p>
    </div>
  )
}

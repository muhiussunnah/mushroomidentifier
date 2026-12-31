'use client'

import { useState } from 'react'

export type IRow = { k: string; name: string; latin: string; obs: number; href?: string; top: { n: string; l: string; c: number; e: string }[]; tox: { n: string; l: string; c: number } | null }

/** Search a mushroom by name, or search a look-alike to see every mushroom it is confused with. */
export default function LookIndex({ rows }: { rows: IRow[] }) {
  const [q, setQ] = useState('')
  const [only, setOnly] = useState(false)
  const k = q.trim().toLowerCase()
  const hit = (s: string) => s.toLowerCase().includes(k)
  const list = rows.filter((r) => (!only || r.tox) && (!k || hit(r.name) || hit(r.latin) || r.top.some((t) => hit(t.n) || hit(t.l)) || (r.tox && (hit(r.tox.n) || hit(r.tox.l)))))
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] items-end mb-4">
        <label className="block text-sm"><span className="block text-xs font-bold uppercase tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}>Mushroom or look-alike</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try morel, oyster or jack-o'-lantern" className="w-full px-3 py-2 rounded-lg text-base" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }} /></label>
        <label className="flex items-center gap-2 text-sm py-2" style={{ color: 'var(--text-primary)' }}><input type="checkbox" checked={only} onChange={(e) => setOnly(e.target.checked)} />Only with a poisonous twin</label>
      </div>
      <p className="text-sm mb-3" aria-live="polite" style={{ color: 'var(--text-muted)' }}>{list.length ? `${list.length} mushroom${list.length === 1 ? '' : 's'}` : 'Nothing matches. Try a shorter word.'}</p>
      <ul className="grid gap-3 sm:grid-cols-2 list-none p-0 m-0">
        {list.map((r) => (
          <li key={r.k} className="rounded-xl p-4 text-sm" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
            <p className="font-bold" style={{ color: 'var(--text-primary)' }}>{r.name} <span className="font-normal italic text-xs" style={{ color: 'var(--text-faint)' }}>{r.latin}</span></p>
            <ol className="mt-2 space-y-1 list-none p-0">
              {r.top.map((t) => (<li key={t.l} className="flex justify-between gap-3"><span>{t.n}{t.e && <strong style={{ color: '#b42318' }}> {t.e.toLowerCase()}</strong>}</span><span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{t.c.toLocaleString('en-US')}</span></li>))}
            </ol>
            {r.tox && !r.top.some((t) => t.l === r.tox!.l) && <p className="mt-2">Poisonous twin: <strong style={{ color: '#b42318' }}>{r.tox.n}</strong>, {r.tox.c}</p>}
            {r.href && <a href={r.href} className="inline-block mt-2 font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>How to tell them apart</a>}
          </li>
        ))}
      </ul>
    </div>
  )
}

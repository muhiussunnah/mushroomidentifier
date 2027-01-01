'use client'

import { useState } from 'react'

type Q = { id: string; label: string; o: [string, string][] }
export type CheckSp = { l: string; n: string; eat: string; tell: string; a: Record<string, string[]>; img: string | null }
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const TAG: Record<string, string> = { Deadly: '#8a1c12', Poisonous: '#b42318', Caution: '#8a5a00', 'Not eaten': '#4b5563', Eaten: '#1f6b3b' }

/** Answer what you can see; species that do not fit drop out with the reason. `only` replaces the closing line when the target alone is left (for finds that are not eaten and have no spore print). */
export default function LookCheck({ target, title, qs, sp, only: last }: { target: string; title: string; qs: Q[]; sp: CheckSp[]; only?: string }) {
  const [ans, setAns] = useState<Record<string, string>>({})
  const done = Object.values(ans).filter(Boolean).length
  const why = (x: CheckSp) => qs.filter((q) => ans[q.id] && !(x.a[q.id] ?? []).includes(ans[q.id])).map((q) => (q.o.find(([k]) => (x.a[q.id] ?? []).includes(k)) ?? ['', 'different'])[1])
  const rows = sp.map((x) => ({ x, no: why(x) }))
  const left = rows.filter((r) => !r.no.length); const out = rows.filter((r) => r.no.length)
  const bad = left.filter((r) => r.x.eat === 'Deadly' || r.x.eat === 'Poisonous')
  const only = left.length === 1 && left[0].x.l === target
  const msg = !done ? `${sp.length} species are possible. Answer what you can see.` : !left.length ? 'None of these fits all your answers. It may be another species, so treat it as unknown.' : only ? last ?? `Only ${left[0].x.n.toLowerCase()} is left. Confirm it with a spore print and a person who knows the species before anyone eats it.` : `${left.length} still fit${left.length === 1 ? 's' : ''}${bad.length ? `, and ${bad.length === 1 ? 'one of them is' : `${bad.length} of them are`} poisonous` : ''}. ${done < qs.length ? 'Answer another question to narrow it down.' : 'These answers cannot separate them.'}`
  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{title}</h3>
      <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>Skip any question you are not sure about.</p>
      <div className="space-y-4">
        {qs.map((q) => (
          <fieldset key={q.id}>
            <legend className="text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{q.label}</legend>
            <div className="flex flex-wrap gap-2">
              {q.o.map(([k, t]) => { const on = ans[q.id] === k; return (<button key={k} type="button" aria-pressed={on} onClick={() => setAns((a) => ({ ...a, [q.id]: on ? '' : k }))} className="px-3 py-2 rounded-lg text-sm text-left" style={{ background: on ? 'var(--accent)' : 'var(--bg-secondary)', color: on ? '#fff' : 'var(--text-primary)', border: '1px solid var(--border-hover)' }}>{t}</button>) })}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 mt-5 mb-3">
        <p className="text-sm font-semibold" aria-live="polite" style={{ color: bad.length && done ? '#b42318' : 'var(--text-primary)' }}>{msg}</p>
        {done > 0 && <button type="button" onClick={() => setAns({})} className="text-sm underline shrink-0" style={{ color: 'var(--accent)' }}>Start over</button>}
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 list-none p-0 m-0">
        {left.map(({ x }) => (
          <li key={x.l} className="flex gap-3 rounded-xl p-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
            {x.img && <img src={x.img} alt={`${x.n} (${x.l})`} width={84} height={84} loading="lazy" className="rounded-lg object-cover shrink-0" style={{ width: 84, height: 84 }} />}
            <div className="min-w-0"><p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{x.n} <span className="text-xs font-bold" style={{ color: TAG[x.eat] }}>{x.eat}</span></p><p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{x.tell}</p></div>
          </li>
        ))}
      </ul>
      {out.length > 0 && (
        <div className="mt-4"><p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: 'var(--text-faint)' }}>Ruled out</p>
          <ul className="text-sm space-y-1 list-none p-0 m-0">{out.map(({ x, no }) => (<li key={x.l} style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>{x.n}:</strong> {no[0].charAt(0).toLowerCase() + no[0].slice(1)}</li>))}</ul>
        </div>
      )}
    </div>
  )
}

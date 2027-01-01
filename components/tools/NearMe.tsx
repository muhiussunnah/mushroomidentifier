'use client'

import { useState } from 'react'
import { isZip, searchPlaces } from '@/components/tools/places'
import photoCredits from '@/lib/data/species-photos.json'

/* Live lookup against the public iNaturalist API, straight from the reader's browser. Nothing is sent to or stored by our server. */
const TAXA = '50814,152032,83737,53277'
const API = 'https://api.inaturalist.org/v1/'
const card: React.CSSProperties = { background: 'var(--bg-card)', border: '1px solid var(--border)' }
const field: React.CSSProperties = { background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-hover)' }
const btn: React.CSSProperties = { background: 'var(--accent)', color: '#fff', border: 0 }
/** Photos that may be shown on a site with ads: public domain, CC BY and CC BY-SA. Anything else falls back to our own licensed copy of the species. */
const OPEN = new Set(['cc0', 'pd', 'cc-by', 'cc-by-sa'])
const ours = photoCredits as Record<string, string>
function pick(id: number, p?: { medium_url?: string; attribution?: string; license_code?: string | null }): { img?: string; by?: string } {
  if (p?.medium_url && p.license_code && OPEN.has(p.license_code)) return { img: p.medium_url, by: p.attribution }
  return ours[id] ? { img: `/tools/species/${id}.jpg`, by: ours[id] } : {}
}
type Item = { id: number; name: string; latin: string; n: number; img?: string; by?: string }
type Where = { lat?: number; lng?: number; placeId?: number; label: string }

export default function NearMe() {
  const [q, setQ] = useState('')
  const [km, setKm] = useState('40')
  const [days, setDays] = useState('30')
  const [where, setWhere] = useState<Where | null>(null)
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [msg, setMsg] = useState('')
  const [items, setItems] = useState<Item[]>([])
  const [total, setTotal] = useState(0)
  const [others, setOthers] = useState<{ id: number; display_name: string }[]>([])

  async function run(w: Where, k = km, dd = days) {
    setState('loading'); setMsg(''); setWhere(w)
    try {
      const since = new Date(Date.now() - Number(dd) * 864e5).toISOString().slice(0, 10)
      const p = new URLSearchParams({ taxon_id: TAXA, verifiable: 'true', d1: since, per_page: '24', hrank: 'species' })
      if (w.placeId) p.set('place_id', String(w.placeId)); else { p.set('lat', String(w.lat)); p.set('lng', String(w.lng)); p.set('radius', k) }
      const r = await fetch(`${API}observations/species_counts?${p}`)
      if (!r.ok) throw new Error(String(r.status))
      const j = await r.json()
      setTotal(j.total_results)
      setItems(j.results.map((x: { count: number; taxon: { id: number; name: string; preferred_common_name?: string; default_photo?: { square_url?: string; medium_url?: string; attribution?: string; license_code?: string | null } } }) => ({
        id: x.taxon.id, latin: x.taxon.name, name: x.taxon.preferred_common_name ?? x.taxon.name, n: x.count,
        ...pick(x.taxon.id, x.taxon.default_photo),
      })))
      setState('done')
    } catch { setState('error'); setMsg('iNaturalist did not answer. Please try again in a minute.') }
  }
  function locate() {
    if (!('geolocation' in navigator)) { setState('error'); setMsg('This browser cannot share a location. Type a county or city instead.'); return }
    setState('loading'); setMsg(''); setOthers([])
    navigator.geolocation.getCurrentPosition(
      (pos) => run({ lat: Math.round(pos.coords.latitude * 10) / 10, lng: Math.round(pos.coords.longitude * 10) / 10, label: 'your area' }),
      () => { setState('error'); setMsg('No location shared. Type a county, city or state instead.') }, { timeout: 12000 },
    )
  }
  async function search(e: React.FormEvent) {
    e.preventDefault()
    if (q.trim().length < 3) { setState('error'); setMsg('Type at least three letters of a county, city or state.'); return }
    if (isZip(q)) { setState('error'); setMsg('ZIP codes do not work here. Type the county or city instead.'); return }
    setState('loading'); setMsg('')
    try {
      const [hit, ...rest] = (await searchPlaces(q)).map((x) => ({ id: x.id, display_name: x.label }))
      setOthers(rest)
      if (!hit) { setState('error'); setMsg('No place found with that name. Try the county name.'); return }
      await run({ placeId: hit.id, label: hit.display_name })
    } catch { setState('error'); setMsg('iNaturalist did not answer. Please try again in a minute.') }
  }

  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card}>
      <h3 className="font-playfair text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>What mushrooms are people finding near me?</h3>
      <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>Live from iNaturalist. Your location is rounded to about 7 miles and goes from your browser to iNaturalist only. We do not receive or store it.</p>
      <div className="flex flex-wrap gap-3 items-end mb-3">
        <button type="button" onClick={locate} className="px-4 py-2 rounded-lg font-semibold" style={btn}>Use my location</button>
        <form onSubmit={search} className="flex gap-2 flex-1" style={{ minWidth: 240 }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="or type a county, city or state" className="flex-1 px-3 py-2 rounded-lg text-base" style={{ ...field, minWidth: 0 }} aria-label="County, city or state" />
          <button type="submit" className="px-4 py-2 rounded-lg font-semibold" style={field}>Search</button>
        </form>
      </div>
      <div className="flex flex-wrap gap-4 text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
        <label>Period{' '}
          <select value={days} onChange={(e) => { setDays(e.target.value); if (where) run(where, km, e.target.value) }} className="px-2 py-1 rounded" style={field} aria-label="Period">
            <option value="7">last 7 days</option><option value="30">last 30 days</option><option value="90">last 90 days</option><option value="365">last 12 months</option>
          </select>
        </label>
        {!where?.placeId && (
          <label>Distance{' '}
            <select value={km} onChange={(e) => { setKm(e.target.value); if (where) run(where, e.target.value, days) }} className="px-2 py-1 rounded" style={field} aria-label="Distance">
              <option value="16">10 miles</option><option value="40">25 miles</option><option value="80">50 miles</option><option value="160">100 miles</option>
            </select>
          </label>
        )}
      </div>
      <div aria-live="polite">
        {state === 'loading' && <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Asking iNaturalist...</p>}
        {state === 'error' && <p className="text-sm font-semibold" style={{ color: '#b42318' }}>{msg}</p>}
        {state === 'done' && (
          <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{total.toLocaleString('en-US')} species</strong> recorded in {where?.label} in this period.{total === 0 ? ' Try a longer period or a wider distance.' : ` Showing the ${items.length} recorded most.`}
          </p>
        )}
        {state === 'done' && others.length > 0 && (
          <p className="text-sm mb-3 flex flex-wrap gap-2 items-center" style={{ color: 'var(--text-muted)' }}>
            Another place?
            {others.map((o) => (<button key={o.id} type="button" onClick={() => { setOthers((l) => l.filter((x) => x.id !== o.id)); run({ placeId: o.id, label: o.display_name }) }} className="px-2 py-1 rounded font-semibold" style={field}>{o.display_name}</button>))}
          </p>
        )}
        {state === 'done' && items.length > 0 && (
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
            {items.map((x) => (
              <a key={x.id} href={`https://www.inaturalist.org/taxa/${x.id}`} target="_blank" rel="noopener nofollow" className="rounded-xl overflow-hidden text-sm block" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }} title={x.by}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {x.img ? <img src={x.img} alt={`${x.name} (${x.latin})`} loading="lazy" style={{ width: '100%', height: 120, objectFit: 'cover', display: 'block' }} /> : <div style={{ height: 120, background: 'var(--accent-bg)' }} />}
                <div className="p-2"><div className="font-semibold leading-tight" style={{ color: 'var(--text-primary)' }}>{x.name.charAt(0).toUpperCase() + x.name.slice(1)}</div><div className="text-xs italic" style={{ color: 'var(--text-faint)' }}>{x.latin}</div><div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{x.n} record{x.n > 1 ? 's' : ''}</div></div>
              </a>
            ))}
          </div>
        )}
      </div>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>Includes finds that still wait for a second identification. A species on this list may be poisonous. Photos carry open licenses; hover a card for the credit.</p>
    </div>
  )
}

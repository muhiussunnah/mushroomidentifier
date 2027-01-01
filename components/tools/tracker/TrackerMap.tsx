'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type * as Leaflet from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './tracker.css'
import { card, field, labelCls } from '@/components/tools/ui'
import { isZip } from '@/components/tools/places'
import { GROUPS, PERIODS, SEASONS, dateText, fetchFinds, findPlaces, gridUrl, miles, milesText, type Box, type Filter, type Find } from './finds'
import { download, dueFor, fromGpx, isBackedUp, loadSpots, markBackup, newId, saveSpots, spotKey, toCsv, toGpx, today, type Spot } from './spots'
import { LAND, RAIN } from './layers'

type LatLng = { lat: number; lng: number }
type Draft = Omit<Spot, 'id'> & { id?: string }
type Props = { danger: Record<string, number>; names: string[]; photos: Record<string, string> }

const PIN_ZOOM = 8 // below this the map shows counts per square, from here on single finds
const US: [[number, number], [number, number]] = [[25, -124.5], [49.2, -67]]
const TREES = ['Oak', 'Elm', 'Ash', 'Apple or orchard', 'Beech', 'Birch', 'Maple', 'Cottonwood or poplar', 'Pine', 'Fir or spruce', 'Hemlock', 'Douglas fir', 'Mixed woods', 'Grass or lawn', 'Wood chips', 'Dead log or stump']
const USGS = 'https://basemap.nationalmap.gov/arcgis/rest/services/'
const btn: React.CSSProperties = { background: 'var(--accent)', color: '#fff', border: 0 }
const muted: React.CSSProperties = { color: 'var(--text-muted)' }
const faint: React.CSSProperties = { color: 'var(--text-faint)' }
const strongC: React.CSSProperties = { color: 'var(--text-primary)' }
const OPEN = new Set(['cc0', 'cc-by', 'cc-by-sa', 'pd'])
const WARN = ['This genus has deadly species', 'Known to be poisonous', 'Known to be deadly']
const btnCls = 'px-3 py-2 rounded-lg font-semibold text-sm'
const longDay = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

/** How far the real place can be from the pin, in words. */
function accText(f: Find) {
  if (f.hidden) return `Exact place hidden. The real spot can be about ${f.acc ? Math.max(1, Math.round(f.acc / 1609)) : 15} miles away.`
  if (f.acc === null) return 'The finder gave no accuracy for this pin.'
  return f.acc < 1000 ? `Pin is within about ${Math.max(10, Math.round((f.acc * 3.281) / 10) * 10)} feet.` : `Pin is within about ${(f.acc / 1609).toFixed(1)} miles.`
}

/** Hidden by the finder, or noted with an error of more than about two miles. */
const rough = (f: Find) => f.hidden || (f.acc ?? 0) > 3000

export default function TrackerMap({ danger, names, photos }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const lib = useRef<typeof Leaflet | null>(null)
  const map = useRef<Leaflet.Map | null>(null)
  const grid = useRef<Leaflet.TileLayer | null>(null)
  const base = useRef<Leaflet.TileLayer | null>(null)
  const over = useRef<{ land?: Leaflet.TileLayer; rain?: Leaflet.TileLayer }>({})
  const pins = useRef(new Map<number, Leaflet.Marker>())
  const spotPins = useRef(new Map<string, Leaflet.Marker>())
  const meMark = useRef<Leaflet.LayerGroup | null>(null)
  const draftPin = useRef<Leaflet.Marker | null>(null)
  const last = useRef<{ key: string; box: Box; complete: boolean } | null>(null)
  const abort = useRef<AbortController | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const file = useRef<HTMLInputElement>(null)

  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [filter, setFilter] = useState<Filter>({ group: 'all', when: 'd30', confirmed: false })
  const [photo, setPhoto] = useState(false)
  const [land, setLand] = useState(false)
  const [rain, setRain] = useState(false)
  const [tall, setTall] = useState(false)
  const [mode, setMode] = useState<'grid' | 'pins'>('grid')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [note, setNote] = useState('')
  const [finds, setFinds] = useState<Find[]>([])
  const [total, setTotal] = useState(0)
  const [show, setShow] = useState(8)
  const [q, setQ] = useState('')
  const [places, setPlaces] = useState<{ id: number; label: string; box: Box }[]>([])
  const [me, setMe] = useState<(LatLng & { acc: number }) | null>(null)
  const [tab, setTab] = useState<'finds' | 'spots'>('finds')
  const [spots, setSpots] = useState<Spot[]>([])
  const [backed, setBacked] = useState(true)
  const [removed, setRemoved] = useState<Spot | null>(null)
  const [placing, setPlacing] = useState(false)
  const [draft, setDraft] = useState<Draft | null>(null)

  const filterRef = useRef(filter); filterRef.current = filter
  const placingRef = useRef(placing); placingRef.current = placing

  /** 2 deadly, 1 poisonous, 0 a genus with deadly species, -1 not on our list. */
  const badOf = useCallback((f: Find) => Math.max(-1, ...f.taxa.map((t) => danger[t] ?? -1)), [danger])
  /** The finder's own photo when its license allows it, else our licensed photo of the species. */
  const photoOf = useCallback((f: Find): { src: string; by: string; own: boolean } | null => {
    if (f.img && f.license && OPEN.has(f.license)) return { src: f.img, by: f.by ?? '', own: true }
    const id = f.taxa[0]
    return photos[id] ? { src: `/tools/species/${id}.jpg`, by: photos[id], own: false } : null
  }, [photos])

  const startDraft = useCallback((at: LatLng, more: Partial<Draft> = {}) => {
    setPlacing(false); setTab('spots')
    setDraft((d) => (d && !more.name ? { ...d, lat: at.lat, lng: at.lng } : { name: '', date: today(), tree: '', notes: '', ...more, lat: at.lat, lng: at.lng }))
  }, [])

  /* ── Finds for the part of the map on screen ── */
  const load = useCallback(async (force = false) => {
    const m = map.current; if (!m) return
    if (m.getZoom() < PIN_ZOOM) {
      abort.current?.abort(); last.current = null
      pins.current.forEach((p) => p.remove()); pins.current.clear()
      setMode('grid'); setFinds([]); setTotal(0); setBusy(false); setErr('')
      if (grid.current && !m.hasLayer(grid.current)) grid.current.addTo(m)
      return
    }
    grid.current?.remove(); setMode('pins')
    const b = m.getBounds(); const at: Box = { n: b.getNorth(), s: b.getSouth(), e: b.getEast(), w: b.getWest() }
    const f = filterRef.current; const key = JSON.stringify(f); const l = last.current
    if (!force && l && l.key === key && l.complete && at.n <= l.box.n && at.s >= l.box.s && at.e <= l.box.e && at.w >= l.box.w) return
    abort.current?.abort(); const ctl = new AbortController(); abort.current = ctl
    setBusy(true); setErr('')
    try {
      const r = await fetchFinds(f, at, ctl.signal)
      last.current = { key, box: at, complete: r.total <= 200 }
      setFinds(r.finds); setTotal(r.total); setShow(8)
    } catch { if (!ctl.signal.aborted) { setErr('iNaturalist did not answer. Move the map or try again in a minute.'); last.current = null } }
    finally { if (abort.current === ctl) setBusy(false) }
  }, [])

  /* ── Map, once ── */
  useEffect(() => {
    let dead = false; let timer: ReturnType<typeof setTimeout>
    let m: Leaflet.Map | null = null
    const live = pins.current; const own = spotPins.current
    import('leaflet').then((mod) => {
      if (dead || !box.current) return
      const L = (mod.default ?? mod) as typeof Leaflet
      lib.current = L
      m = L.map(box.current, { minZoom: 2, maxZoom: 18, scrollWheelZoom: false, zoomSnap: 0.5, zoomControl: false })
      L.control.zoom({ position: 'bottomleft' }).addTo(m)
      m.attributionControl.setPrefix('<a href="https://leafletjs.com" rel="noopener nofollow" target="_blank">Leaflet</a>')
      m.fitBounds(US)
      base.current = L.tileLayer(`${USGS}USGSTopo/MapServer/tile/{z}/{y}/{x}`, { maxNativeZoom: 16, maxZoom: 18, attribution: 'Map: USGS, finds: <a href="https://www.inaturalist.org" rel="noopener nofollow" target="_blank">iNaturalist</a>' }).addTo(m)
      grid.current = L.tileLayer(gridUrl(filterRef.current), { maxZoom: 18, opacity: 0.85 }).addTo(m)
      m.on('focus', () => m?.scrollWheelZoom.enable()); m.on('blur', () => m?.scrollWheelZoom.disable())
      m.on('moveend', () => { clearTimeout(timer); timer = setTimeout(() => load(), 600) })
      m.on('click', (e: Leaflet.LeafletMouseEvent) => { if (placingRef.current) startDraft(e.latlng) })
      map.current = m
      setReady(true)
    }).catch(() => setFailed(true))
    const mine = loadSpots(); setSpots(mine); setBacked(isBackedUp(mine))
    return () => { dead = true; clearTimeout(timer); abort.current?.abort(); m?.remove(); map.current = null; live.clear(); own.clear(); draftPin.current = null; meMark.current = null; over.current = {}; setReady(false) }
  }, [load, startDraft])

  useEffect(() => { if (!ready) return; grid.current?.setUrl(gridUrl(filter)); load(true) }, [filter, ready, load])

  useEffect(() => {
    if (!ready || !base.current) return
    base.current.setUrl(`${USGS}${photo ? 'USGSImageryOnly' : 'USGSTopo'}/MapServer/tile/{z}/{y}/{x}`)
  }, [photo, ready])

  useEffect(() => {
    const L = lib.current; const m = map.current; if (!ready || !L || !m) return
    const set = (k: 'land' | 'rain', on: boolean, make: () => Leaflet.TileLayer) => { if (on) (over.current[k] ??= make()).addTo(m); else over.current[k]?.remove() }
    set('land', land, () => L.tileLayer(LAND.url, { maxNativeZoom: 14, maxZoom: 18, opacity: 0.55, attribution: 'Public land: BLM', zIndex: 3 }))
    set('rain', rain, () => L.tileLayer(RAIN.url, { maxNativeZoom: 9, maxZoom: 18, opacity: 0.5, attribution: 'Rain: NOAA MRMS via IEM', zIndex: 4 }))
  }, [land, rain, ready])

  useEffect(() => { const t = setTimeout(() => map.current?.invalidateSize(), 50); return () => clearTimeout(t) }, [tall])

  /* ── Pins of the finds ── */
  const popup = useCallback((f: Find) => {
    const el = document.createElement('div'); const bad = badOf(f); const ph = photoOf(f)
    const add = (tag: string, text: string, cls = '') => { const n = document.createElement(tag); n.textContent = text; if (cls) n.className = cls; el.appendChild(n); return n }
    if (ph) { const i = document.createElement('img'); i.src = ph.own ? ph.src.replace('/square.', '/small.') : ph.src; i.alt = `${f.name} (${f.latin})`; el.appendChild(i) }
    const t = add('p', ''); const b = document.createElement('strong'); b.textContent = f.name; const i = document.createElement('em'); i.textContent = f.latin; t.append(b, document.createElement('br'), i)
    if (bad >= 0) add('p', WARN[bad], bad ? 'mt-bad' : 'mt-care')
    add('p', `${dateText(f.date)}. ${f.confirmed ? 'Name confirmed by others.' : 'Name not confirmed yet.'}`)
    add('p', accText(f))
    const s = add('button', 'Save to my spots') as HTMLButtonElement; s.type = 'button'
    s.onclick = () => { map.current?.closePopup(); startDraft(f, { name: f.name, date: f.date || today(), notes: `Found by someone else, see inaturalist.org/observations/${f.id}` }) }
    const a = add('a', 'Open on iNaturalist') as HTMLAnchorElement; a.href = `https://www.inaturalist.org/observations/${f.id}`; a.target = '_blank'; a.rel = 'noopener nofollow'
    if (ph) add('p', `${ph.own ? 'Photo' : 'Example photo, not this find'}: ${ph.by}`, 'mt-small').style.marginTop = '6px'
    return el
  }, [badOf, photoOf, startDraft])

  useEffect(() => {
    const L = lib.current; const m = map.current; if (!ready || !L || !m || mode !== 'pins') return
    const now = new Set(finds.map((f) => f.id))
    pins.current.forEach((p, id) => { if (!now.has(id) && !p.isPopupOpen()) { p.remove(); pins.current.delete(id) } })
    for (const f of finds) {
      if (pins.current.has(f.id)) continue
      const bad = badOf(f)
      const icon = L.divIcon({ className: '', iconSize: [24, 24], html: `<span class="mt-pin${bad > 0 ? ' bad' : ''}${rough(f) ? ' rough' : ''}"><i></i></span>` })
      pins.current.set(f.id, L.marker([f.lat, f.lng], { icon, title: `${f.name}, ${dateText(f.date)}`, alt: `${f.name}, ${dateText(f.date)}${bad > 0 ? ', known to be poisonous' : ''}`, zIndexOffset: bad > 0 ? 200 : 0 }).bindPopup(() => popup(f), { maxWidth: 230, minWidth: 210 }).addTo(m))
    }
  }, [finds, mode, ready, badOf, popup])

  /* ── Own spots ── */
  const keep = useCallback((list: Spot[]) => {
    setSpots(list); setBacked(list.length === 0 || isBackedUp(list))
    if (!saveSpots(list)) setErr('This browser did not let us store the spot. Download the GPX file below before you close the page.')
  }, [])
  const edit = useCallback((s: Spot) => { map.current?.closePopup(); setTab('spots'); setPlacing(false); setDraft({ ...s }); map.current?.setView([s.lat, s.lng], Math.max(map.current.getZoom(), 13)) }, [])

  useEffect(() => {
    const L = lib.current; const m = map.current; if (!ready || !L || !m) return
    spotPins.current.forEach((p) => p.remove()); spotPins.current.clear()
    for (const s of spots) {
      if (draft?.id === s.id) continue
      const due = dueFor(s)
      const el = document.createElement('div'); const p = document.createElement('p'); const b = document.createElement('strong'); b.textContent = s.name; p.append(b, document.createElement('br'), `${s.date ? dateText(s.date) : 'No date'}${s.tree ? `, ${s.tree.toLowerCase()}` : ''}`); el.appendChild(p)
      if (s.notes) { const n = document.createElement('p'); n.textContent = s.notes; el.appendChild(n) }
      const e = document.createElement('button'); e.type = 'button'; e.textContent = 'Edit'; e.onclick = () => edit(s); el.appendChild(e)
      spotPins.current.set(s.id, L.marker([s.lat, s.lng], { icon: L.divIcon({ className: '', iconSize: [32, 32], iconAnchor: [16, 31], popupAnchor: [0, -28], html: `<span class="mt-drop${due?.now ? ' due' : ''}"></span>` }), title: `My spot: ${s.name}`, alt: `My spot: ${s.name}`, zIndexOffset: 600 }).bindPopup(el, { maxWidth: 230, minWidth: 210 }).addTo(m))
    }
  }, [spots, ready, draft?.id, edit])

  useEffect(() => {
    const L = lib.current; const m = map.current; if (!ready || !L || !m) return
    if (!draft) { draftPin.current?.remove(); draftPin.current = null; return }
    if (!draftPin.current) {
      const p = L.marker([draft.lat, draft.lng], { draggable: true, icon: L.divIcon({ className: '', iconSize: [32, 32], iconAnchor: [16, 31], html: '<span class="mt-drop draft"></span>' }), title: 'Drag to the exact place', alt: 'New spot, drag to the exact place', zIndexOffset: 900 }).addTo(m)
      p.on('dragend', () => { const at = p.getLatLng(); setDraft((d) => (d ? { ...d, lat: at.lat, lng: at.lng } : d)) })
      draftPin.current = p
    } else draftPin.current.setLatLng([draft.lat, draft.lng])
  }, [draft, ready])
  const drafting = !!draft
  useEffect(() => { if (drafting) form.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }, [drafting])

  /* ── Actions ── */
  function locate(then?: (at: LatLng) => void) {
    setErr(''); setNote('Looking for your position...')
    if (!('geolocation' in navigator)) { setNote(''); setErr('This browser cannot share a location. Type a place or tap the map instead.'); return }
    navigator.geolocation.getCurrentPosition((pos) => {
      const at = { lat: pos.coords.latitude, lng: pos.coords.longitude }; const acc = pos.coords.accuracy
      const L = lib.current; const m = map.current; setNote(''); setMe({ ...at, acc }); if (!L || !m) return
      meMark.current?.remove()
      meMark.current = L.layerGroup([L.circle(at, { radius: acc, color: '#1d4ed8', weight: 1, fillOpacity: 0.08, interactive: false }), L.circleMarker(at, { radius: 7, color: '#fff', weight: 3, fillColor: '#1d4ed8', fillOpacity: 1, interactive: false })]).addTo(m)
      m.setView(at, then ? 15 : 11); then?.(at)
    }, (e) => {
      setNote('')
      setErr(e.code === 1 ? 'Location is switched off for this site. Allow it in your browser, or type a place instead.' : 'Your position was not found. Try again outside, or type a place instead.')
    }, { enableHighAccuracy: !!then, timeout: 15000, maximumAge: then ? 0 : 60000 })
  }
  function go(p: { label: string; box: Box }) {
    const m = map.current; if (!m) return
    const b: [[number, number], [number, number]] = [[p.box.s, p.box.w], [p.box.n, p.box.e]]
    m.fitBounds(b, { maxZoom: 14 })
    // A county should show pins on a small phone too. A whole state stays on the squares.
    if (m.getZoom() < PIN_ZOOM && (p.box.n - p.box.s) * (p.box.e - p.box.w) < 8) m.setView([(p.box.n + p.box.s) / 2, (p.box.e + p.box.w) / 2], PIN_ZOOM)
    setNote(`Showing ${p.label}.`)
  }
  async function search(e: React.FormEvent) {
    e.preventDefault()
    if (q.trim().length < 3) { setErr('Type at least three letters of a county, park or state.'); return }
    if (isZip(q)) { setErr('ZIP codes do not work here. Type the county or a park instead.'); return }
    setErr(''); setNote('Searching...')
    try { const r = await findPlaces(q.trim()); setNote(''); setPlaces(r.slice(1)); if (r[0]) go(r[0]); else setErr('No place found with that name. Try the county and the state, like Lane County, OR.') }
    catch { setNote(''); setErr('The place search did not answer. Please try again in a minute.') }
  }
  function open(pin: Leaflet.Marker | undefined, at: LatLng) {
    const m = map.current; if (!m) return
    box.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    m.setView([at.lat, at.lng], Math.max(m.getZoom(), 14)); pin?.openPopup()
  }
  function submit(e: React.FormEvent) {
    e.preventDefault(); if (!draft) return
    const s: Spot = { ...draft, name: draft.name.trim() || 'Unknown mushroom', notes: draft.notes.trim(), id: draft.id ?? newId() }
    if (!spots.length) navigator.storage?.persist?.().catch(() => undefined)
    keep(draft.id ? spots.map((x) => (x.id === s.id ? s : x)) : [s, ...spots]); setDraft(null); setRemoved(null)
    setNote(`Saved: ${s.name}.`)
  }
  function remove(s: Spot) { keep(spots.filter((x) => x.id !== s.id)); setRemoved(s); if (draft?.id === s.id) setDraft(null) }
  function backup() { download(`mushroom-spots-${today()}.gpx`, toGpx(spots), 'application/gpx+xml'); markBackup(spots); setBacked(true) }
  async function restore(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; e.target.value = ''; if (!f) return
    const got = fromGpx(await f.text())
    if (!got) { setNote(''); setErr('That file is not a GPX file. Nothing was changed.'); return }
    const have = new Set(spots.map(spotKey)); const fresh = got.filter((s) => { const k = spotKey(s); if (have.has(k)) return false; have.add(k); return true })
    if (fresh.length) keep([...fresh, ...spots])
    setErr(''); setNote(got.length ? `${fresh.length} spot${fresh.length === 1 ? '' : 's'} added${got.length > fresh.length ? `, ${got.length - fresh.length} already here` : ''}.` : 'This GPX file holds no waypoints.')
    if (fresh.length) { setTab('spots'); map.current?.fitBounds(fresh.map((s) => [s.lat, s.lng] as [number, number]), { maxZoom: 13, padding: [30, 30] }) }
  }

  const list = useMemo(() => (me ? [...finds].sort((a, b) => miles(me, a) - miles(me, b)) : finds), [finds, me])
  const mine = useMemo(() => spots.map((s) => ({ s, due: dueFor(s) })).sort((a, b) => Number(!!b.due?.now) - Number(!!a.due?.now) || b.s.date.localeCompare(a.s.date)), [spots])
  const dueNow = mine.filter((x) => x.due?.now).length
  const what = GROUPS.find((g) => g.k === filter.group)?.label.replace(/ \(.*$/, '') ?? ''
  const when = [...PERIODS, ...SEASONS].find((p) => p.k === filter.when)?.label ?? ''
  const status = failed ? 'The map did not load. Please reload the page.' : !ready ? 'Loading the map...' : busy ? 'Loading finds...' : mode === 'grid' ? 'Darker squares hold more finds. Zoom in, search a place or use your location to see single pins.'
    : total === 0 ? 'No finds here in this period. Zoom out, or choose a longer period.' : total > finds.length ? `Showing the ${finds.length} newest of ${total.toLocaleString('en-US')} finds. Zoom in for the rest.` : `${total} find${total === 1 ? '' : 's'} on this map.`

  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card} id="tracker">
      <h3 className="font-playfair text-xl font-bold mb-3" style={strongC}>Live mushroom map and spot tracker</h3>
      <div className="flex flex-wrap gap-3 mb-3">
        <button type="button" onClick={() => locate()} className={btnCls} style={btn}>Use my location</button>
        <form onSubmit={search} className="flex gap-2 flex-1" style={{ minWidth: 230 }} role="search">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Lane County, OR" className="flex-1 px-3 py-2 rounded-lg text-base" style={{ ...field, minWidth: 0 }} aria-label="County, park or state" />
          <button type="submit" className={btnCls} style={field}>Go</button>
        </form>
      </div>
      {places.length > 0 && <p className="text-sm mb-3 flex flex-wrap gap-2 items-center" style={muted}>Another place?{places.map((p) => <button key={p.id} type="button" onClick={() => { go(p); setPlaces((l) => l.filter((x) => x.id !== p.id)) }} className="px-2 py-1 rounded font-semibold" style={field}>{p.label}</button>)}</p>}
      <div className="grid gap-3 grid-cols-2 md:grid-cols-3 mb-3">
        <label style={muted}><span className={labelCls}>Mushroom</span><select value={filter.group} onChange={(e) => setFilter({ ...filter, group: e.target.value })} className="w-full px-2 py-2 rounded-lg text-base" style={field}>{GROUPS.map((g) => <option key={g.k} value={g.k}>{g.label}</option>)}</select></label>
        <label style={muted}><span className={labelCls}>When</span><select value={filter.when} onChange={(e) => setFilter({ ...filter, when: e.target.value })} className="w-full px-2 py-2 rounded-lg text-base" style={field}>{PERIODS.map((p) => <option key={p.k} value={p.k}>{p.label}</option>)}<optgroup label="Plan ahead">{SEASONS.map((p) => <option key={p.k} value={p.k}>{p.label}</option>)}</optgroup></select></label>
        <label style={muted} className="col-span-2 md:col-span-1"><span className={labelCls}>Background</span><select value={photo ? 'photo' : 'topo'} onChange={(e) => setPhoto(e.target.value === 'photo')} className="w-full px-2 py-2 rounded-lg text-base" style={field}><option value="topo">Topo map</option><option value="photo">Aerial photo</option></select></label>
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm mb-3" style={muted}>
        <label className="inline-flex items-center gap-2"><input type="checkbox" checked={land} onChange={(e) => setLand(e.target.checked)} style={{ width: 18, height: 18 }} />Public land</label>
        <label className="inline-flex items-center gap-2"><input type="checkbox" checked={rain} onChange={(e) => setRain(e.target.checked)} style={{ width: 18, height: 18 }} />Rain, last 3 days</label>
        <label className="inline-flex items-center gap-2"><input type="checkbox" checked={filter.confirmed} onChange={(e) => setFilter({ ...filter, confirmed: e.target.checked })} style={{ width: 18, height: 18 }} />Confirmed names only</label>
      </div>
      <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border-hover)' }}>
        {/* Leaflet adds its own classes to the inner div, so React may only change the outer one. */}
        <div className={`mt-map${tall ? ' tall' : ''}${placing ? ' placing' : ''}`}><div ref={box} className="mt-canvas" role="region" aria-label="Map of mushroom finds" />
          {placing && (
            <div className="mt-tip" role="status">
              <p>Tap the map where the mushroom grew. Are you standing there now?</p>
              <button type="button" onClick={() => locate((at) => startDraft(at))} className={`${btnCls} mr-2`} style={btn}>I am at the spot</button>
              <button type="button" onClick={() => setPlacing(false)} className={btnCls} style={field}>Cancel</button>
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-wrap items-start justify-between gap-2 mt-2 text-sm">
        <p aria-live="polite" style={{ ...muted, flex: '1 1 220px' }}>{status}</p>
        <button type="button" onClick={() => setTall(!tall)} className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{tall ? 'Smaller map' : 'Bigger map'}</button>
      </div>
      <div aria-live="polite">
        {err && <p className="text-sm font-semibold mt-1" style={{ color: '#b42318' }}>{err}</p>}
        {note && <p className="text-sm font-semibold mt-1" style={{ color: 'var(--accent)' }}>{note}</p>}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-3" style={muted}>
        <span className="mt-key"><span className="mt-pin"><i /></span>Find</span>
        <span className="mt-key"><span className="mt-pin bad"><i /></span>Known poisonous</span>
        <span className="mt-key"><span className="mt-pin rough"><i /></span>Place hidden or vague</span>
        <span className="mt-key"><span className="mt-drop" />My spot</span>
        <span className="mt-key"><span className="mt-drop due" />My spot, time to look</span>
      </div>
      {land && <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-3" style={muted}><strong style={strongC}>Public land:</strong>{LAND.key.map((k) => <span key={k.label} className="mt-key"><span className="mt-sw" style={{ background: k.color }} />{k.label}</span>)}<span>No color: private land, or not in the federal list.</span></div>}
      {rain && <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-3" style={muted}><strong style={strongC}>Rain in 72 hours:</strong>{RAIN.key.map((k) => <span key={k.label} className="mt-key"><span className="mt-sw" style={{ background: k.color }} />{k.label}</span>)}</div>}

      <div className="mt-5 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
        {!draft && !placing && <button type="button" onClick={() => { setPlacing(true); setNote(''); box.current?.scrollIntoView({ block: 'center', behavior: 'smooth' }) }} disabled={!ready} className={btnCls} style={btn}>Save a spot of my own</button>}
        {placing && <p className="text-sm font-semibold" style={strongC}>Now tap the place on the map above.</p>}
        {draft && (
          <form ref={form} onSubmit={submit} className="rounded-xl p-4" style={{ background: 'var(--accent-bg)' }}>
            <p className="font-semibold mb-3" style={strongC}>{draft.id ? 'Edit this spot' : 'New spot'} <span className="text-xs font-normal" style={muted}>({draft.lat.toFixed(5)}, {draft.lng.toFixed(5)}). Drag the blue pin to correct it.</span></p>
            <div className="grid gap-3 md:grid-cols-3">
              <label style={muted}><span className={labelCls}>Mushroom</span><input list="mt-names" value={draft.name} maxLength={80} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="For example, morel" className="w-full px-3 py-2 rounded-lg text-base" style={field} /><datalist id="mt-names">{names.map((n) => <option key={n} value={n} />)}</datalist></label>
              <label style={muted}><span className={labelCls}>Date found</span><input type="date" value={draft.date} max={today()} onChange={(e) => setDraft({ ...draft, date: e.target.value })} className="w-full px-3 py-2 rounded-lg text-base" style={field} /></label>
              <label style={muted}><span className={labelCls}>Tree or ground</span><select value={draft.tree} onChange={(e) => setDraft({ ...draft, tree: e.target.value })} className="w-full px-2 py-2 rounded-lg text-base" style={field}><option value="">Not noted</option>{(draft.tree && !TREES.includes(draft.tree) ? [draft.tree, ...TREES] : TREES).map((t) => <option key={t}>{t}</option>)}</select></label>
            </div>
            <label style={muted} className="block mt-3"><span className={labelCls}>Notes</span><textarea value={draft.notes} maxLength={500} rows={2} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} placeholder="How many, how to get there, who to ask" className="w-full px-3 py-2 rounded-lg text-base" style={field} /></label>
            <div className="flex gap-2 mt-3"><button type="submit" className={btnCls} style={btn}>{draft.id ? 'Save changes' : 'Save spot'}</button><button type="button" onClick={() => setDraft(null)} className={btnCls} style={field}>Cancel</button></div>
          </form>
        )}
      </div>

      <div className="flex gap-2 mt-5 mb-3" role="group" aria-label="Lists">
        {([['finds', `On this map (${mode === 'pins' ? finds.length : 0})`], ['spots', `My spots (${spots.length})${dueNow ? `, ${dueNow} due` : ''}`]] as const).map(([k, t]) => (
          <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={btnCls} style={tab === k ? btn : field}>{t}</button>
        ))}
      </div>

      {tab === 'finds' && (mode === 'grid' || !finds.length
        ? <p className="text-sm" style={muted}>{mode === 'grid' ? 'Zoom in to a county or a park and the finds appear here, newest first.' : 'Nothing to list for this part of the map.'}</p>
        : (<>
          <p className="text-xs mb-2" style={faint}>{what}, {when.toLowerCase()}, {me ? 'nearest to you first' : 'newest first'}.</p>
          <ul className="grid gap-2 md:grid-cols-2" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {list.slice(0, show).map((f) => { const bad = badOf(f); const ph = photoOf(f); return (
              <li key={f.id} className="flex gap-3 rounded-xl p-2 text-sm" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {ph ? <img src={ph.src} alt={`${f.name} (${f.latin})`} title={`${ph.own ? 'Photo' : 'Example photo'}: ${ph.by}`} loading="lazy" width={72} height={72} style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 8, flex: 'none' }} /> : <span aria-hidden style={{ width: 72, height: 72, borderRadius: 8, background: 'var(--accent-bg)', flex: 'none' }} />}
                <div className="min-w-0 flex-1">
                  <div className="font-semibold leading-tight" style={strongC}>{f.name}</div>
                  <div className="text-xs italic" style={faint}>{f.latin}</div>
                  <div className="text-xs mt-1" style={muted}>{dateText(f.date)}{me ? `, ${milesText(miles(me, f))} away` : ''}{f.hidden ? ', place hidden' : rough(f) ? ', place vague' : ''}</div>
                  {bad >= 0 && <div className="text-xs font-bold" style={{ color: bad ? '#b42318' : '#8a4b08' }}>{WARN[bad]}</div>}
                  <button type="button" onClick={() => open(pins.current.get(f.id), f)} className="text-xs font-semibold underline underline-offset-2 mt-1" style={{ color: 'var(--accent)' }}>Show on the map</button>
                </div>
              </li>) })}
          </ul>
          {finds.length > show && <button type="button" onClick={() => setShow(show + 24)} className={`${btnCls} mt-3`} style={field}>Show more</button>}
        </>))}

      {tab === 'spots' && (<>
        {spots.length === 0 && !removed && <p className="text-sm" style={muted}>No spots yet. Save one and it appears on your map, with the weeks to look again next season.</p>}
        {removed && <p className="text-sm mb-2" style={muted}>Deleted: {removed.name}. <button type="button" onClick={() => { keep([removed, ...spots]); setRemoved(null) }} className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>Undo</button></p>}
        <ul className="grid gap-2 md:grid-cols-2" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {mine.map(({ s, due }) => (
            <li key={s.id} className="rounded-xl p-3 text-sm" style={{ background: 'var(--bg-secondary)', border: `1px solid ${due?.now ? '#c2410c' : 'var(--border)'}` }}>
              <div className="font-semibold" style={strongC}>{s.name}</div>
              <div className="text-xs" style={muted}>{s.date ? dateText(s.date) : 'No date'}{s.tree ? `, ${s.tree.toLowerCase()}` : ''}{me ? `, ${milesText(miles(me, s))} away` : ''}</div>
              {s.notes && <p className="text-xs mt-1" style={{ ...muted, overflowWrap: 'anywhere' }}>{s.notes}</p>}
              {due && <p className="text-xs font-semibold mt-1" style={{ color: due.now ? '#c2410c' : 'var(--accent)' }}>{due.now ? 'Time to look again: same weeks as your find.' : `Look again from ${longDay(due.from)}, in ${due.days} day${due.days === 1 ? '' : 's'}.`}</p>}
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                <button type="button" onClick={() => open(spotPins.current.get(s.id), s)} className="underline underline-offset-2">Show on the map</button>
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${s.lat.toFixed(6)},${s.lng.toFixed(6)}`} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2">Directions</a>
                <button type="button" onClick={() => edit(s)} className="underline underline-offset-2">Edit</button>
                <button type="button" onClick={() => remove(s)} className="underline underline-offset-2" style={{ color: '#b42318' }}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
        <div className="rounded-xl p-3 mt-3 text-sm" style={{ background: 'var(--accent-bg)' }}>
          <p className="mb-2" style={muted}><strong style={strongC}>{spots.length && !backed ? 'Your spots are not backed up yet.' : 'Keep a copy.'}</strong> Spots live in this browser only. Clearing your browser data deletes them, and Safari on iPhone can do so after seven days without a visit.</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={backup} disabled={!spots.length} className={btnCls} style={{ ...(spots.length && !backed ? btn : field), opacity: spots.length ? 1 : 0.5 }}>Download GPX</button>
            <button type="button" onClick={() => download(`mushroom-spots-${today()}.csv`, `\ufeff${toCsv(spots)}`, 'text/csv')} disabled={!spots.length} className={btnCls} style={{ ...field, opacity: spots.length ? 1 : 0.5 }}>Download for Excel</button>
            <button type="button" onClick={() => file.current?.click()} className={btnCls} style={field}>Open a GPX file</button>
            <input ref={file} type="file" accept=".gpx,application/gpx+xml,application/xml,text/xml" onChange={restore} className="hidden" aria-label="Open a GPX file" />
          </div>
        </div>
      </>)}
      <p className="text-xs mt-4" style={faint}>A pin is not a safety check. Names come from the public and can be wrong, and a pin without the red diamond can still be poisonous. Your own spots stay in this browser.</p>
    </div>
  )
}

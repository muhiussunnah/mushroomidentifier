'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type * as Leaflet from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './MfFireMap.css'
import { card, field, labelCls } from '@/components/tools/ui'
import { LAND } from '@/components/tools/tracker/layers'
import { FIRES, STATES, YEAR, FUEL, FUEL_COLOR, dayText, isTimber, landText, num, onForest, ring, type Fire } from './MfFires'

const USGS = 'https://basemap.nationalmap.gov/arcgis/rest/services/'
/** The contiguous West. Alaska is reached through the state filter. */
const WEST: [[number, number], [number, number]] = [[31.2, -124.8], [49.1, -102]]
const SIZES = [{ k: '1000', l: '1,000 acres and up' }, { k: '5000', l: '5,000 acres and up' }, { k: '10000', l: '10,000 acres and up' }, { k: '50000', l: '50,000 acres and up' }]
const SHOW = [{ k: 'all', l: 'All fires' }, { k: 'timber', l: 'Timber fuel recorded' }, { k: 'forest', l: 'At least half on national forest' }, { k: 'both', l: 'Timber fuel and national forest' }]
const STATE_LIST = Object.entries(STATES).sort((a, b) => a[1].localeCompare(b[1]))
const muted: React.CSSProperties = { color: 'var(--text-muted)' }
const strongC: React.CSSProperties = { color: 'var(--text-primary)' }
const btn: React.CSSProperties = { background: 'var(--accent)', color: '#fff', border: 0, minHeight: 44 }
const radius = (a: number) => (a >= 100000 ? 11 : a >= 25000 ? 9 : a >= 5000 ? 7 : 5)
const id = (f: Fire) => `${f.n}|${f.s}|${f.a}`

/** Popup built from text nodes, so a fire name can never inject markup. */
function popup(f: Fire): HTMLElement {
  const el = document.createElement('div')
  const line = (text: string, cls?: string) => { const p = document.createElement('p'); if (cls) p.className = cls; p.textContent = text; el.appendChild(p) }
  line(`${f.n} Fire`, 'mf-name')
  line(`${f.c ? `${f.c} County, ` : ''}${STATES[f.s] ?? f.s}`)
  line(`${num(f.a)} acres mapped. Started ${dayText(f.d)}, ${YEAR}.`)
  if (f.rep) line(`Reported size: ${num(f.rep)} acres.`)
  line(`Fuel recorded: ${f.fl ?? 'none'}.`)
  line(`Land: ${landText(f)}.`)
  line(`Center: ${f.la.toFixed(3)}, ${f.lo.toFixed(3)}. ${f.fin ? 'Final perimeter.' : 'Last daily perimeter, not marked final.'}`, 'mf-small')
  return el
}

/** Last year's wildfires of 1,000 acres and more, with filters for state, size, fuel and national forest land. */
export default function MfFireMap() {
  const box = useRef<HTMLDivElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const lib = useRef<typeof Leaflet | null>(null)
  const map = useRef<Leaflet.Map | null>(null)
  const group = useRef<Leaflet.LayerGroup | null>(null)
  const landLayer = useRef<Leaflet.TileLayer | null>(null)
  const shapes = useRef(new Map<string, Leaflet.Polygon>())

  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [st, setSt] = useState('all')
  const [min, setMin] = useState('1000')
  const [show, setShow] = useState('both')
  const [land, setLand] = useState(false)
  const [tall, setTall] = useState(false)
  const [all, setAll] = useState(false)

  const list = useMemo(() => FIRES.filter((f) => (st === 'all' || f.s === st) && f.a >= Number(min)
    && (show === 'all' || (show === 'timber' && isTimber(f)) || (show === 'forest' && onForest(f)) || (show === 'both' && isTimber(f) && onForest(f)))), [st, min, show])
  const acres = list.reduce((a, f) => a + f.a, 0)

  /* ── Map, once ── */
  useEffect(() => {
    let dead = false
    let m: Leaflet.Map | null = null
    const drawn = shapes.current
    import('leaflet').then((mod) => {
      if (dead || !box.current) return
      const L = (mod.default ?? mod) as typeof Leaflet
      lib.current = L
      m = L.map(box.current, { minZoom: 3, maxZoom: 15, scrollWheelZoom: false, zoomSnap: 0.5, preferCanvas: true })
      m.attributionControl.setPrefix('<a href="https://leafletjs.com" rel="noopener nofollow" target="_blank">Leaflet</a>')
      m.fitBounds(WEST)
      L.tileLayer(`${USGS}USGSTopo/MapServer/tile/{z}/{y}/{x}`, { maxNativeZoom: 16, maxZoom: 18, attribution: 'Map: USGS, fires: <a href="https://data-nifc.opendata.arcgis.com/" rel="noopener nofollow" target="_blank">NIFC</a>' }).addTo(m)
      group.current = L.layerGroup().addTo(m)
      m.on('focus', () => m?.scrollWheelZoom.enable()); m.on('blur', () => m?.scrollWheelZoom.disable())
      map.current = m
      setReady(true)
    }).catch(() => setFailed(true))
    return () => { dead = true; m?.remove(); map.current = null; group.current = null; landLayer.current = null; drawn.clear(); setReady(false) }
  }, [])

  /* ── Fires that pass the filters ── */
  useEffect(() => {
    const L = lib.current; const m = map.current; const g = group.current
    if (!ready || !L || !m || !g) return
    g.clearLayers(); shapes.current.clear()
    const pts: [number, number][] = []
    // big fires first, so small ones stay on top and can be tapped
    list.forEach((f) => {
      const color = FUEL_COLOR[f.f]
      const poly = L.polygon(f.r.map(ring), { color, weight: 1.5, fillColor: color, fillOpacity: 0.3, ...(f.f === '' ? { dashArray: '4 3' } : {}) }).bindPopup(() => popup(f), { maxWidth: 250, minWidth: 220 })
      const dot = L.circleMarker([f.la, f.lo], { radius: radius(f.a), color: '#fff', weight: 1.5, fillColor: color, fillOpacity: 0.95 }).bindPopup(() => popup(f), { maxWidth: 250, minWidth: 220 })
      poly.addTo(g); dot.addTo(g)
      shapes.current.set(id(f), poly)
      pts.push([f.la, f.lo])
    })
    if (st === 'all' || !pts.length) m.fitBounds(WEST)
    else m.fitBounds(L.latLngBounds(pts).pad(0.25), { maxZoom: 9 })
  }, [list, st, ready])

  useEffect(() => {
    const L = lib.current; const m = map.current; if (!ready || !L || !m) return
    if (land) (landLayer.current ??= L.tileLayer(LAND.url, { maxNativeZoom: 14, maxZoom: 18, opacity: 0.5, attribution: 'Public land: BLM', zIndex: 3 })).addTo(m)
    else landLayer.current?.remove()
  }, [land, ready])

  useEffect(() => { const t = setTimeout(() => map.current?.invalidateSize(), 50); return () => clearTimeout(t) }, [tall])

  const go = (f: Fire) => {
    const m = map.current; const p = shapes.current.get(id(f)); if (!m || !p) return
    m.fitBounds(p.getBounds().pad(0.4), { maxZoom: 12 })
    p.openPopup([f.la, f.lo])
    wrap.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }

  const where = st === 'all' ? 'the 12 states' : STATES[st]
  const status = failed ? 'The map did not load. The list below still works. Reload the page to try the map again.'
    : list.length ? `${num(list.length)} ${list.length === 1 ? 'fire' : 'fires'} in ${where} match, ${num(acres)} acres in all. Tap a shape or a dot for the details.`
      : `No ${YEAR} fire in ${where} matches. Choose a smaller size or "All fires".`
  const rows = all ? list : list.slice(0, 12)

  return (
    <div className="rounded-2xl p-4 md:p-6 my-8" style={card} id="burn-map">
      <h3 className="font-playfair text-xl font-bold mb-3" style={strongC}>{YEAR} wildfire map for morel pickers</h3>
      <div className="grid gap-3 grid-cols-1 sm:grid-cols-3 mb-3">
        <label style={muted}><span className={labelCls}>State</span>
          <select value={st} onChange={(e) => { setSt(e.target.value); setAll(false) }} className="w-full px-2 py-2 rounded-lg text-base" style={{ ...field, minHeight: 44 }}>
            <option value="all">All 12 states</option>
            {STATE_LIST.map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
        <label style={muted}><span className={labelCls}>Fire size</span>
          <select value={min} onChange={(e) => { setMin(e.target.value); setAll(false) }} className="w-full px-2 py-2 rounded-lg text-base" style={{ ...field, minHeight: 44 }}>
            {SIZES.map((o) => <option key={o.k} value={o.k}>{o.l}</option>)}
          </select>
        </label>
        <label style={muted}><span className={labelCls}>Show</span>
          <select value={show} onChange={(e) => { setShow(e.target.value); setAll(false) }} className="w-full px-2 py-2 rounded-lg text-base" style={{ ...field, minHeight: 44 }}>
            {SHOW.map((o) => <option key={o.k} value={o.k}>{o.l}</option>)}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm mb-3" style={muted}>
        <label className="inline-flex items-center gap-2" style={{ minHeight: 44 }}><input type="checkbox" checked={land} onChange={(e) => setLand(e.target.checked)} style={{ width: 20, height: 20 }} />Color public land by manager</label>
      </div>
      <div ref={wrap} className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border-hover)' }}>
        {/* Leaflet adds its own classes to the inner div, so React may only change the outer one. */}
        <div className={`mf-map${tall ? ' tall' : ''}`}><div ref={box} className="mf-canvas" role="region" aria-label={`Map of ${YEAR} wildfires in the western United States`} /></div>
      </div>
      <div className="flex flex-wrap items-start justify-between gap-2 mt-2 text-sm">
        <p aria-live="polite" style={{ ...muted, flex: '1 1 220px' }}>{status}</p>
        <button type="button" onClick={() => setTall(!tall)} className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)', minHeight: 44 }}>{tall ? 'Smaller map' : 'Bigger map'}</button>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-1" style={muted}>
        <span className="mf-key"><span className="mf-sw" style={{ background: FUEL_COLOR.t }} />Timber fuel</span>
        <span className="mf-key"><span className="mf-sw" style={{ background: FUEL_COLOR.g }} />Grass, shrub or brush</span>
        <span className="mf-key"><span className="mf-sw" style={{ background: FUEL_COLOR[''] }} />No fuel recorded (dashed outline)</span>
        <span>Bigger dot, bigger fire.</span>
      </div>
      {land && <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-3" style={muted}><strong style={strongC}>Public land:</strong>{LAND.key.map((k) => <span key={k.label} className="mf-key"><span className="mf-sw" style={{ background: k.color }} />{k.label}</span>)}<span>No color: private land, or not in the federal list.</span></div>}

      <div className="mt-5 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
        <h4 className="font-bold text-sm mb-2" style={strongC}>Matching fires, largest first</h4>
        {list.length === 0 && <p className="text-sm" style={muted}>Nothing matches these filters.</p>}
        <ul className="space-y-2">
          {rows.map((f) => (
            <li key={id(f)} className="rounded-xl p-3 flex flex-wrap items-center justify-between gap-2" style={{ border: '1px solid var(--border)', background: 'var(--bg-secondary)' }}>
              <div className="text-sm" style={{ ...muted, flex: '1 1 220px', minWidth: 0 }}>
                <div className="font-semibold" style={strongC}>{f.n}, {f.s} <span style={muted}>· {num(f.a)} acres</span></div>
                <div>Started {dayText(f.d)}. Fuel: {FUEL[f.f].toLowerCase()}. {landText(f)}.</div>
              </div>
              <button type="button" onClick={() => go(f)} disabled={!ready} className="px-3 py-2 rounded-lg font-semibold text-sm" style={btn}>Show on map</button>
            </li>
          ))}
        </ul>
        {list.length > 12 && <button type="button" onClick={() => setAll(!all)} className="mt-3 font-semibold underline underline-offset-2 text-sm" style={{ color: 'var(--accent)', minHeight: 44 }}>{all ? 'Show fewer' : `Show all ${num(list.length)}`}</button>}
      </div>
      <p className="text-xs mt-4" style={{ color: 'var(--text-faint)' }}>Outlines are simplified and leave out unburned islands. A fire on the map is a place to check, not a promise of morels, and not proof that the land is open. Ask the land manager about closures and permits before you go.</p>
    </div>
  )
}

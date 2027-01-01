/* The reader's own spots: kept in this browser only (localStorage), moved around as a GPX file. */

export type Spot = { id: string; lat: number; lng: number; name: string; date: string; tree: string; notes: string }

const KEY = 'mi-tracker-spots-v1'
const BACKUP = 'mi-tracker-backup-v1'
const DAY = 864e5

export const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10) }
export const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`

const isSpot = (x: unknown): x is Spot => {
  const s = x as Spot
  return !!s && typeof s.id === 'string' && Number.isFinite(s.lat) && Number.isFinite(s.lng) && typeof s.name === 'string'
}

export function loadSpots(): Spot[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(raw) ? raw.filter(isSpot).map((s) => ({ ...s, date: s.date ?? '', tree: s.tree ?? '', notes: s.notes ?? '' })) : []
  } catch { return [] }
}

/** False when the browser refuses to store (private window, storage full). */
export function saveSpots(list: Spot[]): boolean {
  try { localStorage.setItem(KEY, JSON.stringify(list)); return true } catch { return false }
}

export const spotKey = (s: Spot) => `${s.lat.toFixed(5)},${s.lng.toFixed(5)},${s.date},${s.name.toLowerCase()}`

const stamp = (list: Spot[]) => list.map((s) => `${spotKey(s)}|${s.tree}|${s.notes}`).sort().join('\n')
export function markBackup(list: Spot[]) { try { localStorage.setItem(BACKUP, stamp(list)) } catch { /* nothing to remember it with */ } }
export function isBackedUp(list: Spot[]) { try { return localStorage.getItem(BACKUP) === stamp(list) } catch { return false } }

/* ── When to look again: the same date next time round, from 10 days before to 14 days after ── */
export type Due = { now: boolean; from: Date; days: number } | null

export function dueFor(s: Spot, ref = today()): Due {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.date)
  if (!m) return null
  const t = Date.parse(`${ref}T00:00:00Z`)
  const found = Date.parse(`${s.date}T00:00:00Z`)
  const year = new Date(t).getUTCFullYear()
  for (const y of [year - 1, year, year + 1, year + 2]) {
    const at = Date.UTC(y, Number(m[2]) - 1, Number(m[3]))
    if (at - found < 300 * DAY) continue // the visit itself does not count as "next season"
    const from = at - 10 * DAY
    const to = at + 14 * DAY
    if (to < t) continue
    return { now: from <= t, from: new Date(from), days: Math.max(0, Math.round((from - t) / DAY)) }
  }
  return null
}

/* ── Files ── */
const esc = (s: string) => s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function toGpx(list: Spot[]): string {
  const points = list.map((s) => [
    `  <wpt lat="${s.lat.toFixed(6)}" lon="${s.lng.toFixed(6)}">`,
    s.date ? `    <time>${s.date}T12:00:00Z</time>` : '',
    `    <name>${esc(s.name)}</name>`,
    s.tree ? `    <cmt>Tree: ${esc(s.tree)}</cmt>` : '',
    s.notes ? `    <desc>${esc(s.notes)}</desc>` : '',
    '    <type>Mushroom find</type>',
    '  </wpt>',
  ].filter(Boolean).join('\n'))
  return ['<?xml version="1.0" encoding="UTF-8"?>', '<gpx version="1.1" creator="mushroomidentifiers.com" xmlns="http://www.topografix.com/GPX/1/1">', ...points, '</gpx>', ''].join('\n')
}

/** Reads the waypoints of any GPX file, ours or from another app. Null when the file is not GPX. */
export function fromGpx(text: string): Spot[] | null {
  const doc = new DOMParser().parseFromString(text, 'application/xml')
  if (doc.getElementsByTagName('parsererror').length || doc.documentElement.localName !== 'gpx') return null
  return Array.from(doc.getElementsByTagName('wpt')).flatMap((w) => {
    const lat = Number(w.getAttribute('lat')); const lng = Number(w.getAttribute('lon'))
    if (!w.getAttribute('lat') || !w.getAttribute('lon') || !(Math.abs(lat) <= 90) || !(Math.abs(lng) <= 180)) return []
    const get = (tag: string) => w.getElementsByTagName(tag)[0]?.textContent?.trim() ?? ''
    const cmt = get('cmt'); const tree = /^Tree: /.test(cmt) ? cmt.slice(6) : ''
    const date = /^\d{4}-\d{2}-\d{2}/.exec(get('time'))?.[0] ?? ''
    return [{ id: newId(), lat, lng, name: (get('name') || 'Unnamed find').slice(0, 80), date, tree: tree.slice(0, 40), notes: (get('desc') || (tree ? '' : cmt)).slice(0, 500) }]
  })
}

export function toCsv(list: Spot[]): string {
  // A leading =, +, - or @ would run as a formula in a spreadsheet, so those cells get a quote mark in front.
  const cell = (v: string | number) => { const s = typeof v === 'string' && /^[=+\-@\t]/.test(v) ? `'${v}` : String(v); return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s }
  return [['Mushroom', 'Date', 'Latitude', 'Longitude', 'Tree', 'Notes'], ...list.map((s) => [s.name, s.date, Number(s.lat.toFixed(6)), Number(s.lng.toFixed(6)), s.tree, s.notes])].map((r) => r.map(cell).join(',')).join('\r\n')
}

export function download(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }))
  const a = document.createElement('a')
  a.href = url; a.download = name
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

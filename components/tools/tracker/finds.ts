/* Live finds from the public iNaturalist API, asked for by the reader's own browser. */

import { searchPlaces } from '@/components/tools/places'

const API = 'https://api.inaturalist.org/'
/** Mushrooms, brackets, cups and jelly fungi (lichens and molds stay out). */
const ALL = '50814,152032,83737,53277'
/** Psilocybe: this map is not meant for finding hallucinogenic species. */
const LEFT_OUT = '54026'

export const GROUPS: { k: string; label: string; ids: string }[] = [
  { k: 'all', label: 'All mushrooms', ids: ALL },
  { k: 'morel', label: 'Morels', ids: '56830' },
  { k: 'chanterelle', label: 'Chanterelles', ids: '47348' },
  { k: 'trumpet', label: 'Black trumpets and kin', ids: '48611' },
  { k: 'chicken', label: 'Chicken of the woods', ids: '48431' },
  { k: 'hen', label: 'Hen of the woods', ids: '53714' },
  { k: 'oyster', label: 'Oyster mushrooms', ids: '48496' },
  { k: 'lion', label: "Lion's mane and kin", ids: '49160' },
  { k: 'bolete', label: 'Boletes', ids: '48702' },
  { k: 'hedgehog', label: 'Hedgehog mushrooms', ids: '48422' },
  { k: 'honey', label: 'Honey mushrooms', ids: '55930' },
  { k: 'lobster', label: 'Lobster mushroom', ids: '48215' },
  { k: 'puffball', label: 'Puffballs', ids: '48445' },
  { k: 'reishi', label: 'Reishi and kin', ids: '48475' },
  { k: 'amanita', label: 'Amanitas (many deadly)', ids: '48419' },
  { k: 'jack', label: "Jack-o'-lanterns (poisonous)", ids: '64014' },
]

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const PERIODS = [{ k: 'd7', label: 'Last 7 days' }, { k: 'd30', label: 'Last 30 days' }, { k: 'd90', label: 'Last 90 days' }, { k: 'd365', label: 'Last 12 months' }]
export const SEASONS = MONTHS.map((m, i) => ({ k: `m${i + 1}`, label: `${m}, every year` }))

export type Filter = { group: string; when: string; confirmed: boolean }
export type Box = { n: number; s: number; e: number; w: number }
export type Find = { id: number; lat: number; lng: number; hidden: boolean; acc: number | null; date: string; confirmed: boolean; name: string; latin: string; taxa: number[]; img?: string; license?: string; by?: string }

export function filterParams(f: Filter): URLSearchParams {
  const p = new URLSearchParams({ taxon_id: GROUPS.find((g) => g.k === f.group)?.ids ?? ALL, without_taxon_id: LEFT_OUT, verifiable: 'true' })
  if (f.when[0] === 'm') p.set('month', f.when.slice(1))
  else p.set('d1', new Date(Date.now() - Number(f.when.slice(1)) * 864e5).toISOString().slice(0, 10))
  if (f.confirmed) p.set('quality_grade', 'research')
  return p
}

/** Colored squares that count finds, drawn by iNaturalist for the whole country. */
export const gridUrl = (f: Filter) => `${API}v1/grid/{z}/{x}/{y}.png?${filterParams(f)}`

const FIELDS = '(id:!t,location:!t,obscured:!t,observed_on:!t,quality_grade:!t,public_positional_accuracy:!t,taxon:(id:!t,name:!t,rank_level:!t,preferred_common_name:!t,ancestor_ids:!t),photos:(url:!t,license_code:!t,attribution:!t))'
type Raw = { id: number; location?: string | null; obscured?: boolean; observed_on?: string | null; quality_grade?: string; public_positional_accuracy?: number | null; taxon?: { id: number; name: string; rank_level?: number; preferred_common_name?: string; ancestor_ids?: number[] } | null; photos?: { url?: string; license_code?: string | null; attribution?: string }[] }
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** The 200 newest finds inside the box, and how many there are in all. */
export async function fetchFinds(f: Filter, b: Box, signal: AbortSignal): Promise<{ total: number; finds: Find[] }> {
  const p = filterParams(f)
  p.set('nelat', b.n.toFixed(3)); p.set('nelng', b.e.toFixed(3)); p.set('swlat', b.s.toFixed(3)); p.set('swlng', b.w.toFixed(3))
  p.set('per_page', '200'); p.set('order_by', 'observed_on'); p.set('order', 'desc')
  // v2 sends only the fields we ask for (about 1/25 of the size). v1 is the fallback with the same shape.
  let r = await fetch(`${API}v2/observations?${p}&fields=${encodeURIComponent(FIELDS)}`, { signal })
  if (!r.ok) r = await fetch(`${API}v1/observations?${p}`, { signal })
  if (!r.ok) throw new Error(String(r.status))
  const j = (await r.json()) as { total_results: number; results: Raw[] }
  const finds = j.results.flatMap((o): Find[] => {
    const [lat, lng] = (o.location ?? '').split(',').map(Number)
    if (!o.taxon || !o.location || !Number.isFinite(lat) || !Number.isFinite(lng)) return []
    const ph = o.photos?.[0]
    return [{
      id: o.id, lat, lng, hidden: !!o.obscured, acc: o.public_positional_accuracy ?? null, date: o.observed_on ?? '', confirmed: o.quality_grade === 'research',
      name: (o.taxon.rank_level ?? 0) > 30 ? 'Mushroom, not named yet' : cap(o.taxon.preferred_common_name ?? o.taxon.name), latin: o.taxon.name, taxa: [o.taxon.id, ...(o.taxon.ancestor_ids ?? [])],
      img: ph?.url?.startsWith('https://') ? ph.url : undefined, license: ph?.license_code ?? undefined, by: ph?.attribution,
    }]
  })
  return { total: j.total_results, finds }
}

/** Places with the edges of their map. */
export async function findPlaces(q: string): Promise<{ id: number; label: string; box: Box }[]> {
  return (await searchPlaces(q)).flatMap(({ id, label, ring }) => {
    if (!ring.length) return []
    const lng = ring.map((v) => v[0]); const lat = ring.map((v) => v[1])
    const e = Math.max(...lng); const w = Math.min(...lng)
    const acrossDateLine = e - w > 180 // Alaska: its islands reach past 180 degrees
    return [{ id, label, box: { n: Math.max(...lat), s: Math.min(...lat), e: acrossDateLine ? -130 : e, w: acrossDateLine ? -170 : w } }]
  })
}

export function miles(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = Math.PI / 180; const x = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2
  return 7917.5 * Math.asin(Math.sqrt(x))
}
export const milesText = (m: number) => (m < 0.1 ? 'right here' : m < 10 ? `${m.toFixed(1)} mi` : `${Math.round(m)} mi`)
export const dateText = (d: string) => { const t = Date.parse(`${d}T12:00:00Z`); return Number.isNaN(t) ? 'No date' : new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) }

/* Place search for the live tools. iNaturalist finds "Douglas County" but not "Douglas County, OR", so the state is read here. */
const API = 'https://api.inaturalist.org/v1/places/autocomplete?'
const STATES: Record<string, string> = Object.fromEntries('AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming'.split('|').map((s) => [s.slice(3).toLowerCase(), s.slice(0, 2)]))
const CODES = new Set(Object.values(STATES))

export type Place = { id: number; label: string; ring: number[][] }
export const isZip = (q: string) => /^\d{5}(-\d{4})?$/.test(q.trim())

/** "Douglas County, OR" or "Douglas County Oregon" gives the name and the state code. */
export function splitPlace(q: string): { name: string; state: string | null } {
  const text = q.trim().replace(/\s+/g, ' ').replace(/,?\s*(US|USA|United States)$/i, '')
  const comma = /^(.+?)\s*,\s*([^,]+)$/.exec(text)
  if (comma) {
    const s = STATES[comma[2].toLowerCase()] ?? (CODES.has(comma[2].toUpperCase()) ? comma[2].toUpperCase() : null)
    if (s) return { name: comma[1], state: s }
  }
  const tail = /^(.*\bcounty)\s+(.+)$/i.exec(text)
  const s = tail && (STATES[tail[2].toLowerCase()] ?? (CODES.has(tail[2].toUpperCase()) ? tail[2].toUpperCase() : null))
  return tail && s ? { name: tail[1], state: s } : { name: text, state: null }
}

type Raw = { id: number; display_name: string; bounding_box_geojson?: { coordinates: number[][][] } | null }

/** Up to five places, the best match first. Only places in the named state when there is one, else the United States first. */
export async function searchPlaces(q: string): Promise<Place[]> {
  const { name, state } = splitPlace(q)
  const parts = (label: string) => label.split(',').map((p) => p.trim())
  const here = (label: string) => !!state && parts(label).slice(1).some((p) => p === state || STATES[p.toLowerCase()] === state)
  const all: Raw[] = []
  for (const page of ['1', '2']) {
    const r = await fetch(API + new URLSearchParams({ q: name, per_page: '20', page }))
    if (!r.ok) throw new Error(String(r.status))
    const j = (await r.json()) as { total_results: number; results: Raw[] }
    all.push(...j.results)
    if (!state || all.some((x) => here(x.display_name)) || j.total_results <= all.length) break
  }
  const us = all.filter((x) => parts(x.display_name).some((p) => p === 'US' || p === 'USA' || p === 'United States'))
  const inState = all.filter((x) => here(x.display_name))
  // A town that is missing in the named state must not turn into one of the same name elsewhere.
  const pick = state ? inState : us.length ? us : all
  return pick.slice(0, 5).map((x) => ({ id: x.id, label: x.display_name, ring: x.bounding_box_geojson?.coordinates?.[0] ?? [] }))
}

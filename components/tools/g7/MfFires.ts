/* Last year's large wildfires in 12 western states, for /burn-morels. Plain helpers the page (server) and the map (client) both use.
   Data: lib/data/g7-burn-morels.json, built by tools/gems7_mf_fires.py in the content workspace from
   - NIFC WFIGS Interagency Fire Perimeters (name, state, acres, start date, fuel, outline)
   - USGS PAD-US 4.1, Federal Fee Managers layer (share of each perimeter on national forest, BLM, park and tribal land) */
import raw from '@/lib/data/g7-burn-morels.json'

export type Fire = {
  /** Fire name as the perimeter record gives it. */
  n: string
  /** State of the point of origin, two letters. */
  s: string
  /** Acres inside the mapped perimeter. */
  a: number
  /** Day the fire was discovered, YYYY-MM-DD. */
  d: string
  /** Fuel recorded by the fire's managers: t timber, g grass or grass-shrub, b brush, '' not recorded. */
  f: 't' | 'g' | 'b' | ''
  /** The fuel wording in the record. */
  fl?: string
  /** Landowner at the point of origin. */
  o: string
  /** County of the point of origin. */
  c: string
  la: number
  lo: number
  /** 1 when the outline is a final perimeter, 0 when it is the last daily one. */
  fin: number
  /** Outline rings: lat, lon in 1e-4 degrees, then differences. */
  r: number[][]
  /** Reported incident size, kept only when it differs from the mapped acres by more than 25%. */
  rep?: number
  /** Percent of the perimeter on national forest, BLM, national park, tribal and other federal land. */
  fs: number
  blm: number
  nps?: number
  tr?: number
  of?: number
  /** National forests under the fire, with percent. */
  fo?: [string, number][]
  /** Park units or reservations under the fire, with percent. */
  ot?: [string, number][]
}

type Data = { year: number; read: string; minAcres: number; states: Record<string, string>; size: { from100: number; acres100: number; from1000: number; acres1000: number }; fires: Fire[] }

export const burn = raw as unknown as Data
export const FIRES = burn.fires
export const STATES = burn.states
export const YEAR = burn.year

export const num = (n: number) => n.toLocaleString('en-US')
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
/** "Jul 16" from 2026-07-16. */
export const dayText = (iso: string) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}`

export const FUEL: Record<Fire['f'], string> = { t: 'Timber', g: 'Grass or grass and shrub', b: 'Brush', '': 'Not recorded' }
/** Map colors: red for timber, amber for grass and brush, dark for no fuel record. */
export const FUEL_COLOR: Record<Fire['f'], string> = { t: '#b42318', g: '#8a5a00', b: '#8a5a00', '': '#14261a' }

/** At least half of the perimeter lies on national forest land. */
export const onForest = (f: Fire) => f.fs >= 50
export const isTimber = (f: Fire) => f.f === 't'

/** "98% Okanogan-Wenatchee National Forest" or "79% BLM, 0% national forest". */
export function landText(f: Fire): string {
  const parts: string[] = []
  if (f.fo) f.fo.forEach(([name, p]) => parts.push(`${p}% ${name}`))
  else if (f.fs > 0) parts.push(`${f.fs}% national forest`)
  if (f.blm >= 5) parts.push(`${f.blm}% BLM`)
  if (f.ot) f.ot.forEach(([name, p]) => parts.push(`${p}% ${name}`))
  if ((f.of ?? 0) >= 5) parts.push(`${f.of}% other federal land`)
  const rest = 100 - f.fs - f.blm - (f.nps ?? 0) - (f.tr ?? 0) - (f.of ?? 0)
  if (!parts.length) return 'No federal land in the sample: state or private'
  return rest >= 5 ? `${parts.join(', ')}, ${rest}% state or private` : parts.join(', ')
}

/** Turn one stored ring back into [lat, lon] pairs. */
export function ring(r: number[]): [number, number][] {
  const out: [number, number][] = []
  let la = 0, lo = 0
  for (let i = 0; i + 1 < r.length; i += 2) {
    la += r[i]; lo += r[i + 1]
    out.push([la / 1e4, lo / 1e4])
  }
  return out
}

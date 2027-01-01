/** Most recorded mushrooms per state and month, from iNaturalist research grade records. Built by tools/state_site_data.py. */
import raw from '@/lib/data/state-mushrooms.json'

export type Sp = { n: string; c: string | null; f?: 'Deadly' | 'Poisonous' | 'Suspect'; g?: string; p?: string }
export type StateMushrooms = {
  placeId: number; total: number; speciesCount: number; months: number[]
  top: { i: string; n: number; m: number[] }[]
  monthTop: [string, number][][]
  signature: { i: string; n: number; x: number; share: number }[]
  toxic: { i: string; n: number }[]
  /** Set when the state was read later than the rest of the file. */
  fetched?: string
}
export const stateData = raw as unknown as {
  fetched: string; species: Record<string, Sp>; us: { total: number; months: number[]; monthTop: [string, number][][] }
  monthTotals: Record<string, number[]>; states: Record<string, StateMushrooms>
}
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const label = (s: Sp) => (s.c ? s.c.charAt(0).toUpperCase() + s.c.slice(1) : s.n)
export const photo = (id: string) => `/tools/species/${id}.jpg`
/** Months that hold at least half as many records as the best month, as "May to July" or "April and October". */
export function monthSpan(m: number[]): string {
  const max = Math.max(...m)
  const on = m.map((n) => n >= max / 2)
  if (on.every(Boolean)) return 'All year'
  const runs: [number, number][] = []
  for (let i = 0; i < 12; i++) if (on[i] && !on[(i + 11) % 12]) { let j = i; while (on[(j + 1) % 12]) j++; runs.push([i, j % 12]) }
  return runs.map(([a, b]) => (a === b ? MONTHS[a] : `${MONTHS[a]} to ${MONTHS[b]}`)).join(', ')
}

/* Mushroom leather: company tracker and measured properties. Read 2027-01-01.
   Built by tools/gems7_gh_leather.py from data/gems7/gh/le-*.txt, which checks each fact word for word against the saved source. */
import raw from '@/lib/data/g7-leather.json'

export type Src = [string, string]
/** site = the company's own page on the day we read it, not a dated news report. */
export type News = { date: string; text: string; src: Src; site?: boolean }
export type StatusKey = 'selling' | 'development' | 'paused' | 'restructured' | 'quiet'
export type Company = { k: string; co: string; country: string; material: string; status: StatusKey; label: string; last: News; earlier: News[]; partners: string }
/** lo and hi = tensile strength in MPa (1 MPa = 1 N/mm2). ofLeather = percent of the cow leather sample in the same table. */
export type Test = { n: string; kind: 'animal' | 'synthetic' | 'sold' | 'lab' | 'claim'; lo: number; hi: number; tear: string | null; thick: string | null; who: string; src: Src; ofLeather: [number, number] }

export const LE = raw as unknown as {
  read: string
  status: [StatusKey, string][]
  companies: Company[]
  tests: Test[]
  bench: { leatherLo: number; leatherHi: number; leatherStretch: number; isoShoe: number; flexLeather: string; flexMuskin: string; flexPu: string; flexSpec: string; vaporLeather: number; vaporMuskin: number; vaporPu: number }
  patents: { n: number; when: string; ecovative: [number, number]; mycoworks: [number, number]; organisms: number; ganoderma: number; trametes: number }
  carbon: { reishi: number; reishiShare: number; reishiPolymer: number; mylea: number; authors: number; authorsMaker: number }
  facts: { growLo: number; growHi: number; matDays: number; myclSqFt: number; myclShoes: number; myclCap: number; stretchLo: number; stretchHi: number }
  src: Record<string, Src>
}

export const KIND: Record<Test['kind'], string> = { animal: 'Animal leather', synthetic: 'Synthetic leather', sold: 'Fungal, commercial sample', lab: 'Fungal, lab sample', claim: "Fungal, maker's claim" }
export const mpa = (t: Test) => (t.lo === t.hi ? `${t.lo}` : `${t.lo} to ${t.hi}`)
/** "2026-02-09" -> "Feb 9, 2026". Fixed locale and time zone, so server and browser print the same text. */
export const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

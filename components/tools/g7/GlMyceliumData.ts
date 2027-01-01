/* Mycelium growth speeds, read 2027-01-01. Built by tools/gems7_gl_mycelium.py from data/gems7/gl/my-*.txt, which checks every number against the saved source text. */
import raw from '@/lib/data/g7-mycelium.json'

/** lo and hi are mm a day as printed by the source. full = days until the bag was white all through (bag study only). */
export type Pt = { t: string; c: number | null; lo: number; hi: number; full?: number }
export type Sp = { k: string; n: string; l: string; on: string; as: string; bag?: boolean; src: [string, string]; points: Pt[] }
export type Rec = { n: string; size: string; span: string; age: string; src: [string, string] }

export const MY = raw as unknown as { read: string; species: Sp[]; records: Rec[]; genets: number[]; spread: { ftLo: number; ftHi: number; mmDayLo: number; mmDayHi: number } }

export const mm = (p: Pt) => (p.lo === p.hi ? `${p.lo}` : `${p.lo} to ${p.hi}`)
export const inch = (v: number) => (v / 25.4).toFixed(v / 25.4 >= 10 ? 0 : v / 25.4 >= 1 ? 1 : 2)
/** Fastest speed measured for one species, used for the "share of its best" line. */
export const best = (s: Sp) => Math.max(...s.points.map((p) => p.hi))
/** Plates fill up after a week or so (the lion's mane study grew its cultures for 7 to 10 days), so the tool stops at 10 days for anything but the bag study. */
export const PLATE_DAYS = 10

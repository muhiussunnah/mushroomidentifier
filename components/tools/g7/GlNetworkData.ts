/* Studies behind the "wood wide web" claims, read 2027-01-01. Built by tools/gems7_gl_network.py from the abstracts in data/gems7/gl/nw-*.txt. */
import raw from '@/lib/data/g7-mycelium-network.json'

export type Study = { id: string; c: string[]; lvl: 'field' | 'lab' | 'review'; who: string; j: string; y: number; where: string; did: string; found: string; u: string }
export const NW = raw as unknown as { read: string; rows: Study[]; claims: Record<string, [string, string]>; levels: Record<string, string>; sizes: [string, string, string, string, string][] }
export const count = (c: string, lvl?: string) => NW.rows.filter((r) => r.c.includes(c) && (!lvl || r.lvl === lvl)).length

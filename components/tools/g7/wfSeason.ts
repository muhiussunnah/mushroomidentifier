/* Shapes and small helpers shared by the fall and spring pages (server) and their state picker (client). No data imports here. */
export type WfSp = { n: string; c?: string; f?: 'Deadly' | 'Poisonous'; e?: string; p?: 1 }
export type WfState = { d: string; m: number[]; top: [string, number][]; own: [string, number, number][]; min: number; mor: number; fal: number }
export type WfSeasonData = {
  season: string; idx: number[]; fetched: string[]; usFetched: string; usSpecies: number; concMin: number; maxGap: number
  species: Record<string, WfSp>; states: Record<string, WfState>
  us: { m: number[]; top: [string, number, number][]; byMonth: [string, number][][]; conc: [string, number, number, number[]][]; morels: [string, number, number][]; falseMorels: [string, string, number, number][] }
}
export const SEASONS: { name: string; idx: number[] }[] = [{ name: 'Spring', idx: [2, 3, 4] }, { name: 'Summer', idx: [5, 6, 7] }, { name: 'Fall', idx: [8, 9, 10] }, { name: 'Winter', idx: [11, 0, 1] }]
export const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
export const part = (m: number[], idx: number[]) => idx.reduce((a, i) => a + m[i], 0)
/** Share of the year (0 to 1) that falls in each of the four seasons. */
export const shares = (m: number[]) => SEASONS.map((s) => part(m, s.idx) / Math.max(1, sum(m)))
export const label = (s: WfSp) => s.c ?? s.n
export const p1 = (x: number) => (Math.round(x * 1000) / 10).toFixed(1)

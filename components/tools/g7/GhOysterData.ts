/* Oyster mushroom yield by substrate, read 2027-01-01. Built by tools/gems7_gh_oyster.py from data/gems7/gh/oy-*.txt, which checks every figure against the saved source text.
   be = biological efficiency: fresh mushrooms divided by dry substrate, times 100. Every paper here defines it that way. */
import raw from '@/lib/data/g7-oyster.json'

export type Src = { n: string; w: string; u: string }
/** g = group in the tool, s = substrate as the paper names it, fl = flushes counted, t = how the substrate was treated, d = days from spawning to the first harvest. */
export type Trial = { g: string; s: string; be: number; fl: string; t: string; d: number | null; src: string; n?: string }
export type Group = { k: string; n: string; lo: number; hi: number; n_trials: number; dLo: number | null; dHi: number | null; src: string[] }
export type Treat = { m: string; how: string; be: number }
export type Past = { m: string; how: string; src: string }
export type Oyster = {
  read: string
  src: Record<string, Src>
  groups: Group[]
  trials: Trial[]
  treat: Treat[]
  pasteur: Past[]
  spawn: { lo: number; hi: number; royseLo: number; royseHi: number; royseDays: number; moistLo: number; moistHi: number }
  facts: { cobCalc: number; cobPrinted: number; firstShare: number; strawCycleWeeks: number; strawRun: [number, number]; sawRun: [number, number]; failedCoffee: number; switchgrass: number; cardControl: number; wisc: { chipsLo: number; chipsHi: number; spawn: number; holesLo: number; holesHi: number; days: number; weeks: number } }
}

export const OY = raw as unknown as Oyster
export const group = (k: string) => OY.groups.find((g) => g.k === k) ?? OY.groups[0]
export const one = (v: number) => (Math.round(v * 10) / 10).toLocaleString('en-US')

/** Fresh mushrooms from a dry weight: dry x lowest and highest published efficiency in the group. */
export const freshLb = (dry: number, g: Group): [number, number] => [(dry * g.lo) / 100, (dry * g.hi) / 100]
/** Weight once soaked to 65 to 70% water, the range two of the trials used. */
export const wetLb = (dry: number): [number, number] => [dry / (1 - OY.spawn.moistLo / 100), dry / (1 - OY.spawn.moistHi / 100)]
/** Spawn at 5 to 10% of the soaked weight (UF/IFAS). */
export const spawnLb = (dry: number): [number, number] => { const w = wetLb(dry); return [(w[0] * OY.spawn.lo) / 100, (w[1] * OY.spawn.hi) / 100] }

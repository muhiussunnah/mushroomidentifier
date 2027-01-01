/* Shiitake yields on logs and on sawdust blocks, read 2027-01-01. Built by tools/gems7_gh_shiitake.py from data/gems7/gh/sh-*.txt, which checks every figure against the saved source text. */
import raw from '@/lib/data/g7-shiitake.json'

export type Src = { n: string; u: string }
/** One extension guide on log growing. lo and hi = pounds a log gives over its life where the guide says so. */
export type LogRow = { k: string; g: string; first: string; flush: string; year: string; yearCalc?: boolean; life: string; total: string; totalCalc?: boolean; lo: number | null; hi: number | null }
export type SoakRow = { k: string; g: string; soak: string; pick: string; rest: string; times: string }
/** One block trial. be = biological efficiency in percent, fl = flushes counted. */
export type BlockRow = { k: string; w: string; mix: string; time: string; y: string; be: number | null; fl: string }
export type Shiitake = {
  read: string
  src: Record<string, Src>
  log: {
    flushLo: number; flushHi: number; flushKy: number; soaksGoal: number; lifeLo: number; lifeHi: number
    farm: number[]; farmSum: number; studyYear: number; kyLog: number; kyShare: number; kyYears: number[]
    vt: { lb: number[]; logs: number[]; total: number; perLog: number; years: number[] }
    unh: { years: number[]; life: number }; cornellYear: number; strainLo: number; strainHi: number; bigLogMonths: string
  }
  logs: LogRow[]
  soak: SoakRow[]
  block: {
    w: number; firstLo: number; firstHi: number; aim: number; dryLo: number; dryHi: number; beLo: number; beHi: number; lbLo: number; lbHi: number
    incLo: number; incHi: number; trialWeeks: number; lebDays: number; chnDays: number; espDays: number; industryLo: number; industryHi: number; lebLo: number; lebHi: number; chnLo: number; chnHi: number
  }
  blocks: BlockRow[]
}

export const SH = raw as unknown as Shiitake

/** Pounds a year from logs that are fruiting: logs x soaks x pounds per soak (Cornell and Vermont range). */
export const logYear = (logs: number, soaks: number): [number, number] => [logs * soaks * SH.log.flushLo, logs * soaks * SH.log.flushHi]
/** Pounds over the life of the logs: 3 lb a log (low end, Cornell and Vermont) to 6 lb (Kentucky). */
export const logLife = (logs: number): [number, number] => [logs * SH.log.lifeLo, logs * SH.log.lifeHi]
/** First flush from blocks: the 0.3 to 1.4 lb measured on 5 lb blocks, scaled by block weight. */
export const blockFirst = (blocks: number, lb: number): [number, number] => [(blocks * SH.block.firstLo * lb) / SH.block.w, (blocks * SH.block.firstHi * lb) / SH.block.w]
/** All flushes from blocks: wet weight x dry share (40 to 50%) x published biological efficiency. */
export const blockAll = (blocks: number, lb: number): [number, number] => [blocks * lb * SH.block.dryLo * (SH.block.beLo / 100), blocks * lb * SH.block.dryHi * (SH.block.beHi / 100)]

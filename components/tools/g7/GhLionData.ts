/* Lion's mane growing timeline, read 2027-01-01. Built by tools/gems7_gh_lionsmane.py from data/gems7/gh/lm-*.txt, which checks every number against the saved source text. */
import raw from '@/lib/data/g7-lions-mane-grow.json'

export type Src = { n: string; u: string; kind: 'Supplier' | 'Extension' | 'Trial' }
/** unit d = days after the start date, m = months after it, y = growing seasons counted in calendar years after it, none = fixed text. */
export type Step = { n: string; unit: 'd' | 'm' | 'y' | 'none'; lo: number; hi: number; text: string; how: string; src: string[] }
export type Method = { k: string; n: string; start: string; weight: boolean; steps: Step[]; after: string }
export type StageRow = { src: string; setup: string; col: string; pin: string; harvest: string; next: string }
/** tf = fruiting temperature in °F and rhv = humidity in %, only where the source prints a figure. */
export type ParamRow = { stage: 'Spawn run' | 'Fruiting'; src: string; temp: string; rh: string; air: string; light: string; tf?: [number, number]; rhv?: [number, number] }
/** share = fresh grams as a percent of the wet block weight, our division, where the source gives both. */
export type TrialRow = { src: string; on: string; grams: string; be: string; share: number | null }
export type LogRow = { src: string; first: string; detail: string }
export type AtilaRow = { n: string; run: number; pin: number; harvest: number; total: number; be: number }
export type Lion = {
  read: string
  src: Record<string, Src>
  methods: Method[]
  grow: { lo: number; hi: number; trialLo: number; trialHi: number }
  stages: StageRow[]
  params: ParamRow[]
  trials: TrialRow[]
  yield: { gKgLo: number; gKgHi: number; beLo: number; beHi: number; oakG: number; oakBe: number; bestBe: number; third: number; kitLbLo: number; kitLbHi: number; logLb: number; logPeakLb: number }
  logs: LogRow[]
  atila: AtilaRow[]
}

export const LM = raw as unknown as Lion
export const method = (k: string) => LM.methods.find((m) => m.k === k) ?? LM.methods[0]

/* Rules for selling mushrooms by state and the inputs of the profit tool, read 2027-01-01. Built by tools/gems7_gh_sell.py from data/gems7/gh/se-*.txt (and three sh-* budgets), which checks every rule and figure against the saved source text. */
import raw from '@/lib/data/g7-sell-mushrooms.json'

export type Ref = { n: string; u: string; doc: string; raw: string }
export type StateRule = { st: string; ask: string; rule: string; agency: string; src: Ref[]; flag?: string }
export type Price = { k: string; n: string; median: number; lo: number; hi: number; listings: number; sellers: number; page: string }
export type Sell = {
  read: string
  pricesChecked: string
  fda: { n: string; u: string; species: number; deadly: number; toxic: number; suspected: number; rawOnly: number }
  states: StateRule[]
  verified: number
  asks: Record<string, number>
  unchecked: string[]
  maine: string
  cultivated: { st: string; rule: string; src: Ref }[]
  extra: { ncFact: Ref; gaDph: Ref }
  prices: Price[]
  budgets: {
    va: { lbSold: number; total: number; noLabor: number; perLbTotal: number; perLbNoLabor: number; perLbLabor: number; price: number; breakEvenLb: number; logs: number; src: Ref }
    fa: { price: number; profitLb: number; costLb: number; lbWeek: number; goal: number; src: Ref }
    uvm: { market: string; wholesale: string; src: Ref }
  }
}
export const SE = raw as unknown as Sell

/** Our grouping of what each state asks, in the order the filter shows them. */
export const GROUPS: { k: string; n: string; asks: string[] }[] = [
  { k: 'all', n: 'Any rule, summary only', asks: [] },
  { k: 'id', n: 'Certified, licensed or approved identifier', asks: ['Certified identifier', 'Approved identifier', 'State license'] },
  { k: 'rec', n: 'Records, license or case-by-case approval', asks: ['Buyer records', 'License and records', 'Approved source rule', 'Approval case by case'] },
  { k: 'no', n: 'Wild sales not allowed', asks: ['Not allowed'] },
]
export const inGroup = (k: string) => { const g = GROUPS.find((x) => x.k === k); return SE.states.filter((s) => !g || !g.asks.length || g.asks.includes(s.ask)) }

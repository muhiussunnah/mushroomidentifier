/* Liquid culture recipes, sterilizing times and shelf lives, read 2027-01-01. Built by tools/gems7_gl_liquid.py from data/gems7/gl/lc-*.txt, which checks every figure against the saved source text. */
import raw from '@/lib/data/g7-liquid-culture.json'

export type Sugar = { k: string; n: string; tbsp: number; by: string; note: string }
export type Recipe = { who: string; u: string; what: string; g: number; ml: number; pct: number; note: string }
export type Ster = { who: string; u: string; min: [number, number]; note: string }
export type Store = { who: string; u: string; life: string; best: string }
export const LC = raw as unknown as {
  read: string; sugars: Sugar[]; strengths: { p: number; who: string }[]; fills: { k: string; f: number; who: string }[]; jars: { k: string; n: string; ml: number }[]
  recipes: Recipe[]; sterilize: Ster[]; store: Store[]; dose: { perLb: [number, number]; bag5lb: number; kgBag: [number, number] }; grow: { first: [number, number]; fullWeeks: number }
}
/** Strength is grams of sugar for every 100 ml of water, the way all the guides count it. */
export const grams = (waterMl: number, pct: number) => (waterMl * pct) / 100
export const sterMin = Math.min(...LC.sterilize.map((s) => s.min[0]))
export const sterMax = Math.max(...LC.sterilize.map((s) => s.min[1]))
export const atFour = LC.recipes.filter((r) => r.pct >= 3.9 && r.pct <= 4.3).length

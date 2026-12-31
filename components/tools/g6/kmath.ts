/* Plain helpers the kitchen pages (server) and their widgets (client) both use. */
import ing from '@/lib/data/g6-ingredients.json'

export type Ing = { id: number; name: string; kcal: number; na: number; fat: number; sat: number; water: number; pro: number; cup?: number }
export const ING = ing.foods as unknown as Record<string, Ing>

export const fx = (n: number, d = 0) => (Math.round(n * 10 ** d) / 10 ** d).toLocaleString('en-US', { maximumFractionDigits: d })
export const usd = (n: number) => (Number.isInteger(n) ? `$${n.toLocaleString('en-US')}` : `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`)
export const pos = (s: string) => { const v = Number(String(s).replace(',', '.')); return Number.isFinite(v) && v > 0 ? v : 0 }

const NAMES: Record<string, string> = { '0.125': '1/8', '0.25': '1/4', '0.375': '3/8', '0.5': '1/2', '0.625': '5/8', '0.75': '3/4', '0.875': '7/8' }
const frac = (v: number, steps: number) => { const q = Math.round(v * steps) / steps; const w = Math.floor(q); return [w || '', NAMES[String(q - w)] ?? ''].filter(Boolean).join(' ') || '0' }
/** Cups and spoons the way a cook reads them: 12 tbsp is "3/4 cup", 1.5 tbsp is "1 1/2 tbsp". */
export function spoon(tbsp: number): string {
  if (tbsp >= 4) return `${frac(tbsp / 16, 8)} ${tbsp / 16 > 1.06 ? 'cups' : 'cup'}`
  if (tbsp >= 1) return `${frac(tbsp, 4)} tbsp`
  return `${frac(tbsp * 3, 8)} tsp`
}

/** USDA Food Buying Guide: 1 lb of fresh whole mushrooms gives 0.43 lb cooked, drained, and 8.30 quarter cups. */
export const COOKED_YIELD = 0.43
export const COOKED_CUPS_PER_LB = 8.3 / 4
export const RAW_CUPS_PER_LB = 18.7 / 4

/* Homemade cream of mushroom, sized to one 10.5 oz can (298 g).
   Sauce: Iowa State food preparation lab manual, medium (2 tbsp fat + 2 tbsp flour per cup of milk) or thick (3 + 3), 1/8 tsp salt per cup.
   Cornstarch is half the flour by volume (Illinois Extension). Mushrooms shrink to 43% of their weight (USDA). */
export const CAN_G = 298
export type SoupOpts = { cans: number; thick: boolean; dairyFree: boolean; glutenFree: boolean; noSalt: boolean; noMushroom: boolean }
export type SoupLine = { k: string; what: string; amount: string; g: number; kcal: number; na: number; fat: number }
const MUSHROOM = { kcal: 22, na: 5, fat: 0.34 }

export function soup(o: SoupOpts): { lines: SoupLine[]; finished: number; kcal: number; na: number; fat: number } {
  const n = o.cans, cups = 0.75 * n, spoons = (o.thick ? 3 : 2) * cups
  const add = (k: string, what: string, amount: string, g: number, f: { kcal: number; na: number; fat: number }): SoupLine => ({ k, what, amount, g, kcal: (g * f.kcal) / 100, na: (g * f.na) / 100, fat: (g * f.fat) / 100 })
  const lines: SoupLine[] = []
  if (o.noMushroom) lines.push(add('v', 'cauliflower, chopped very small', `${fx((73 * n) / 28.35, 1)} oz`, 73 * n, ING.cauliflower))
  else lines.push(add('m', 'white or cremini mushrooms, chopped', `${fx(6 * n, 1)} oz`, 170 * n, MUSHROOM))
  if (o.dairyFree) lines.push(add('f', 'olive oil', spoon(spoons), (spoons * (ING.oil.cup as number)) / 16, ING.oil))
  else lines.push(add('f', 'unsalted butter', spoon(spoons), (spoons * (ING.butter.cup as number)) / 16, ING.butter))
  if (o.glutenFree) lines.push(add('t', 'cornstarch, stirred into the cold milk', spoon(spoons / 2), ((spoons / 2) * (ING.cornstarch.cup as number)) / 16, ING.cornstarch))
  else lines.push(add('t', 'all-purpose flour', spoon(spoons), (spoons * (ING.flour.cup as number)) / 16, ING.flour))
  if (o.dairyFree) lines.push(add('l', 'plain unsweetened almond milk', spoon(cups * 16), cups * (ING.almondMilk.cup as number), ING.almondMilk))
  else lines.push(add('l', 'whole milk', spoon(cups * 16), cups * (ING.milk.cup as number), ING.milk))
  if (!o.noSalt) lines.push(add('s', 'table salt', spoon((0.125 * cups) / 3), (0.125 * cups * (ING.salt.cup as number)) / 48, ING.salt))
  const sum = (k: 'kcal' | 'na' | 'fat' | 'g') => lines.reduce((a, l) => a + l[k], 0)
  const finished = sum('g') - (o.noMushroom ? 0 : 170 * n * (1 - COOKED_YIELD))
  return { lines, finished, kcal: sum('kcal'), na: sum('na'), fat: sum('fat') }
}

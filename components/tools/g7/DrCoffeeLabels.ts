/* Mushroom coffee labels for /what-is-mushroom-coffee.
   Rows marked NIH or Target were read on 2027-01-01 (NIH Dietary Supplement Label Database label copies, Target listings).
   The other rows reuse what our lion's mane coffee table (g6/lionsCoffee.ts) and caffeine chart (g5-coffee.json) already hold,
   with the source and date recorded there. Those brand stores refused automated reading on 2027-01-01, so they could not be re-read that day. */
import { COFFEES } from '@/components/tools/g6/lionsCoffee'
import { PACKS, nih } from './DrBrandLabels'

export const READ = '2027-01-01'
export type Amt = 'each' | 'total' | 'none'
export type Part = 'Fruiting body' | 'Mycelium or both' | 'Not stated'
export type Label = {
  id: string; brand: string; name: string; fmt: 'Instant' | 'Ground'; mush: string[]; part: Part; amt: Amt; amtText: string
  /** Mushroom milligrams divided by the scoop weight, where the label prints both. */
  share: number | null
  caf: number | null; extra: string; src: string; u: string; d: string
}
const old = (id: string) => { const c = COFFEES.find((x) => x.id === id); if (!c) throw new Error(id); return c }
const part = (p: string): Part => (p.startsWith('Fruiting') ? 'Fruiting body' : /^Both|^Mycelium/.test(p) ? 'Mycelium or both' : 'Not stated')
const from = (id: string, fmt: Label['fmt'], mush: string[], amt: Amt, amtText: string, share: number | null, extra: string): Label => {
  const c = old(id); return { id, brand: c.brand, name: c.name, fmt, mush, part: part(c.part), amt, amtText, share, caf: c.caf, extra, src: c.src, u: c.u, d: c.d }
}
const ryze = PACKS.find((p) => p.id === 'ryze-med')!; const dose = PACKS.find((p) => p.id === 'dose-med')!
const FOUR = ['Chaga', 'Reishi', "Lion's mane", 'Cordyceps']

export const LABELS: Label[] = [
  { id: 'ryze', brand: 'RYZE', name: 'Mushroom Coffee, medium roast', fmt: 'Instant', mush: ryze.mushrooms, part: 'Not stated', amt: 'total', amtText: '2,000 mg for six mushrooms, in the listing', share: 2000 / (ryze.g * 1000), caf: ryze.caf, extra: 'Acacia, inulin and tapioca fiber', src: 'Target listing', u: ryze.u, d: READ },
  { id: 'dose', brand: 'Everyday Dose', name: 'Coffee+ medium roast', fmt: 'Instant', mush: dose.mushrooms, part: 'Fruiting body', amt: 'none', amtText: 'Hidden in a 9,000 mg blend with collagen and coffee', share: null, caf: dose.caf, extra: 'Bovine collagen, L-theanine', src: 'Target listing', u: dose.u, d: READ },
  { id: 'om', brand: 'Om', name: 'Mushroom Coffee Blend', fmt: 'Instant', mush: ["Lion's mane", 'Cordyceps', 'Turkey tail', 'Reishi'], part: 'Mycelium or both', amt: 'total', amtText: '2,000 mg for three mushrooms, plus 100 mg reishi extract', share: 2100 / 5900, caf: 120, extra: 'Ginkgo blend, 150 mg. Myceliated oats in the ingredients', src: 'NIH label, entered Oct 24, 2024', u: nih(318048), d: READ },
  { id: 'oml', brand: 'Om', name: 'Mushroom Coffee Latte Blend', fmt: 'Instant', mush: ["Lion's mane", 'Cordyceps', 'Reishi', 'Chaga'], part: 'Mycelium or both', amt: 'total', amtText: '2,000 mg for four mushrooms', share: 2000 / 8000, caf: 116, extra: 'Maple sugar (2 g added sugars), astragalus 100 mg, monk fruit. Oats in the ingredients', src: 'NIH label, entered Sep 22, 2022', u: nih(272014), d: READ },
  { id: 'sun', brand: 'Sun Alchemy', name: 'Mushroom Coffee sachets', fmt: 'Instant', mush: ['Reishi', "Lion's mane", 'Chaga', 'Cordyceps'], part: 'Fruiting body', amt: 'none', amtText: 'No amounts. 5.5 g sachet', share: null, caf: null, extra: 'Nothing else listed', src: 'NIH label, entered Aug 23, 2022', u: nih(272309), d: READ },
  { id: 'max', brand: 'Max Fit', name: 'Ten Mushrooms Coffee', fmt: 'Instant', mush: ['Chaga', 'Reishi', "Lion's mane", 'Maitake', 'Shiitake', 'Cordyceps', 'Turkey tail', 'King trumpet', 'Willow bracket', 'Agaricus blazei'], part: 'Not stated', amt: 'none', amtText: 'No amounts. Ten extracts listed', share: null, caf: null, extra: 'Nothing else listed', src: 'NIH label, entered Apr 24, 2025', u: nih(329205), d: READ },
  { id: 'herb', brand: 'Herb Stop', name: 'Mushroom Coffee', fmt: 'Instant', mush: ["Lion's mane", 'Cordyceps', 'Chaga'], part: 'Not stated', amt: 'none', amtText: 'No amounts', share: null, caf: null, extra: 'Coconut milk is listed first, ahead of the coffee. Also tapioca maltodextrin, acacia fiber, coconut palm sugar, stevia', src: 'NIH label, entered Oct 24, 2023', u: nih(297138), d: READ },
  from('mud', 'Instant', FOUR, 'each', '562 mg of each of four mushrooms', 2250 / 5000, 'Not recorded'),
  from('mercola', 'Instant', ["Lion's mane"], 'each', "500 mg lion's mane extract, 90 mg of it beta-glucan", null, 'Not recorded'),
  from('fsg', 'Ground', ["Lion's mane", 'Chaga'], 'each', "250 mg lion's mane and 250 mg chaga", null, 'Not recorded'),
  from('neu', 'Instant', ["Lion's mane", 'Cordyceps', 'Chaga', 'Reishi', 'Turkey tail'], 'none', 'No amounts on the page', null, 'Not recorded'),
  from('lar', 'Instant', ["Lion's mane", 'Chaga', 'Reishi', 'Cordyceps', 'Maitake', 'Shiitake', 'Turkey tail'], 'none', 'No amounts on the page', null, 'Not recorded'),
  from('laird', 'Ground', ["Lion's mane", 'Chaga', 'Cordyceps', 'Maitake'], 'none', 'No amounts on the bag', null, 'Not recorded'),
  from('clevr', 'Instant', ["Lion's mane", 'Reishi'], 'none', 'No amounts on the page', null, 'Not recorded'),
]
export const AMT_TEXT: Record<Amt, string> = { each: 'Amount for each mushroom', total: 'One total for all mushrooms', none: 'No mushroom amount' }

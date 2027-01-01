/* RYZE and Everyday Dose labels, as read on 2027-01-01.
   Two kinds of source: the Target listing of the retail bag (price and label info read that day) and the label copy
   kept by the NIH Dietary Supplement Label Database (DSLD), which carries the date NIH entered it.
   Both brand stores (ryzesuperfoods.com, everydaydose.com) refused automated reading that day (HTTP 429 and 403), so nothing here comes from them.
   Raw: data/gems7/dr/pages/ (NIH json + label pdf), Target pages read through WebFetch (quotes in data/gems7/dr/target-labels.json). */
export const READ = '2027-01-01'
export const nih = (id: number) => `https://dsld.od.nih.gov/label/${id}`
const OZ = 28.3495

export type Pack = {
  id: string; brand: 'RYZE' | 'Everyday Dose'; name: string; src: 'Target' | 'NIH'; u: string
  /** Date on the source: the day we read Target, or the day NIH entered the label. */
  d: string
  usd: number | null; grams: number; servings: number
  /** Grams per serving: printed on the label, or the bag weight divided by the servings. */
  g: number; gPrinted: boolean
  kcal: number; fat: number | null; carb: number | null; fiber: number | null; protein: number
  caf: number | null; cafNote: string
  /** Ingredient list in label order. */
  ing: string[]
  mushrooms: string[]
  /** What the label or listing says about the amount of mushroom. */
  amount: string
  part: string
}

export const PACKS: Pack[] = [
  { id: 'ryze-med', brand: 'RYZE', name: 'Organic Medium Roast Mushroom Coffee, 4.2 oz', src: 'Target', u: 'https://www.target.com/p/-/A-94825538', d: READ, usd: 17.99, grams: 4.2 * OZ, servings: 20, g: (4.2 * OZ) / 20, gPrinted: false,
    kcal: 20, fat: 0, carb: 5, fiber: 2, protein: 1, caf: 50, cafNote: 'about 50 mg, from the listing, not the facts panel',
    ing: ['Organic instant coffee', 'Organic RYZE SUPER6 mushroom blend (cordyceps, reishi, king trumpet, shiitake, turkey tail, lion\'s mane)', 'Organic prebiotic blend (acacia fiber, inulin fiber, tapioca fiber)'],
    mushrooms: ['Cordyceps', 'Reishi', 'King trumpet', 'Shiitake', 'Turkey tail', "Lion's mane"], amount: '2,000 mg for all six together, stated in the listing. No amount per mushroom', part: 'Not stated' },
  { id: 'ryze-dark', brand: 'RYZE', name: 'Dark Roast Mushroom Coffee, 4.2 oz', src: 'Target', u: 'https://www.target.com/p/ryze-mushroom-coffee-4-2oz/-/A-95242666', d: READ, usd: 17.99, grams: 4.2 * OZ, servings: 20, g: (4.2 * OZ) / 20, gPrinted: false,
    kcal: 20, fat: 0, carb: 5, fiber: 2, protein: 1, caf: 90, cafNote: 'about 90 mg, from the listing',
    ing: ['Instant coffee', 'RYZE SUPER6 mushroom blend, organic (cordyceps, reishi, king trumpet, shiitake, turkey tail, lion\'s mane)', 'Prebiotic blend (acacia fiber, inulin fiber, tapioca fiber)'],
    mushrooms: ['Cordyceps', 'Reishi', 'King trumpet', 'Shiitake', 'Turkey tail', "Lion's mane"], amount: '2,000 mg for all six together, stated in the listing', part: 'Not stated' },
  { id: 'ryze-nih', brand: 'RYZE', name: 'Mushroom Coffee, 180 g bag (label copy at NIH)', src: 'NIH', u: nih(305287), d: '2023-11-22', usd: null, grams: 180, servings: 30, g: 6, gPrinted: true,
    kcal: 15, fat: 1, carb: 1, fiber: 0.5, protein: 0, caf: null, cafNote: 'not on the label',
    ing: ['RYZE organic mushroom blend (cordyceps, reishi, lion\'s mane, turkey tail, king trumpet, shiitake)', 'Organic arabica coffee', 'Organic coconut milk', 'Organic MCT oil'],
    mushrooms: ['Cordyceps', 'Reishi', "Lion's mane", 'Turkey tail', 'King trumpet', 'Shiitake'], amount: 'No amount anywhere on the facts panel', part: 'Not stated' },
  { id: 'dose-med', brand: 'Everyday Dose', name: 'Coffee+ Medium Roast, 4.4 oz', src: 'Target', u: 'https://www.target.com/p/everyday-dose-medium-roast-coffee-4-4oz/-/A-94499978', d: READ, usd: 14.99, grams: 4.4 * OZ, servings: 14, g: (4.4 * OZ) / 14, gPrinted: false,
    kcal: 25, fat: null, carb: null, fiber: null, protein: 5, caf: 90, cafNote: '90 mg, from the listing',
    ing: ['Proprietary blend, 9,000 mg: hydrolyzed bovine collagen peptides, coffee, L-theanine, organic chaga fruiting body extract, organic lion\'s mane fruiting body extract'],
    mushrooms: ['Chaga', "Lion's mane"], amount: 'Not stated. Both mushrooms sit inside one 9,000 mg blend with the collagen and the coffee', part: 'Fruiting body extract' },
  { id: 'dose-mild', brand: 'Everyday Dose', name: 'Coffee+ Mild Roast, half caff, 3.6 oz', src: 'Target', u: 'https://www.target.com/p/everyday-dose-mild-roast-coffee-3-6oz/-/A-94499976', d: READ, usd: 14.99, grams: 3.6 * OZ, servings: 14, g: 7.3, gPrinted: true,
    kcal: 25, fat: null, carb: 1, fiber: null, protein: 5, caf: 45, cafNote: '45 mg, from the listing',
    ing: ['Proprietary blend, 7,300 mg: hydrolyzed bovine collagen peptides, coffee, L-theanine, organic chaga fruiting body extract, organic lion\'s mane fruiting body extract'],
    mushrooms: ['Chaga', "Lion's mane"], amount: 'Not stated. Both mushrooms sit inside one 7,300 mg blend with the collagen and the coffee', part: 'Fruiting body extract' },
  { id: 'dose-nih', brand: 'Everyday Dose', name: 'Mushroom Coffee+, 30 servings (label copy at NIH)', src: 'NIH', u: nih(315153), d: '2024-05-23', usd: null, grams: 210, servings: 30, g: 7, gPrinted: true,
    kcal: 25, fat: null, carb: 1, fiber: null, protein: 4, caf: null, cafNote: 'not on the label',
    ing: ['Hydrolyzed bovine collagen peptides, 4,725 mg', 'Mushrooms + nootropics blend, 2,275 mg: coffee bean extract, L-theanine, organic chaga fruiting body double extract, organic lion\'s mane fruiting body extract'],
    mushrooms: ['Chaga', "Lion's mane"], amount: 'Not stated. The two mushrooms share a 2,275 mg blend with the coffee extract and L-theanine', part: 'Fruiting body extract, standardized to over 15% beta-glucans' },
]
export const pack = (id: string) => PACKS.find((p) => p.id === id) as Pack
export const perServing = (p: Pack) => (p.usd ? p.usd / p.servings : 0)
/** The other sources named on the pages. */
export const SUPPCO = 'https://supp.co/products/everyday-dose-coffee-772778835875'
export const FDA_CAF = 'https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much'

/* Grain spawn numbers, read 2027-01-01 (raw: data/gems6/grow/gs-*.txt). Bushel weights: Iowa Code 210.10. Bushel volume: 2150.42 cubic inches = 35.239 liters (NIST Circular 425). */
export const G_SRC = {
  iowa: 'https://www.legis.iowa.gov/docs/code/2018/210.10.pdf', nist: 'https://nvlpubs.nist.gov/nistpubs/Legacy/circ/nbscircular425.pdf',
  psu: 'https://plantpath.psu.edu/about/facilities/mushroom/cultures-spawn/spawn-preparation', sare: 'https://projects.sare.org/project-reports/fne14-795/',
  uc: 'https://ucanr.edu/sites/default/files/2011-06/111961.pdf', uf: 'https://ask.ifas.ufl.edu/publication/ss663', uf2: 'https://ask.ifas.ufl.edu/publication/SS662/pdf',
  gro: 'https://grocycle.com/how-to-make-grain-spawn/', root: 'https://www.rootlab.com.au/grow-mushrooms/preparing-mushroom-grain-spawn-a-comprehensive-guide/',
  pat: 'https://patents.google.com/patent/US4542608', pat2: 'https://patents.google.com/patent/US6041544', con: 'https://grocycle.com/mushroom-contamination/',
}
const BU_L = 35.239; const LB = 453.592
/** lb = pounds per bushel, start = moisture of the dry grain (UC measured rye 11.4% and millet 10%; rye's figure is used for the rest). */
export type Grain = { k: string; n: string; lb: number; start: number; prep: string }
export const GRAINS: Grain[] = [
  { k: 'rye', n: 'Rye', lb: 56, start: 0.114, prep: 'Soak 12 to 24 hours, then simmer 10 to 30 minutes' },
  { k: 'wheat', n: 'Wheat', lb: 60, start: 0.114, prep: 'Soak 12 to 24 hours, simmer 10 to 20 minutes. Turns mushy if soaked too long' },
  { k: 'millet', n: 'Millet', lb: 50, start: 0.1, prep: 'Soak about 12 hours. No boiling needed' },
  { k: 'oats', n: 'Whole oats', lb: 32, start: 0.114, prep: 'Soak 12 to 36 hours' },
  { k: 'popcorn', n: 'Popcorn', lb: 56, start: 0.114, prep: 'Purdue lists it as usable but prints no soak time' },
]
/** Grams of dry grain in one liter. */
export const density = (g: Grain) => (g.lb * LB) / BU_L
/** Liters. The bag is set by weight: 1,400 g dry rye in the SARE trial. */
export const JARS: [string, string, number][] = [['pint', 'Pint jars', 0.4732], ['quart', 'Quart jars', 0.9464], ['half', 'Half gallon jars', 1.8927], ['bag', 'Filter bags', 0]]
export const BAG_DRY = 1400
export const dryPer = (jar: string, fill: number, g: Grain) => { const v = JARS.find((j) => j[0] === jar)?.[2] ?? 0; return v ? v * fill * density(g) : (BAG_DRY * g.lb) / 56 }
export const soak = (dry: number, s: number, m: number) => (dry * (1 - s)) / (1 - m) - dry

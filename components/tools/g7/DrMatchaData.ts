/* Mushroom matcha labels and measured caffeine in plain matcha.
   NIH rows: label copies in the NIH Dietary Supplement Label Database, read 2027-01-01 (raw json in data/gems7/dr/pages/). `labelDate` is the day NIH entered the label.
   Target row: store listing read 2027-01-01. "Brand page" rows reuse the figures our caffeine chart holds (lib/data/g5-coffee.json, read 2026-12-25);
   those stores refused automated reading on 2027-01-01. */
import { nih } from './DrBrandLabels'
export const READ = '2027-01-01'
const PMC = 'https://pmc.ncbi.nlm.nih.gov/articles/'
export const KOCHMAN = PMC + 'PMC7796401/'; export const JAKUBCZYK = PMC + 'PMC11049459/'; export const KOLACKOVA = 'https://pubmed.ncbi.nlm.nih.gov/31832980/'

export type Matcha = {
  id: string; brand: string; name: string; g: number | null; servings: number | null; kcal: number | null
  /** Grams of matcha per serving, only where the label prints it. */
  matcha: number | null; matchaText: string
  caf: number | null; cafText: string
  mush: string[]; mushText: string; sweet: string; extra: string
  usd: number | null; usdText: string; usdDate: string
  src: string; u: string; d: string; labelDate?: string
}
export const MATCHAS: Matcha[] = [
  { id: 'further', brand: 'Further Food', name: 'Superfood Matcha', g: 2.5, servings: 30, kcal: null, matcha: 1.63, matchaText: '1,630 mg', caf: null, cafText: 'Not stated', mush: ['Cordyceps'], mushText: 'Inside an 870 mg blend with wheatgrass, ashwagandha and ginger', sweet: 'None. Label says sugar-free', extra: 'Wheatgrass, ashwagandha, ginger', usd: null, usdText: 'Not read', usdDate: '', src: 'NIH label', u: nih(286850), d: READ, labelDate: '2023-06-22' },
  { id: 'dose', brand: 'Everyday Dose', name: 'Mushroom Matcha+', g: 7, servings: 14, kcal: 20, matcha: null, matchaText: 'Not stated. Matcha and both mushrooms share a 1,918 mg blend on the 2024 label', caf: 40, cafText: '40 mg', mush: ["Lion's mane", 'Chaga'], mushText: 'Fruiting body extracts, amounts not stated', sweet: 'None listed', extra: 'Bovine collagen, 5,082 mg on the 2024 label', usd: 14.99 / 14, usdText: '$14.99 for 14 servings at Target', usdDate: READ, src: 'NIH label and Target listing', u: nih(317537), d: READ, labelDate: '2024-08-22' },
  { id: 'om', brand: 'Om', name: 'Mushroom Matcha Latte Blend', g: 8, servings: 30, kcal: 25, matcha: null, matchaText: 'Not stated', caf: 26, cafText: '26 mg', mush: ["Lion's mane", 'Reishi', 'Chaga', 'Turkey tail'], mushText: '2,000 mg of mushroom powder for all four. Myceliated oats in the ingredients', sweet: 'Maple sugar, 3 g added sugars, and monk fruit', extra: 'Tulsi, 130 mg', usd: 2.9, usdText: 'Per cup, brand page', usdDate: '2026-12-25', src: 'NIH label', u: nih(272017), d: READ, labelDate: '2022-08-23' },
  { id: 'ancient', brand: 'Ancient Nutrition', name: 'Ancient Elixirs Superfood Matcha', g: 10.7, servings: 20, kcal: 70, matcha: null, matchaText: 'Not stated. Part of a 10.4 g blend', caf: 135, cafText: '135 mg, from matcha and coffee cherry', mush: ['Chaga', 'Reishi'], mushText: 'Extracts, amounts not stated', sweet: 'Stevia leaf extract', extra: 'MCTs from coconut, coconut milk, ashwagandha, coffee fruit extract', usd: null, usdText: 'Not read', usdDate: '', src: 'NIH label', u: nih(287151), d: READ, labelDate: '2023-06-22' },
  { id: 'ryze', brand: 'RYZE', name: 'Mushroom Matcha', g: 6, servings: 30, kcal: 25, matcha: null, matchaText: 'Not stated', caf: 30, cafText: 'About 30 mg, brand page, not on the label', mush: ['Cordyceps', 'Reishi', "Lion's mane", 'Shiitake', 'King trumpet', 'Turkey tail'], mushText: 'Six mushrooms, amounts not stated', sweet: 'None listed', extra: 'Coconut milk powder, MCT oil powder, blue spirulina, pink salt', usd: null, usdText: 'Not read', usdDate: '', src: 'NIH label', u: nih(316269), d: READ, labelDate: '2024-10-24' },
  { id: 'moon', brand: 'Moon Juice', name: 'Cosmic Matcha', g: 13, servings: 10, kcal: 80, matcha: null, matchaText: 'Not stated', caf: null, cafText: 'Not stated', mush: ['Tremella'], mushText: 'Inside a 7.6 g blend with rice bran solubles', sweet: 'Stevia leaf extract. 2 g sugars, 0 g added', extra: 'Goji, schisandra, ashwagandha, amla, pearl extract, lucuma', usd: null, usdText: 'Not read', usdDate: '', src: 'NIH label', u: nih(220443), d: READ, labelDate: '2020-05-22' },
  { id: 'mud', brand: 'MUD\\WTR', name: 'Matcha', g: 6, servings: null, kcal: null, matcha: null, matchaText: 'Not recorded', caf: 55, cafText: '55 mg per tablespoon', mush: ['Chaga', 'Reishi', "Lion's mane", 'Cordyceps'], mushText: 'Amounts not recorded', sweet: 'Not recorded', extra: 'Not recorded', usd: null, usdText: 'Not read', usdDate: '', src: 'Brand page', u: 'https://mudwtr.com/products/matcha-starter-kit', d: '2026-12-25' },
  { id: 'clevr', brand: 'Clevr Blends', name: 'Matcha SuperLatte', g: null, servings: null, kcal: null, matcha: null, matchaText: 'Not recorded', caf: null, cafText: 'Not stated on the page', mush: ["Lion's mane", 'Reishi'], mushText: 'Amounts not recorded', sweet: 'Not recorded', extra: 'Not recorded', usd: 2.07, usdText: 'Per cup, brand page', usdDate: '2026-12-25', src: 'Brand page', u: 'https://clevrblends.com/products/matcha-superlatte', d: '2026-12-25' },
]
/** Measured caffeine in matcha powder, mg per gram. */
export const CAF = { lo: 14.4, hi: 44.4 }
export const CAF_ROWS: { what: string; mg: string; s: string; u: string }[] = [
  { what: 'Matcha samples, as summarized in a 2020 review', mg: '18.9 to 44.4 mg per g', s: 'Kochman and others, Molecules 2020', u: KOCHMAN },
  { what: 'Matcha samples in a 2020 lab study, as quoted by a later paper', mg: '14.4 to 34.1 mg per g', s: 'Koláčková and others, 2020, quoted in Foods 2024', u: JAKUBCZYK },
  { what: 'One matcha measured in 2024', mg: '2.2 mg per g, far below the others', s: 'Jakubczyk and others, Foods 2024', u: JAKUBCZYK },
  { what: 'Other green teas, for comparison', mg: '11.3 to 24.67 mg per g', s: 'Kochman and others, 2020', u: KOCHMAN },
]

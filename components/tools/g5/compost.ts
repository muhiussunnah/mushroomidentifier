/** Compost facts shared by the five compost pages. */
import raw from '@/lib/data/g5-compost.json'
export type Supplier = { n: string; s: string; c: string; b: 'bulk' | 'both'; p: number | null; d: boolean; u: string; t: string; x: boolean }
export type Compost = { name: string; n: number; N: number[]; P: number[]; K: number[]; ph: number[]; ec: number[]; cn: number[] }
export type FreshManure = { name: string; n: number; N: number; P: number; K: number; w: number }
export type Turf = { n: string; s: 'cool' | 'warm'; lo: number | null; hi: number; src: 'usu' | 'uf' }
type T3 = [number, number, number]
export const C = raw as unknown as {
  checked: string; suppliers: Supplier[]; median: number; low: number; high: number; priced: number
  wet: Record<'ph' | 'c_to_n' | 'soluble_salts' | 'moisture_pct' | 'organic_matter_pct' | 'total_n_pct' | 'p2o5_pct_computed' | 'k2o_pct_computed' | 'ca_pct', T3>
  yard: Record<'bulk_density' | 'organic_matter' | 'total_n' | 'p2o5_computed' | 'k2o_computed' | 'ca', T3>
  composts: Compost[]; fresh: FreshManure[]; plants: import('./PlantCheck').Plant[]; turf: Turf[]
}
export const FACTS = { lb: C.yard.bulk_density[0], lbLow: C.yard.bulk_density[1], lbHigh: C.yard.bulk_density[2], n: C.yard.total_n[0], p: C.yard.p2o5_computed[0], k: C.yard.k2o_computed[0] }
export const SRC = {
  penn: 'https://npn.rngr.net/publications/fnn/2011-winter/new-nursery-literature/analysis-of-fresh-mushroom-compost/at_download/file',
  osu: 'https://s3.wp.wsu.edu/uploads/sites/2056/2023/02/OSU-How-to-Use-Compost-in-Gardens-and-Landscapes-em9308.pdf',
  osuLab: 'https://extension.oregonstate.edu/sites/extd8/files/documents/em9217.pdf',
  umd: 'https://extension.umd.edu/resource/organic-matter-and-soil-amendments', umdManure: 'https://extension.umd.edu/resource/manure-summary-report',
  nc: 'https://www.ncagr.gov/divisions/agronomic-services/waste-compost-analysis/nutrient-concentrations-compost',
  fao: 'https://www.fao.org/4/Y4263E/y4263e0e.htm', tn: 'https://plantsciences.tennessee.edu/wp-content/uploads/sites/25/2021/10/Desired-pH-Range-List.pdf', clemson: 'https://hgic.clemson.edu/factsheet/changing-the-ph-of-your-soil/',
  turf: 'https://plantscience.psu.edu/research/centers/turf/research/papers/2007/pub-aamlid', usu: 'https://extension.usu.edu/yardandgarden/research/growing-turf-on-salt-affected-sites', uf: 'https://ask.ifas.ufl.edu/publication/ss317', ude: 'https://www.udel.edu/academics/colleges/canr/news/2021/march/adding-compost-to-improve-turfgrass-quality/', rhs: 'https://www.rhs.org.uk/advice/profile?pid=294',
}
export const usd = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`
export const rng = (r: number[], u = '') => `${r[0]} to ${r[1]}${u}`

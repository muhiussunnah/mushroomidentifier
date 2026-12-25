/** Listed prices per kind of mushroom behind the price pages. Built by tools/mushroom_price_data.py; each row links to the seller's page. */
import raw from '@/lib/data/mushroom-prices.json'

export type Form = 'fresh' | 'dried' | 'frozen'
export type PriceRow = { kind: string; form: Form; seller: string; product: string; url: string; pack: string; oz: number; price: number; perLb: number; inStock: boolean | null }
export const priceData = raw as unknown as { checked: string; rows: PriceRow[] }

export const KIND: Record<string, { name: string; plural: string; latin: string }> = {
  'white-truffle': { name: 'White truffle (Alba)', plural: 'white truffles', latin: 'Tuber magnatum' },
  'black-winter-truffle': { name: 'Black winter truffle (Perigord)', plural: 'black winter truffles', latin: 'Tuber melanosporum' },
  'burgundy-truffle': { name: 'Burgundy truffle', plural: 'burgundy truffles', latin: 'Tuber uncinatum' },
  'black-summer-truffle': { name: 'Black summer truffle', plural: 'black summer truffles', latin: 'Tuber aestivum' },
  'oregon-truffle': { name: 'Oregon truffle (white and black)', plural: 'Oregon truffles', latin: 'Tuber oregonense and Leucangium carthusianum' },
  chanterelle: { name: 'Chanterelle', plural: 'chanterelles', latin: 'Cantharellus' },
  shiitake: { name: 'Shiitake', plural: 'shiitake mushrooms', latin: 'Lentinula edodes' },
  oyster: { name: 'Oyster', plural: 'oyster mushrooms', latin: 'Pleurotus ostreatus' },
  'king-oyster': { name: 'King oyster', plural: 'king oyster mushrooms', latin: 'Pleurotus eryngii' },
  'lions-mane': { name: "Lion's mane", plural: "lion's mane mushrooms", latin: 'Hericium erinaceus' },
  maitake: { name: 'Maitake (hen of the woods)', plural: 'maitake mushrooms', latin: 'Grifola frondosa' },
  matsutake: { name: 'Matsutake', plural: 'matsutake mushrooms', latin: 'Tricholoma' },
  morel: { name: 'Morel', plural: 'morels', latin: 'Morchella' },
}

export type Range = { n: number; sellers: number; low: number; mid: number; high: number }
const median = (v: number[]) => { const a = [...v].sort((x, y) => x - y); const m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2 }

export const rowsOf = (kind: string, form?: Form) => priceData.rows.filter((r) => r.kind === kind && (!form || r.form === form)).sort((a, b) => a.perLb - b.perLb)
export function rangeOf(kind: string, form: Form): Range | null {
  const rows = rowsOf(kind, form)
  if (!rows.length) return null
  const v = rows.map((r) => r.perLb)
  return { n: v.length, sellers: new Set(rows.map((r) => r.seller)).size, low: Math.min(...v), mid: median(v), high: Math.max(...v) }
}

/** Same product from the same seller: smallest pack against the largest, per pound. */
export function packGaps(kinds: string[], form?: Form) {
  const groups = new Map<string, PriceRow[]>()
  for (const r of priceData.rows) if (kinds.includes(r.kind) && (!form || r.form === form)) groups.set(`${r.seller}|${r.product}|${r.form}`, [...(groups.get(`${r.seller}|${r.product}|${r.form}`) ?? []), r])
  return Array.from(groups.values()).filter((g) => g.length > 1).map((g) => {
    const s = [...g].sort((a, b) => a.oz - b.oz)
    return { small: s[0], large: s[s.length - 1], saving: 1 - s[s.length - 1].perLb / s[0].perLb }
  }).sort((a, b) => b.saving - a.saving)
}

import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import CannedPick from '@/components/tools/g6/CannedPick'
import KitchenTable, { type KRow } from '@/components/tools/g6/KitchenTable'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, fdcUrl, fmt, type Food } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import data from '@/lib/data/g6-canned.json'

type R = { id: number; brand: string; kind: string; cut: string; nosalt: boolean; serv: number; kcal: number; na: number; date: string }
const rows = data.rows as unknown as R[]
const median = (v: number[]) => { const a = [...v].sort((x, y) => x - y); const m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2 }
const salted = rows.filter((r) => !r.nosalt), plain = rows.filter((r) => r.nosalt)
const white = salted.filter((r) => r.kind === 'white button')
const mid = median(white.map((r) => r.na)), midPlain = median(plain.map((r) => r.na))
const lowest = [...white].sort((a, b) => a.na - b.na)[0], highest = [...salted].sort((a, b) => b.na - a.na)[0]
const brands = new Set(rows.map((r) => r.brand)).size
const food = (id: number) => nutrition.foods.find((f) => f.fdcId === id) as Food
const canned = food(169254), raw = food(169251), boiled = food(169252)
const name = (r: R) => `${r.brand}${r.kind === 'white button' ? '' : `, ${r.kind}`}${r.cut ? `, ${r.cut}` : ''}${r.nosalt ? ', no salt added' : ''}`
const kinds = Array.from(new Set(salted.map((r) => r.kind))).map((k) => { const v = salted.filter((r) => r.kind === k).map((r) => r.na); return { k, n: v.length, lo: Math.min(...v), mid: median(v), hi: Math.max(...v) } }).sort((a, b) => b.n - a.n)
const CHECKED = data.checked
const oldest = [...rows].sort((a, b) => (a.date < b.date ? -1 : 1))[0], newest = [...rows].sort((a, b) => (a.date < b.date ? 1 : -1))[0]
const DESC = `Canned mushrooms carry about ${fmt(mid, 0)} mg of sodium per 100 g, and no salt added cans about ${fmt(midPlain, 0)} mg. Compare ${rows.length} USDA labels from ${brands} brands, and canned with fresh.`
const NUT: { k: string; l: string; u: string; d: number }[] = [{ k: 'kcal', l: 'Calories', u: '', d: 0 }, { k: 'sodium', l: 'Sodium', u: ' mg', d: 0 }, { k: 'protein', l: 'Protein', u: ' g', d: 1 }, { k: 'fiber', l: 'Fiber', u: ' g', d: 1 }, { k: 'potassium', l: 'Potassium', u: ' mg', d: 0 }, { k: 'riboflavin', l: 'Riboflavin (B2)', u: ' mg', d: 2 }, { k: 'niacin', l: 'Niacin (B3)', u: ' mg', d: 1 }, { k: 'selenium', l: 'Selenium', u: ' mcg', d: 1 }]
const faq: Faq[] = [
  { q: 'Are canned mushrooms good for you?', a: `They are low in calories (${fmt(canned.n.kcal, 0)} per 100 g) and give ${fmt(canned.n.fiber)} g of fiber, but regular cans are salty: ${fmt(canned.n.sodium, 0)} mg of sodium per 100 g in the USDA reference food. A no salt added can fixes that. They hold less potassium and B vitamins than fresh.` },
  { q: 'Are canned mushrooms already cooked?', a: 'Yes. Canned mushrooms are heated in the sealed can until they are shelf stable, so they only need warming. Add them near the end of a recipe.' },
  { q: 'Should you rinse canned mushrooms?', a: 'If you watch your sodium, yes. FDA tells shoppers to rinse canned vegetables because it removes some of the sodium. Drain, rinse under cold water and pat dry before they go in a hot pan.' },
  { q: 'How much sodium is in a can of mushrooms?', a: `USDA counts 132 g of drained mushrooms in one small can. At the middle value of the white mushroom labels we read, ${fmt(mid, 0)} mg per 100 g, that is about ${fmt(mid * 1.32, 0)} mg.` },
  { q: 'How many fresh mushrooms equal a can?', a: `USDA's Food Buying Guide counts 1 1/2 cups of drained mushrooms in an 8 oz can (drained weight) and about 2 cups of cooked slices from a pound of fresh. So one 8 oz can does the job of about three quarters of a pound of fresh mushrooms.` },
  { q: 'Which canned mushrooms have the least sodium?', a: `The ones labeled no salt added: ${plain.length} rows in our table, from ${Math.min(...plain.map((r) => r.na))} to ${Math.max(...plain.map((r) => r.na))} mg per 100 g. Among salted white mushrooms the lowest label is ${lowest.brand} at ${lowest.na} mg.` },
]
export const cannedMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CannedPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Canned Mushrooms', faq, dataset: { name: 'Sodium and calories on canned mushroom labels', description: DESC, variables: ['Sodium per 100 g', 'Sodium per serving', 'Calories per 100 g', 'Serving size', 'Label date'], keywords: ['canned mushrooms', 'canned mushrooms sodium', 'are canned mushrooms good for you'], creditTo: 'https://fdc.nal.usda.gov/' } })
  const table: KRow[] = rows.map((r) => ({ id: r.id, name: name(r), group: r.nosalt ? 'nosalt' : r.kind === 'white button' ? 'white' : 'other', date: r.date, v: [r.na, Math.round((r.na * r.serv) / 100 / 5) * 5, r.kcal, r.serv] }))
  const picks = [...rows].sort((a, b) => name(a).localeCompare(name(b))).map((r) => ({ id: r.id, name: name(r), na: r.na, kcal: r.kcal }))
  const start = (rows.find((r) => r.brand === 'Green Giant') ?? rows[0]).id
  return (
    <ToolShell slug={slug} h1={title} crumb="Canned Mushrooms" badges={['Label Data', `${rows.length} labels`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Most canned mushrooms have around {fmt(mid, 0)} mg of sodium per 100 g, while fresh ones have {fmt(raw.n.sodium, 0)} mg.</B> Cans with no salt added sit near {fmt(midPlain, 0)} mg. We read {data.read} canned and jarred mushroom labels in the USDA database, merged the repeats, and list {rows.length} rows from {brands} brands below.</P>
      <Takeaways>
        <li><B>Range for salted white mushrooms:</B> {lowest.na} to {Math.max(...white.map((r) => r.na))} mg per 100 g.</li>
        <li><B>Highest label we read:</B> {highest.brand} {highest.kind}, {highest.na} mg per 100 g.</li>
        <li><B>Best pick for low sodium:</B> any can that says no salt added.</li>
        <li><B>Cooked already:</B> yes, by the canning process. Just drain and warm.</li>
        <li><B>What fresh has more of:</B> potassium, riboflavin and selenium.</li>
      </Takeaways>
      <Section><H2 id="calculator">How Much Sodium Is in the Can You Use?</H2><CannedPick cans={picks} fresh={{ na: raw.n.sodium, kcal: raw.n.kcal }} noSalt={midPlain} start={start} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="brands">Canned Mushrooms by Brand: Sodium, Calories and Serving</H2>
        <P><B>Sort by sodium per 100 g, because serving sizes differ.</B> Labels in this table use servings from {Math.min(...rows.map((r) => r.serv))} to {Math.max(...rows.map((r) => r.serv))} g, so two cans with the same number per serving are not always equal.</P>
        <KitchenTable rows={table} cols={[{ l: 'Sodium per 100 g', unit: 'mg' }, { l: 'Sodium per serving', unit: 'mg' }, { l: 'Calories per 100 g' }, { l: 'Serving', unit: 'g' }]} groups={[{ k: 'white', l: 'White button, salted' }, { k: 'nosalt', l: 'No salt added' }, { k: 'other', l: 'Straw, shiitake and others' }]} sortBy={0} first={20} searchLabel="Find a brand" />
      </Section>
      <Section>
        <H2 id="types">Does the Type of Mushroom Change the Sodium?</H2>
        <P><B>Not much. The brine matters more than the mushroom.</B> The middle values for every type sit within about {fmt(Math.max(...kinds.map((k) => k.mid)) - Math.min(...kinds.map((k) => k.mid)), 0)} mg of each other.</P>
        <Table head={['Type, salted cans', 'Labels', 'Lowest', 'Middle', 'Highest']}>{kinds.map((k) => (<Row key={k.k}><td className={td} style={strong}>{k.k.charAt(0).toUpperCase() + k.k.slice(1)}</td><td className={td}>{k.n}</td><td className={td}>{fmt(k.lo, 0)} mg</td><td className={td} style={strong}>{fmt(k.mid, 0)} mg</td><td className={td}>{fmt(k.hi, 0)} mg</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="fresh">Are Canned Mushrooms as Good for You as Fresh?</H2>
        <P><B>They match on calories and beat raw mushrooms on fiber, but they lose on sodium, potassium and B vitamins.</B> Riboflavin drops the most: {fmt(raw.n.riboflavin, 2)} mg per 100 g raw, {fmt(canned.n.riboflavin, 2)} mg canned.</P>
        <Table head={['Per 100 g', 'Fresh, raw', 'Fresh, boiled', 'Canned, drained']}>{NUT.map((x) => (<Row key={x.k}><td className={td} style={strong}>{x.l}</td><td className={td}>{fmt(raw.n[x.k], x.d)}{x.u}</td><td className={td}>{fmt(boiled.n[x.k], x.d)}{x.u}</td><td className={td}>{fmt(canned.n[x.k], x.d)}{x.u}</td></Row>))}</Table>
        <P>Values are the USDA reference foods for <A href={fdcUrl(raw.fdcId)}>raw white</A>, <A href={fdcUrl(boiled.fdcId)}>boiled white</A> and <A href={fdcUrl(canned.fdcId)}>canned, drained</A> mushrooms. For cooked dishes with butter or oil, see <To slug="/sauteed-mushroom-calories">sauteed mushroom calories</To>.</P>
      </Section>
      <Section>
        <H2 id="cooked">Are Canned Mushrooms Cooked?</H2>
        <P><B>Yes, heat is what makes them keep.</B> Federal rules for low-acid canned food require heat that leaves the can free of microbes able to grow at room temperature. Home canners do the same on a small scale: the National Center for Home Food Preservation says to boil mushrooms for 5 minutes, then process half-pints or pints for 45 minutes in a pressure canner.</P>
        <P>Do not can wild mushrooms at home. Oregon State University Extension says only button mushrooms from the store may be canned.</P>
      </Section>
      <Section>
        <H2 id="swap">How Do You Swap Canned for Fresh in a Recipe?</H2>
        <P><B>Use one 8 oz can (drained weight) for about 12 oz of fresh mushrooms.</B> USDA&apos;s Food Buying Guide counts 1 1/2 cups of drained mushrooms in that can, and about 2 cups of cooked slices from 1 pound of fresh. Skip the salt until you taste the dish. For other swaps, use the <To slug="/mushroom-substitute">mushroom substitute finder</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Labels:</B> <A href="https://fdc.nal.usda.gov/">USDA FoodData Central</A>, branded foods, read on {longDate(CHECKED)}. Label dates run from {shortDate(oldest.date)} to {shortDate(newest.date)}. Old labels may not match today&apos;s can.</li>
          <li><B>What we counted:</B> mushrooms packed in water, with or without salt. We left out marinated mushrooms, sauces and soups, and labels with values that contradict their own ingredient list. &quot;No salt added&quot; means salt is not in the ingredients.</li>
          <li><B>Heat treatment:</B> <A href="https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-113">21 CFR part 113</A> and the <A href="https://nchfp.uga.edu/how/can/how-do-i-can-vegetables/mushrooms-whole-or-sliced/">NCHFP mushroom canning page</A>. <B>Wild mushrooms:</B> <A href="https://extension.oregonstate.edu/catalog/sp-50-919-preserving-mushrooms">Oregon State SP 50-919</A>.</li>
          <li><B>Yields:</B> USDA Food Buying Guide, <A href="https://www.dpi.nc.gov/media/13690/download?attachment">vegetable section</A>. <B>Sodium advice:</B> <A href="https://www.fda.gov/food/nutrition-education-resources-materials/sodium-your-diet">FDA</A>.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>One safety note:</B> <A href="https://nchfp.uga.edu/how/can/general-information/identifying-and-handling-spoiled-canned-food/">throw out any can that swells or leaks</A>, and never taste it to check.</P>
    </ToolShell>
  )
}

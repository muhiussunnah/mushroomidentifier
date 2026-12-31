import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import SplitCalc from './SplitCalc'
import LabelTable from './LabelTable'
import To from '@/components/tools/g5/To'
import raw from '@/lib/data/g6-complex.json'
import reishi from '@/lib/data/g6-reishi.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type R = { id: string; b: string; n: string; y: string; k: number; mg: number | null; per: number | null; mode: 'each' | 'part' | 'blend' | 'none'; s: string; f: number; m: number; g: number }
const d = raw as unknown as { read: string; labels: number; n: number; brands: number; years: [string, string]; withMg: number; medianTotal: number; minTotal: number; maxTotal: number; medianPer: number; per: number[]; medianSpecies: number; maxSpecies: number; counts: [number, number][]; species: [string, number][]; twin: number; twinBrands: number; share: Record<string, number>; rows: R[] }
const of = (x: number) => Math.round((100 * x) / d.n); const pct = (k: string) => of(d.share[k]); const mg = (x: number) => Math.round(x).toLocaleString('en-US'); const read = longDate(d.read); const about = mg(Math.round(d.medianTotal / 10) * 10)
const hidden = d.n - d.share.each; const LAW = 'https://www.law.cornell.edu/cfr/text/21/101.36'; const NIH = 'https://dsld.od.nih.gov/'
const DESC = `Mushroom complex supplements decoded from ${d.n} NIH labels: a middle total near ${about} mg, about ${mg(d.medianPer)} mg per mushroom, and ${of(hidden)}% do not show every amount.`
const MODE = { each: 'Every amount shown', part: 'Some amounts shown', blend: 'Total only', none: 'No usable total' }
const faq: Faq[] = [
  { q: 'What is a mushroom complex?', a: `It is one supplement that mixes several mushrooms, most often ${d.species.slice(0, 4).map((x) => x[0].toLowerCase()).join(', ')} and ${d.species[4][0].toLowerCase()}. The products we read hold ${Math.round(d.medianSpecies)} mushrooms in the middle case, and up to ${d.maxSpecies}.` },
  { q: 'How many milligrams should a mushroom complex have?', a: `There is no official amount. The middle label has about ${about} mg a serving in total. Per mushroom, the middle figure is ${mg(d.medianPer)} mg.` },
  { q: 'Is a 10-mushroom blend better than a single mushroom?', a: 'More names on the label mean less of each one when the capsule stays the same size. A 1,330 mg serving with 10 mushrooms averages 133 mg each. The middle reishi-only product we read has ' + mg(reishi.median) + ' mg of its one mushroom.' },
  { q: 'What does proprietary blend mean on a mushroom supplement?', a: 'The maker shows the weight of the whole mix but not of each item. US rules allow that, as long as the items run from most to least by weight.' },
  { q: 'Fruiting body or mycelium: which is in a mushroom complex?', a: `${pct('fruit')}% of the products we read name the fruiting body and ${pct('myc')}% name mycelium. Some name both, and ${pct('nopart')}% do not say.` },
  { q: 'Is it safe to take a mushroom complex every day?', a: 'We found trials of only a few mixes. Reishi, chaga, cordyceps and maitake each have published cautions with some medicines, and a mix brings all of them together. Ask a pharmacist if you take blood thinners, diabetes medicine or immune drugs.' },
]
export const complexLabelsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function ComplexLabelsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const part = (r: R) => (r.f && r.m ? 'Both' : r.f ? 'Fruiting body' : r.m ? 'Mycelium' : 'Not stated') + (r.g ? ', grain named' : '')
  const rows = d.rows.map((r) => ({ id: r.id, b: r.b, n: r.n, c: [String(r.k), r.mg ? `${mg(r.mg)} mg` : '', r.per ? `${mg(r.per)} mg` : '', MODE[r.mode], part(r), r.s, r.y], t: [r.mode, r.f && 'f', r.m && 'm', r.g && 'g', r.k >= 10 && 'ten'].filter(Boolean) as string[] }))
  const schema = toolSchema({ slug, title, description: DESC, modified: d.read, crumb: 'Mushroom Complex', faq, dataset: { name: 'Label facts for multi-mushroom supplements in the US', description: DESC, variables: ['Brand', 'Product', 'Number of mushrooms', 'Total per serving', 'Average per mushroom', 'Amounts shown', 'Mushroom part', 'Label year'], keywords: ['mushroom complex', 'mushroom complex supplement', 'mushroom blend label'], creditTo: NIH } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Complex" badges={['Milligram Decoder', `${d.n} products compared`]} updated={shortDate(d.read)} schema={schema}>
      <P><B>A typical mushroom complex has about {about} mg a serving, split between {Math.round(d.medianSpecies)} mushrooms, or roughly {mg(d.medianPer)} mg of each.</B> {of(hidden)}% of the labels do not print an amount for every mushroom. We read {d.n} products with three or more mushrooms, from {d.brands} brands, in the US government&apos;s label database.</P>
      <Takeaways>
        <li><B>Amounts:</B> {pct('each')}% of the products print a weight for every mushroom. {pct('blend')}% print only the total, and the rest show some amounts or none.</li>
        <li><B>Same recipe, many brands.</B> {d.twin} products from {d.twinBrands} brands print the same formula: 1,330 mg, with four mushrooms at 266 mg and one 266 mg blend of the others.</li>
        <li><B>Part used:</B> {pct('fruit')}% name the fruiting body, {pct('myc')}% name mycelium and {pct('nopart')}% do not say.</li>
        <li><B>Grain:</B> {pct('grain')}% name the rice, oats or other grain the mycelium grew on.</li>
      </Takeaways>
      <Section>
        <H2 id="decoder">How Much of Each Mushroom Is in Yours?</H2>
        <P><B>Type the number of mushrooms and the total milligrams from the label.</B> You get the average for each one and see where it falls among the {d.withMg} labels that give enough detail.</P>
        <SplitCalc per={d.per} median={d.medianPer} />
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">How Do Mushroom Complex Supplements Compare?</H2>
        <P><B>Search by brand, or filter by what the label shows.</B> Each name opens the government copy of the label. The per-mushroom figure is our division, total by number of mushrooms.</P>
        <LabelTable rows={rows} head={['Mushrooms', 'Total', 'Average each', 'Amounts', 'Part used', 'Serving', 'Label year']} filters={[['each', 'Every amount shown'], ['part', 'Some amounts shown'], ['blend', 'Total only'], ['f', 'Fruiting body'], ['m', 'Mycelium'], ['g', 'Grain named'], ['ten', '10 or more mushrooms']]} />
      </Section>
      <Section>
        <H2 id="which">Which Mushrooms Are Used Most?</H2>
        <P><B>{d.species[0][0]} is in {of(d.species[0][1])}% of the mixes, followed by {d.species[1][0].toLowerCase()} at {of(d.species[1][1])}%.</B></P>
        <Table head={['Mushroom', 'Products', 'Share']}>{d.species.slice(0, 10).map(([k, c]) => (<Row key={k}><td className={td} style={strong}>{k}</td><td className={td}>{c}</td><td className={td}>{of(c)}%</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="blend">Why Do Labels Hide the Split?</H2>
        <P><B>Because they may.</B> Under <A href={LAW}>US label rules</A>, a proprietary blend must show its total weight and list the items from most to least. It does not have to show each weight. So the first name on the list is the largest part, and the last one can be a trace.</P>
        <P>The 1,330 mg formula shows why an average can mislead. Cordyceps, reishi, shiitake and lion&apos;s mane get 266 mg each. Maitake, turkey tail, chaga and the rest share the last 266 mg. With six in that blend it is about {mg(266 / 6)} mg each, not the 133 mg the average suggests.</P>
        <Bullets>
          <li><B>Read the order.</B> If the mushroom you want is last, there is not much of it.</li>
          <li><B>Check the serving.</B> A big total often needs two or three capsules.</li>
          <li><B>Watch for &quot;from 10:1 extract&quot;.</B> {d.share.eq} products print the weight of mushroom before it was concentrated. In one gummy, 2,500 mg on the label is 250 mg of extract. Our table uses the real weight.</li>
          <li><B>Look for the part.</B> &quot;Mycelium&quot; with rice or oats beside it usually means some of the weight is grain.</li>
        </Bullets>
        <P>To read the other terms, such as beta-glucans and extract ratios, use the <To slug="/reishi-supplements">reishi label decoder</To>.</P>
      </Section>
      <Section>
        <H2 id="proof">Do Mushroom Complex Supplements Work?</H2>
        <P><B>There is little to go on, and the results do not agree.</B> A five-mushroom mix did better than placebo for anxiety, fatigue and sleep in <A href="https://pubmed.ncbi.nlm.nih.gov/41540766/">51 stressed adults</A>, in a trial its maker paid for. A cordyceps and reishi mix did nothing for the fitness of <A href="https://pubmed.ncbi.nlm.nih.gov/29953396/">96 students</A>. Neither result tells you about another recipe. More trials are in <To slug="/mushroom-coffee-benefits">what the human trials found</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Labels:</B> <A href={NIH}>NIH Dietary Supplement Label Database</A>, read {read}, marked on the market, with three or more mushrooms and no more than two other active ingredients.</li>
          <li><B>Our set:</B> {d.labels} labels. Package sizes of the same product count once, which leaves {d.n}.</li>
          <li><B>Age:</B> the labels were entered from {d.years[0]} to {d.years[1]}. &quot;On the market&quot; is what the database records, so some products may have changed or gone.</li>
          <li><B>Left out:</B> liquids, coffees and other drink mixes, products for children, products with hemp, and supplements where mushrooms are a side ingredient.</li>
          <li><B>Search:</B> we looked for seven names: reishi, shiitake, maitake, cordyceps, lion&apos;s mane, turkey tail and chaga. A mix with none of them would be missing.</li>
          <li><B>Totals:</B> {d.withMg} of {d.n} labels allow one. The rest put herbs and mushrooms in one blend, leave out a weight, or print one that no capsule could hold.</li>
          <li><B>Counting:</B> a program read the words and we checked a sample by hand. The label is the maker&apos;s claim, not a lab result.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="ask">Before You Buy</H2><P>A mix can bring several cautions at once. Our <To slug="/mushroom-coffee-side-effects">medicine checker</To> lists the published ones by mushroom. Show the label to your pharmacist if you take any medicine, are pregnant or have surgery planned.</P></Section>
    </ToolShell>
  )
}

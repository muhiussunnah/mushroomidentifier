import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import LabelReader from './LabelReader'
import LabelTable from './LabelTable'
import { TERMS } from './labelTerms'
import To from '@/components/tools/g5/To'
import raw from '@/lib/data/g6-reishi.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type R = { id: string; b: string; n: string; y: string; mg: number | null; s: string; f: number; m: number; sp: number; x: string; pol: string; bg: string; tri: number; g: number }
const d = raw as unknown as { read: string; anyReishi: number; labels: number; n: number; brands: number; years: [string, string]; median: number; min: number; max: number; withMg: number; caps: [number, number][]; forms: [string, number][]; share: Record<string, number>; rows: R[] }
const pct = (k: string) => Math.round((100 * d.share[k]) / d.n); const mg = (x: number) => Math.round(x).toLocaleString('en-US')
const share: Record<string, number> = { fruit: pct('fruit'), myc: pct('myc'), grain: pct('grain'), spore: pct('spore'), extract: pct('extract'), ratio: pct('ratio'), poly: pct('polyWord'), beta: pct('betaWord'), tri: pct('tri'), full: pct('full') }
const capN = d.caps.reduce((a, c) => a + c[1], 0); const cap = (k: number) => d.caps.find((c) => c[0] === k)?.[1] ?? 0; const read = longDate(d.read)
const part = (r: R) => [r.f && 'Fruiting body', r.m && 'Mycelium', r.sp && 'Spores'].filter(Boolean).join(', ') || 'Not stated'
const DESC = `Reishi supplements compared from ${d.n} NIH labels: ${pct('nopart')}% do not say which part of the mushroom is inside and ${pct('beta')}% give a beta-glucan figure.`
const faq: Faq[] = [
  { q: 'What should I look for in a reishi supplement?', a: `Look for four things on the label: milligrams per serving, the part used, whether it is an extract, and a beta-glucan amount. Only ${pct('beta')}% of the ${d.n} products we read print that amount.` },
  { q: 'How many milligrams of reishi are in a serving?', a: `The middle label in our set has ${mg(d.median)} mg a serving. They run from ${mg(d.min)} to ${mg(d.max)} mg. That is what makers print, not a recommended amount.` },
  { q: 'Is reishi fruiting body better than mycelium?', a: 'We found no trial that compared the two. The practical difference is weight: mycelium is often dried with the grain it grew on, so part of the milligrams can be grain.' },
  { q: 'What does 10:1 mean on reishi extract?', a: 'It means ten parts of mushroom were used to make one part of extract. It does not tell you how much beta-glucan or how many triterpenes are left in it.' },
  { q: 'Can reishi hurt your liver?', a: 'Liver injury has been reported in a small number of people who took reishi powder, and one case was fatal. Stop taking it and see a doctor if you get dark urine, yellow eyes or strong tiredness.' },
  { q: 'Can you take reishi with blood thinners?', a: 'Ask your doctor first. Memorial Sloan Kettering lists blood thinners as a possible interaction. A 4-week trial in 40 healthy adults saw no change in clotting, but that does not settle it for people on these drugs.' },
]
export const reishiLabelsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function ReishiLabelsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const rows = d.rows.map((r) => ({ id: r.id, b: r.b, n: r.n, c: [r.mg ? `${mg(r.mg)} mg` : '', r.s, part(r), r.x, [r.pol && `${r.pol} polysaccharides`, r.bg && `${r.bg} beta-glucan`].filter(Boolean).join(', '), r.y], t: [r.f && 'f', r.m && 'm', r.sp && 'sp', !r.f && !r.m && !r.sp && 'none', r.x && 'x', r.bg && 'bg', r.pol && 'pol'].filter(Boolean) as string[] }))
  const schema = toolSchema({ slug, title, description: DESC, modified: d.read, crumb: 'Reishi Supplements', faq, dataset: { name: 'Label facts for single-ingredient reishi supplements in the US', description: DESC, variables: ['Brand', 'Product', 'Reishi per serving', 'Serving', 'Mushroom part', 'Extract', 'Polysaccharides', 'Beta-glucans', 'Label year'], keywords: ['reishi supplement', 'reishi supplements', 'reishi extract label'], creditTo: 'https://dsld.od.nih.gov/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Reishi Supplements" badges={['Label Decoder', `${d.n} products compared`]} updated={shortDate(d.read)} schema={schema}>
      <P><B>{pct('nopart')}% of reishi supplements do not say which part of the mushroom is in the bottle.</B> We read the labels of {d.n} products that contain reishi and nothing else active, from {d.brands} brands, in the US government&apos;s label database. {pct('fruit')}% name the fruiting body, {pct('myc')}% name mycelium, and only {pct('beta')}% print how much beta-glucan is inside.</P>
      <Takeaways>
        <li><B>Typical serving:</B> {mg(d.median)} mg, the middle of {d.withMg} labels with an amount.</li>
        <li><B>Capsules:</B> {cap(1)} of {capN} products call one capsule a serving and {cap(2)} call two a serving. Compare milligrams, not the number on the front.</li>
        <li><B>Extract:</B> {pct('extract')}% use the word. {pct('ratio')}% print a ratio such as 8:1.</li>
        <li><B>Labels can be wrong.</B> In a 2017 US study, <A href="https://pubmed.ncbi.nlm.nih.gov/28798349/">5 of 19 reishi products</A> matched what they claimed.</li>
      </Takeaways>
      <Section>
        <H2 id="decoder">What Does Your Reishi Label Say?</H2>
        <P><B>Type the ingredient line from the bottle.</B> The decoder explains each term it finds, shows how many reishi labels use it, and lists what is missing.</P>
        <LabelReader share={share} what="reishi labels" sample="Reishi mushroom extract 8:1 (Ganoderma lucidum) 500 mg, 30% polysaccharides" />
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">How Do Reishi Supplements Compare?</H2>
        <P><B>Search {d.n} plain reishi products or filter by what the label says.</B> Each name opens the government copy of the label. The year is when the label was entered, so a newer bottle may differ.</P>
        <LabelTable rows={rows} head={['Reishi per serving', 'Serving', 'Part used', 'Extract', 'Measured', 'Label year']} filters={[['f', 'Fruiting body'], ['m', 'Mycelium'], ['sp', 'Spores'], ['none', 'No part stated'], ['x', 'Extract'], ['bg', 'Beta-glucan amount'], ['pol', 'Polysaccharide amount']]} />
      </Section>
      <Section>
        <H2 id="terms">What Do the Terms on the Label Mean?</H2>
        <P><B>The part and the beta-glucan figure tell you the most.</B> The last column is the share of the {d.n} products whose label mentions the term.</P>
        <Table head={['Term', 'What it means', 'Labels']}>{TERMS.filter((t) => t.key in share).map((t) => (<Row key={t.key}><td className={td} style={strong}>{t.name}</td><td className={td}>{t.mean}</td><td className={td} style={strong}>{share[t.key]}%</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="species">Is It Really Ganoderma Lucidum?</H2>
        <P><B>Probably not, even when the label says so.</B> A <A href="https://pubmed.ncbi.nlm.nih.gov/30061872/">2018 DNA study</A> tested 20 manufactured reishi products. None held Ganoderma lucidum in the strict sense, and 93% were identified as Ganoderma lingzhi, an Asian relative. That is the most widely grown and studied species, and the old name was long used for both. The study also found other Ganoderma species in some products and called for better labels. Our guide to the <A href="/ganoderma-lucidum-group">reishi group</A> explains the difference, and <A href="/reishi-look-alikes">reishi look-alikes</A> helps with wild finds.</P>
      </Section>
      <Section>
        <H2 id="safety">Is Reishi Safe to Take?</H2>
        <P><B>Short trials in healthy adults found few problems, but there are real cautions.</B></P>
        <Bullets>
          <li><B>Bleeding:</B> <A href="https://www.mskcc.org/cancer-care/integrative-medicine/herbs/reishi-mushroom">Memorial Sloan Kettering</A> warns about use with blood thinners. A <A href="https://pubmed.ncbi.nlm.nih.gov/16037156/">4-week trial of 40 healthy adults</A> (half took 1,500 mg a day, half a placebo) saw no change in clotting.</li>
          <li><B>Liver:</B> two people had liver injury within 1 to 2 months of switching to reishi powder, and <A href="https://pubmed.ncbi.nlm.nih.gov/17621752/">one died</A>. Both also took other medicines.</li>
          <li><B>Immune drugs and chemotherapy:</B> the same cancer center lists both as possible conflicts.</li>
          <li><B>Common complaints:</B> nausea and poor sleep.</li>
        </Bullets>
        <P>What reishi does for people is a separate question. See the reishi trials in <To slug="/mushroom-coffee-benefits">what the human trials found</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Labels:</B> <A href="https://dsld.od.nih.gov/">NIH Dietary Supplement Label Database</A>, read {read}. Our searches there returned {d.anyReishi.toLocaleString('en-US')} labels marked on the market that name reishi, most of them mixes.</li>
          <li><B>Our set:</B> {d.labels} labels with reishi as the only active ingredient. Package sizes of the same product count once, which leaves {d.n}.</li>
          <li><B>Age:</B> the labels were entered from {d.years[0]} to {d.years[1]}. &quot;On the market&quot; is what the database records. A product may have changed or gone since.</li>
          <li><B>Left out:</B> liquids, products for children, and mixes with other herbs.</li>
          <li><B>Counting:</B> a program read the words and we checked a sample by hand. A claim printed only in a picture can be missed.</li>
          <li><B>Terms:</B> beta-glucan and starch are measured apart in a <A href="https://pubmed.ncbi.nlm.nih.gov/26957216/">lab method published in 2016</A>.</li>
        </Bullets>
        <P>Buying a mix instead? Use the <To slug="/mushroom-complex">mushroom complex decoder</To>.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="ask">Before You Buy</H2><P>If you take medicine, have liver trouble, have surgery planned or are pregnant, show the label to your doctor or pharmacist first. This page compares labels. It does not recommend an amount or a brand.</P></Section>
    </ToolShell>
  )
}

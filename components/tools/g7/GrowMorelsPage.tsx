import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GhMorelOdds from './GhMorelOdds'
import To from '@/components/tools/g5/To'
import { MO } from './GhMorelData'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = MO.read
const c = MO.calc
const S = MO.sources
const L = ({ k, children }: { k: string; children?: React.ReactNode }) => <A href={S[k].u}>{children ?? S[k].n}</A>
const DESC = `How to grow morels, by the evidence: ${MO.evidence.length} trials and farm records from 4 countries. In the largest US trial 30% of plots gave a harvest. See the odds by method.`
const SPECIES: [string, string, string][] = [
  ['Morchella importuna (landscape morel)', 'One of the three main farmed species in China. Sold as spawn in the US. Fruited outdoors and indoors at Penn State.', 'Yes, in beds with nutrient bags'],
  ['Morchella sextelata (a black morel)', 'One of the three main farmed species in China. Sold as spawn in the US. Used in the wood ash trial.', 'Yes, in beds with nutrient bags'],
  ['Morchella eximia (a black morel)', 'The third main species on Chinese farms.', 'Yes, in beds with nutrient bags'],
  ['Morchella rufobrunnea (a blushing morel)', 'The species of the 1980s indoor method and of later US factory production. In Michigan State’s last season every farmer who planted its sclerotia got morels, at low yields. At Penn State its outdoor plots formed none.', 'Yes, indoors and from sclerotia'],
  ['Yellow morels, including Morchella americana', 'The 2023 review says current methods still cannot fruit every species, this group in particular. The Michigan State lead says his methods do not work for the common yellow morel of the Midwest.', 'Not yet'],
]
const TIME: [string, string, string][] = [
  ['Planting', 'Fall, usually September to October, once days stay below 68°F. Michigan State planted its rows from October to November.', 'ffPlant'],
  ['White powdery growth on the soil', '10 to 15 days after planting in the US guide, 5 to 7 days in the Chinese review.', 'ffPlant'],
  ['Nutrient bags', 'Laid on the white patches, then left on the bed through winter.', 'ffPlant'],
  ['Fruiting outdoors', 'Spring or early summer, "one (or more) years after planting". Extra watering starts when days reach 40 to 45°F.', 'ffPlant'],
  ['Planting to harvest, Pennsylvania tunnel', 'About 200 days: planted October 2021, picked April 2022.', 'sarePsu'],
  ['Planting to harvest, indoor tubs', 'About 120 to 130 days at 16°C (61°F) and 90% humidity.', 'sarePsu'],
  ['Whole cycle, Danish climate chamber', '22 weeks.', 'danish'],
  ['Pre-grown sclerotia to first tiny mushrooms, lab', '2 to 4 weeks after the first watering.', 'masaphy'],
]
const faq: Faq[] = [
  { q: 'Can you grow morels at home?', a: 'It is possible but unproven. No published trial measures how often a home bed fruits. In farmer trials with tested strains, shade, watering and nutrient bags, 30% of plots gave a harvest in the Midwest and 3 of 12 plots fruited in Pennsylvania in the one season that worked. A large US spawn maker sells morel spawn without a warranty that it will fruit.' },
  { q: 'How long do morels take to grow?', a: 'Outdoors, plan on fall planting and a first chance of mushrooms the next spring. A Pennsylvania tunnel trial took about 200 days from planting to harvest. One US spawn maker gives the wait as one or more years. Indoors, trials took 120 to 130 days, and the Danish chamber method takes 22 weeks.' },
  { q: 'Do morel spawn kits work?', a: 'Sometimes, and nobody has counted how often. Field and Forest Products says of its own morel spawn that some trials succeed, but never to the point of honest, abundant reproducibility, and it does not warrant a crop. Its staff call the product a bag of hope in a 2025 radio report.' },
  { q: 'Why are morels so hard to cultivate?', a: 'Morels first build food stores called sclerotia in poor soil, then need a rich food source placed on top before they will fruit. A 2023 review says no morels form without nutrient bags or added nutrients. The young mushrooms also abort easily: in Penn State’s indoor tubs 62 to 85% died before maturing.' },
  { q: 'Are morels farmed commercially?', a: `Yes, in China. Field cultivation there grew from 200 hectares to 16,466 hectares in 2021 to 2022, about ${c.chinaGrowth} times more. Only about 30% of those farmers earn a steady profit. Indoor factory production in the United States stopped around 2006 because it was unstable and did not pay.` },
  { q: 'How many morels does a bed produce?', a: `It varies from nothing to a lot. Chinese farms report 0 to 3,000 g per square meter, with about 70% of growers under 150 g. In the Michigan State trial, all farms together picked about 17 lb from about 2,650 ft of row in the final season, which is ${c.msuAllLbFt} lb per foot.` },
  { q: 'Can you grow yellow morels?', a: 'Not with any published method. The farmed species are black morels and the landscape morel. A 2023 review says current methods still cannot fruit every species, the yellow morel group in particular, and the lead of the Michigan State trial says no one yet understands why.' },
]
export const growMorelsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function GrowMorelsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'How to Grow Morels', faq, dataset: { name: 'Morel cultivation trials and farm records', description: 'Published morel (Morchella) cultivation results from the United States, China, Denmark and Israel: place, method, species, yield or success figure in the source’s own numbers, year and source.', variables: ['Place', 'Year', 'Method', 'Species', 'Yield or success figure', 'Outcome', 'Source'], keywords: ['how to grow morels', 'morel mushroom spawn', 'morel mushroom farming', 'morel mushroom production', 'morel spawn kit'] } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Morel growing odds by method', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="How to Grow Morels" badges={['Evidence Check', `${MO.evidence.length} trials and records`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>You can grow morels, but no home method has a published success rate, and in the largest US farm trial only 30% of plots gave a harvest.</B> The one method that works at scale is to sow black morel spawn in shaded soil in fall and lay bags of sterilized grain on top. It covers 16,466 hectares in China, where about 70% of growers still get under 150 g per square meter. Pick your method to see what the evidence is.</P>
      <GhMorelOdds />
      <Takeaways>
        <li><B>US farm trial:</B> about 17 lb of morels from about 2,650 ft of row in the final season, {c.msuAllShare}% of the 0.16 lb per foot needed to break even.</li>
        <li><B>Pennsylvania:</B> 3 of 12 outdoor plots fruited in 2022, for {c.psuTotalG.toLocaleString('en-US')} g ({c.psuTotalLb} lb) in all. None fruited in 2021.</li>
        <li><B>China:</B> 200 hectares grew to 16,466 hectares, but only about 30% of farmers earn a steady profit.</li>
        <li><B>Indoors:</B> at a Michigan mushroom company 57.2% of trays fruited. A Danish team reports 4.2 kg per square meter in 22 weeks and keeps its method secret.</li>
        <li><B>Spawn:</B> a major US seller does not warrant that its morel spawn will fruit.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="trials">Morel Cultivation Trials: What Each One Found</H2>
        <P><B>Eight bodies of evidence cover everything from a 1986 patent to Chinese farms.</B> The figures are in each source&apos;s own units.</P>
        <Table head={['Where and when', 'Method', 'Species', 'Yield or success figure', 'Outcome', 'Source']}>{MO.evidence.map((e) => (
          <Row key={e.k}><td className={td} style={{ minWidth: 120 }}><span style={strong}>{e.where}</span><br /><span className="text-xs">{e.year}</span></td><td className={td} style={{ minWidth: 170 }}>{e.method}</td><td className={td} style={{ minWidth: 130 }}>{e.species}</td><td className={td} style={{ minWidth: 200 }}>{e.figure}</td><td className={td} style={{ minWidth: 180 }}>{e.outcome}</td><td className={td} style={{ minWidth: 150 }}>{e.src.map((s, i) => (<span key={s}>{i ? ', ' : ''}<L k={s} /></span>))}</td></Row>))}</Table>
        <P>To compare them, we converted some figures. The Pennsylvania harvest works out to {c.psuGm2} g per square meter across all 12 plots and {c.psuBestGm2} g on the best one. The wood ash trial gave {c.ashCkGm2} g per square meter without ash and {c.ashBestGm2} g with it. The top figure in the 2018 review, 7,620 kg per hectare, is {c.liuMaxGm2} g per square meter.</P>
      </Section>
      <Section>
        <H2 id="why">Why Are Morels So Hard to Grow?</H2>
        <P><B>Morels need poor soil and rich food at the same time, in the right order.</B> The fungus first spreads through lean soil and stores fat in hard lumps called sclerotia. It then needs a rich food source sitting on top of the bed to pay for fruiting. The <L k="review2023">2023 review in the Journal of Fungi</L> states that no morels form without nutrient bags or nutrients added to the soil.</P>
        <Bullets>
          <li><B>The key step was lost for decades.</B> The review says Ronald Ower, who patented the indoor method in 1986, mentioned the extra feeding step without discussing it in detail, and that his early death buried the idea until Chinese researchers found it again by accident.</li>
          <li><B>Young morels abort.</B> The patent warns that immature morels are prone to abort unless conditions stay very favorable. At Penn State, 62 to 85% of those that formed indoors died first. At a Michigan company that had optimized the indoor method, only 57.2% of trays fruited in a <L k="longley">2019 study</L>.</li>
          <li><B>Strains matter.</B> Before 2015, about 30 to 40% of the planted area in China gave nothing each year because growers used species that do not fruit in beds.</li>
          <li><B>Disease and pests.</B> Nearly 25% of the Chinese area suffers fungal disease each year, by <L k="shi2022">a 2022 survey</L>. Every Pennsylvania plot that fruited lost part of its crop to pests, with rats, mice and groundhogs seen around the plots.</li>
        </Bullets>
        <P>For the stages a mushroom goes through, see the <To slug="/mushroom-life-cycle">mushroom life cycle diagram</To>.</P>
      </Section>
      <Section>
        <H2 id="species">Which Morel Species Can Be Cultivated?</H2>
        <P><B>Three black morels and one blushing morel. The yellow morel that most Midwest pickers know is not one of them.</B></P>
        <Table head={['Species', 'Evidence', 'Cultivated?']}>{SPECIES.map((r) => (<Row key={r[0]}><td className={td} style={{ ...strong, minWidth: 150 }}>{r[0]}</td><td className={td} style={{ minWidth: 220 }}>{r[1]}</td><td className={td}>{r[2]}</td></Row>))}</Table>
        <P>Sources: the <L k="review2023">2023 review</L>, the <L k="liu2018">2018 review</L>, both SARE reports and the <L k="kcur">2025 public radio report</L>. Our guide to <To slug="/morel-mushrooms">morel mushrooms</To> covers the wild kinds, their seasons and their maps.</P>
      </Section>
      <Section>
        <H2 id="time">How Long Does a Morel Bed Take?</H2>
        <P><B>About 200 days outdoors when it works: plant in fall, pick in spring.</B> Indoor trials took 120 to 130 days.</P>
        <Table head={['Step', 'Time the source gives', 'Source']}>{TIME.map((r) => (<Row key={r[0]}><td className={td} style={{ ...strong, minWidth: 150 }}>{r[0]}</td><td className={td} style={{ minWidth: 220 }}>{r[1]}</td><td className={td}><L k={r[2]} />{r[0].startsWith('White') ? <>, <L k="review2023">2023 review</L></> : null}</td></Row>))}</Table>
        <P>The US planting guide builds a bed 10 ft long and 2 to 3 ft wide with one 5 lb bag of spawn, and rates the difficulty &quot;Experimental/challenging&quot;. The same seller&apos;s <L k="ffBlog">blog</L> asks you to be around for a few critical weeks after planting and again at harvest time.</P>
      </Section>
      <Section>
        <H2 id="kits">Do Morel Spawn Kits and Spores Work?</H2>
        <P><B>Spawn of a tested strain can fruit, but no one sells it with a promise, and we found no trial of spore mixes at all.</B> <L k="ffSpawn">Field and Forest Products</L> writes of its own landscape morel spawn: &quot;Some trials are successful, but never to the point of honest, abundant reproducibility.&quot; The page adds that the spawn is not warranted to produce mushrooms. In a <L k="npr">2025 NPR report</L> the firm&apos;s research director calls it &quot;a bag of hope&quot;.</P>
        <P>University extension texts agree on the difficulty. <L k="ilScoop">Illinois Extension</L> calls morels &quot;incredibly difficult to produce in cultivation&quot;. <L k="purdue">Purdue Extension</L> lists them as one of the hardest mushrooms to grow reliably and very strain-dependent, and allows &quot;moderate success&quot; outdoors with liquid spawn. If you want a bed that is likely to fruit, the <To slug="/wine-cap-mushroom-spawn">wine cap spawn calculator</To> covers a far easier mushroom.</P>
      </Section>
      <Section>
        <H2 id="farming">Can Morel Farming Pay in the United States?</H2>
        <P><B>Not yet, by the one US study that counted costs.</B> A Michigan State team worked out that a grower needed 0.16 lb of morels per foot of row to break even in 2023, with a range of {c.beLo} to {c.beHi} lb across farms. Labor was 65% of the cost, and spawn plus nutrient bags 31%.</P>
        <P>The harvests fell far short. All farms together reached {c.msuAllLbFt} lb per foot in the final season, which is {c.msuAllShare}% of break-even. The university&apos;s own rows reached {c.msuSiteLbFt} lb per foot, or {c.msuSiteShare}%. The <L k="sareMsu">final report</L> concludes that morel cultivation &quot;would not be a profitable enterprise in this region at this time&quot;. <L k="ilBed">Illinois Extension</L> adds a practical point: growers of bed-farmed morels may need to prove their morels are not wild before some markets accept them. Our <To slug="/how-to-sell-mushrooms">guide to selling mushrooms</To> lists those rules by state, and the <To slug="/morel-mushroom-price">morel price check</To> shows what fresh and dried morels sell for.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>US trials:</B> <L k="sareMsu" /> and <L k="sarePsu" />. Break-even figure: <L k="breakeven" />.</li>
          <li><B>China:</B> <L k="review2023" />, <L k="liu2018" />, <L k="shi2022" /> and the <L k="ash2024">2024 wood ash trial</L>.</li>
          <li><B>Indoor work:</B> <L k="ower1" />, <L k="ower2" />, <L k="ower3" />, <L k="masaphy" />, <L k="longley" /> and <L k="danish" />.</li>
          <li><B>Sellers and extension:</B> <L k="ffSpawn" />, <L k="ffPlant" />, <L k="ilScoop" />, <L k="ilBed" />, <L k="purdue" />, <L k="kcur" />, <L k="npr" />.</li>
          <li><B>Read:</B> {longDate(CHECKED)}. For four papers we could open only the published summary; those are marked.</li>
          <li><B>Limits:</B> the Danish figures are the project&apos;s own and the method is unpublished. The Michigan State rate is total pounds over total feet of row, our division. In the wood ash paper one yield does not match its stated percent, so we quote the row where both agree. No source reports a success rate for home growers, so this page does not give one.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Check whatever comes up in the bed.</B> Other fungi fruit in disturbed soil and wood chips, and some <A href="/gyromitra-esculenta">false morels</A> are poisonous. Compare each mushroom with the species you planted, get a first name from the <A href="/">free mushroom identifier</A>, and ask an expert before anyone eats it. The lead of the Michigan State trial reminds pickers that morels need to be cooked. Wild burn crops are a different subject: see <To slug="/burn-morels">burn morels</To>.</P>
    </ToolShell>
  )
}

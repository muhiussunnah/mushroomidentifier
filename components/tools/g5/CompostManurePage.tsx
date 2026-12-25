import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import ManureCompare from './ManureCompare'
import To from './To'
import { C, SRC, rng } from './compost'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const [M, BEEF, DAIRY, HORSE, HEN] = C.composts; const tests = C.composts.reduce((n, x) => n + x.n, 0)
const DESC = `Mushroom compost vs manure compared with state lab results from ${tests.toLocaleString('en-US')} compost samples: NPK, pH, salt and carbon for cow, horse and chicken manure, worm castings and yard waste.`
const faq: Faq[] = [
  { q: 'Is mushroom compost better than manure?', a: 'For loosening soil and adding calcium, yes. For feeding hungry crops, poultry manure is stronger. Against composted cow or horse manure it is close to a tie on nitrogen, so price, salt and what you can buy nearby should decide.' },
  { q: 'Is mushroom compost the same as cow manure?', a: 'No. Mushroom compost is made for growing mushrooms, from straw, manure, corn cobs, seed meals, lime or gypsum and peat, and is used once before it reaches you. Bagged cow manure is manure and bedding that has been composted.' },
  { q: 'Can I mix mushroom compost and manure?', a: 'You can, but both bring salt and phosphate. Use half of each rather than a full layer of both, and stop adding phosphate-rich material if a soil test already reads high.' },
  { q: 'Which has more nitrogen, mushroom compost or chicken manure?', a: `Chicken. Composted poultry manure tests at ${rng(HEN.N, '%')} nitrogen when dry, against ${rng(M.N, '%')} for mushroom compost.` },
  { q: 'Which is safer for vegetables?', a: 'Any fully composted, heat-treated product is a better choice than raw manure. With raw manure, the USDA organic rule is to dig it in at least 120 days before harvest when the edible part touches soil, and 90 days when it does not.' },
]
export const compostManureMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CompostManurePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: C.checked, crumb: 'Mushroom Compost vs Manure', faq, dataset: { name: 'Nutrients in mushroom compost and manure composts', description: DESC, variables: ['Nitrogen', 'Phosphate', 'Potash', 'pH', 'Soluble salts', 'Carbon to nitrogen ratio'], keywords: ['mushroom compost vs manure', 'mushroom compost vs cow manure'], creditTo: SRC.nc } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Compost vs Manure" badges={['Lab Comparison', `${tests.toLocaleString('en-US')} samples`]} updated={shortDate(C.checked)} schema={schema}>
      <P><B>Mushroom compost and composted cow or horse manure feed a garden about equally. Mushroom compost brings more calcium and a lower pH than dairy manure. Chicken manure brings more nitrogen and about four times the phosphate.</B> Pick two materials to see them side by side.</P>
      <ManureCompare items={C.composts} />
      <Takeaways>
        <li><B>Nitrogen, dry:</B> mushroom {rng(M.N, '%')}, beef {rng(BEEF.N, '%')}, dairy {rng(DAIRY.N, '%')}, horse {rng(HORSE.N, '%')}, poultry {rng(HEN.N, '%')}.</li>
        <li><B>pH:</B> dairy manure compost is the most alkaline at {rng(DAIRY.ph)}. Mushroom compost ran {rng(M.ph)} here.</li>
        <li><B>Best for vegetables that fruit:</B> composted poultry manure, in small amounts.</li>
        <li><B>Best for tired clay or sand:</B> mushroom compost or composted cow manure.</li>
        <li><B>Raw manure:</B> follow the 90 and 120 day rule.</li>
      </Takeaways>
      <Section>
        <H2 id="table">Mushroom Compost vs Manure: All the Numbers</H2>
        <P><B>These are ranges for finished compost, on a dry basis, from the North Carolina state lab.</B></P>
        <Table head={['Compost', 'Nitrogen', 'Phosphate', 'Potash', 'pH', 'Salts (mS/cm)', 'C to N', 'Samples']}>{C.composts.map((x) => (<Row key={x.name} mark={x === M}><td className={td} style={strong}>{x.name}</td><td className={td}>{rng(x.N, '%')}</td><td className={td}>{rng(x.P, '%')}</td><td className={td}>{rng(x.K, '%')}</td><td className={td}>{rng(x.ph)}</td><td className={td}>{rng(x.ec)}</td><td className={td}>{rng(x.cn)}</td><td className={td}>{x.n.toLocaleString('en-US')}</td></Row>))}</Table>
        <P>Only {M.n} of the samples were mushroom compost, so treat its row as a guide. Penn State tested 30 fresh ones and found more nitrogen (2.65% dry) and much more salt. Fresh from the farm is stronger than aged.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="raw">What About Fresh Manure?</H2>
        <P>Fresh manure is mostly water, so a shovel of it feeds less than the dry numbers suggest. These are averages from farm samples sent in through the University of Maryland, as they were spread.</P>
        <Table head={['Manure, as is', 'Nitrogen', 'Phosphate', 'Potash', 'Water', 'Samples']}>
          <Row mark><td className={td} style={strong}>Mushroom compost, fresh (Penn State)</td><td className={td}>{C.wet.total_n_pct[0]}%</td><td className={td}>{C.wet.p2o5_pct_computed[0]}%</td><td className={td}>{C.wet.k2o_pct_computed[0]}%</td><td className={td}>{Math.round(C.wet.moisture_pct[0])}%</td><td className={td}>30</td></Row>
          {C.fresh.map((x) => (<Row key={x.name}><td className={td} style={strong}>{x.name}</td><td className={td}>{x.N}%</td><td className={td}>{x.P}%</td><td className={td}>{x.K}%</td><td className={td}>{Math.round(x.w)}%</td><td className={td}>{x.n}</td></Row>))}
        </Table>
        <P>Pound for pound as sold, fresh mushroom compost beats cow and horse manure on all three nutrients. Poultry litter beats everything, which is also why it burns plants so easily.</P>
      </Section>
      <Section>
        <H2 id="which">Which One Should You Use?</H2>
        <Table head={['Your garden', 'Better pick', 'Why']}>{[
          ['Heavy clay or thin sandy soil', 'Mushroom compost', 'Bulky, high in organic matter, with extra calcium'],
          ['Corn, squash, tomatoes in poor soil', 'Composted poultry manure', 'More nitrogen and phosphate. Use a thin layer'],
          ['Seed trays and seedlings', 'Worm castings or a seed mix', 'Fresh mushroom compost and poultry manure are too salty'],
          ['Blueberries, azaleas', 'Neither', 'Use pine bark or peat, which keep soil acid'],
          ['Already high in phosphorus', 'Yard waste compost', 'Among the lowest in phosphate. Test the soil first'],
          ['Lawn top dressing', 'Screened yard waste or aged mushroom compost', 'Fine texture and low salt matter most'],
        ].map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Compost ranges:</B> <A href={SRC.nc}>North Carolina Department of Agriculture lab</A>. Phosphate and potash are converted here from elemental phosphorus and potassium.</li>
          <li><B>Fresh manure:</B> <A href={SRC.umdManure}>University of Maryland manure summary</A>.</li>
          <li><B>Fresh mushroom compost:</B> <A href={SRC.penn}>Penn State analysis of 30 samples</A>.</li>
          <li><B>Checked:</B> {longDate(C.checked)}. Labs use different salt tests, so compare salt within one table, not across two.</li>
        </Bullets>
        <P>Know what you want? Work out the amount with the <To slug="/mushroom-compost">mushroom compost calculator</To> or check a crop on the <To slug="/mushroom-compost-for-vegetable-garden">vegetable garden page</To>.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Mushrooms in Manure and Compost</H2><P>Manured beds often sprout small brown mushrooms, and small brown ones are the hardest to name. Try the <A href="/">free mushroom identifier</A> to learn what is growing, and leave it out of the kitchen.</P></Section>
    </ToolShell>
  )
}

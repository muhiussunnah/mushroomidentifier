import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GlClaims from './GlClaims'
import To from '@/components/tools/g5/To'
import { NW, count, type Study } from './GlNetworkData'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = NW.read
const n = NW.rows.length
const s = (id: string) => NW.rows.find((r) => r.id === id) as Study
const link = (id: string, text: string) => <A href={s(id).u}>{text}</A>
const DESC = `Mycelium network claims checked against ${n} papers: a 1997 field test measured a 6% net carbon gain, and a 2023 review found no published proof trees feed their kin.`
const faq: Faq[] = [
  { q: 'What is a mycelium network?', a: 'It is the web of fungal threads that runs through soil and wood. When the same fungus grows on the roots of two or more plants, scientists call the link a common mycorrhizal network. The fungus supplies mineral nutrients and gets carbon from the plants in exchange.' },
  { q: 'What is the wood wide web?', a: 'It is a nickname for the idea that shared fungi join the trees of a forest into one network. One of the papers in our table carries it in its title: Architecture of the wood-wide web, from 2010.' },
  { q: 'Do trees talk to each other through fungi?', a: 'Not in any way that has been shown in a forest. Warning signals have passed between bean plants joined by fungi, and between tree seedlings in pots. A 2023 review found no peer-reviewed evidence that forest trees send defense signals to their offspring this way.' },
  { q: 'Do mother trees feed their seedlings?', a: 'There is no published field evidence that they do so by preference. In the one large field test in our table, seedlings received 0.0063% of the carbon an older tree had fixed, and the authors could not say that it helped them.' },
  { q: 'How much carbon moves between trees?', a: 'The numbers differ a lot. A 1997 study measured a net gain of 6% of the isotope the receiving seedlings took up themselves. A 2016 study in a tall forest put shared carbon at 40% of what was in fine roots. A 2023 re-analysis says a transfer that clearly benefits the receiver has not been shown.' },
  { q: 'Is the wood wide web a myth?', a: 'No, but parts of the popular story run ahead of the data. Fungal links between trees are real and carbon does move through them. That the flow is large, steered by the tree, or aimed at its own seedlings is not supported by published field studies.' },
]
export const myceliumNetworkMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function MyceliumNetworkPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Mycelium Network', faq, dataset: { name: 'Published evidence for four mycelium network claims', description: `${n} papers on common mycorrhizal networks, sorted by claim and by whether the evidence came from a forest, from pots or from a review.`, variables: ['Claim', 'Paper', 'Setting', 'Method', 'Finding', 'Kind of evidence'], keywords: ['mycelium network', 'wood wide web', 'mycorrhizal network', 'mother tree'] } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Mycelium network claim checker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mycelium Network" badges={['Evidence Table', `${n} papers read`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>A mycelium network is the web of fungal threads in soil. Where one fungus joins the roots of two or more trees, it forms what scientists call a common mycorrhizal network.</B> Field studies have mapped such links and measured small flows of carbon through them. The popular claims that mother trees feed their young and that trees warn each other have not been shown in a forest. Pick a claim to see the papers.</P>
      <GlClaims />
      <Takeaways>
        <li><B>Links are real:</B> in one 30 by 30 m plot, a single fungus was found on up to 19 trees.</li>
        <li><B>Carbon moves:</B> the best-known field test measured a net gain of 6% for the receiving seedlings.</li>
        <li><B>Seedlings got very little:</B> 0.0063% of an older tree&apos;s carbon in a test with 160 plots.</li>
        <li><B>Warnings:</B> {count('warn', 'lab')} studies, in beans and in potted seedlings. {count('warn', 'field')} in a forest.</li>
        <li><B>A 2023 review</B> found that unsupported claims in papers had doubled in 25 years.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="carbon">Do Trees Really Share Food Through Fungi?</H2>
        <P><B>Carbon has been tracked from one tree into another in the field, but how much it matters is disputed.</B> In {link('simard1997', 'the 1997 Nature study')}, researchers fed a carbon isotope to paper birch and to Douglas-fir seedlings in turn. Carbon went both ways, and the firs ended up ahead by 6% of what they took up themselves. Shaded firs gained more.</P>
        <P>{link('klein2016', 'A 2016 study in Science')} labeled the crowns of 40-meter spruce trees and found the label in the fine roots of beech, larch and pine next to them. The authors estimate the trade at about 280 kg of carbon per hectare a year.</P>
        <P>Two 2023 papers pull in different directions. {link('henriksson2023', 'A re-analysis in New Phytologist')} concludes that a net transfer that benefits the receiver &quot;is still lacking&quot;, partly because the isotope shifts are tiny. {link('klein2023', 'A reply by forest scientists')} agrees the amounts are small next to what a tree makes itself, but holds that the movement is a fact.</P>
      </Section>
      <Section>
        <H2 id="mother">Do Mother Trees Feed Their Seedlings?</H2>
        <P><B>No published field study shows a tree favoring its own offspring.</B> {link('karst2023', 'The 2023 review in Nature Ecology and Evolution')} checked this claim and found &quot;no peer-reviewed, published evidence&quot; for it.</P>
        <P>The closest field test is {link('teste2009', 'a 2009 study')} with 160 plots around older Douglas-firs. Seedlings that sprouted from seed and could reach the network survived best. They received 0.0063% of the carbon the older tree had fixed and 0.0018% of its labeled nitrogen. Seedlings that were planted showed no effect. The authors wrote that it is &quot;still uncertain&quot; whether the transfer helps seedlings establish.</P>
      </Section>
      <Section>
        <H2 id="warn">Can Trees Warn Each Other of Danger?</H2>
        <P><B>It has been shown in beans and in potted seedlings, not between trees in a forest.</B> In {link('babikova2013', 'a 2013 experiment')}, bean plants with no aphids raised their defenses only when a fungal network joined them to a plant under attack. In {link('song2015', 'a 2015 pot study')}, Douglas-fir seedlings that lost their needles sent labeled carbon to ponderosa pine seedlings through the fungus, and defense enzymes rose in the pines.</P>
        <P>Both are real results. A pot holds two young plants. A forest holds many kinds of trees and fungi, so the step from one to the other still has to be tested.</P>
      </Section>
      <Section>
        <H2 id="size">How Big Is the Largest Mycelium Network?</H2>
        <P><B>The largest single fungus measured covers 965 hectares, but it is a tree parasite, not a partner network.</B> The partner network in our table was mapped on a single plot of 30 by 30 m.</P>
        <Table head={['Fungus', 'Mapped area', 'Reach', 'Way of life']}>{NW.sizes.map((r) => (<Row key={r[0]}><td className={td} style={{ ...strong, minWidth: 160 }}><A href={r[4]}>{r[0]}</A></td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td><td className={td}>{r[3]}</td></Row>))}</Table>
        <P>For the giants, their age and how fast the threads grow, see <To slug="/mycelium">what mycelium is</To>. Some partner fungi fruit as mushrooms you can find under their trees, such as <A href="/cantharellus-cibarius">chanterelles</A> and <A href="/boletus-edulis">king boletes</A>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Papers:</B> the {n} in the table, each linked. Read {longDate(CHECKED)}.</li>
          <li><B>Summaries only for {n - 1} of them.</B> We read the full text of the 2023 reply and the published summary of each other paper. The full papers may hold details we could not see.</li>
          <li><B>Not a full review.</B> We chose the papers the 2023 review and its reply lean on most. Other studies exist.</li>
          <li><B>&quot;Where it stands&quot;</B> lines in the tool are our reading of these papers.</li>
          <li><B>Sizes:</B> the Rhizopogon paper in the table, and for the two Armillaria fungi the studies cited under <To slug="/mycelium">mycelium</To>.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>The science here is still moving.</B> If a new field study changes the picture, this table will need new rows. To put a name to a mushroom growing under your trees, try the <A href="/">free mushroom identifier</A>.</P>
    </ToolShell>
  )
}

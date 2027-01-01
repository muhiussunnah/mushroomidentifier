import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KsDeerSeason, { type DeerSeries } from '@/components/tools/g7/KsDeerSeason'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import raw from '@/lib/data/g7-ks-deer.json'

type Study = { id: string; place: string; deer: string; method: string; n: string; share: string; season: string; year: number; cite: string; url: string; read: string }
const data = raw as unknown as { checked: string; studies: Study[]; seasonal: DeerSeries[] }
const CHECKED = data.checked
const studies = [...data.studies].sort((a, b) => a.year - b.year)
const hh = data.seasonal.filter((s) => s.id === 'harlow-hooper-1971')
const hhN = hh.reduce((a, s) => a + s.n.reduce((x, y) => x + y, 0), 0)
const peak = Math.max(...hh.flatMap((s) => s.v)), low = Math.min(...hh.flatMap((s) => s.v))
const summerPeaks = data.seasonal.filter((s) => s.v.indexOf(Math.max(...s.v)) === 1).length
const springLows = data.seasonal.filter((s) => s.v.indexOf(Math.min(...s.v)) === 0).length
const url = (id: string) => (data.studies.find((s) => s.id === id) as Study).url
const CADOTTE = url('cadotte-2021'), LAUNCH = url('launchbaugh-urness-1992'), MENGAK = url('mengak-wood-1983'), HH = url('harlow-hooper-1971'), WENT = url('wentworth-johnson-hale-1990'), DUNES = url('ashkannejhad-horton-2006')
const OSU = 'https://blogs.oregonstate.edu/collegeofforestry/2025/10/31/who-ate-my-mushroom/', MSU = 'https://sanweb.lib.msu.edu/DMC/extension_publications/e2777/E2777-2002.PDF', OHIO = 'https://ohioline.osu.edu/factsheet/plpath-gen-11', NDA = 'https://deerassociation.com/what-do-deer-eat/', WDFW = 'https://wdfw.wa.gov/sites/default/files/2020-09/living_with_deer.pdf', DEERLAB = 'https://msudeer.msstate.edu/deer-diet.php', ELLIOTT = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9402283/', MDC = 'https://mdc.mo.gov/discover-nature/activities/mushroom-hunting'
const DESC = `Yes, deer eat mushrooms. Fungi were 7.6% of stomach contents in ${hhN} Southeastern deer and up to ${peak}% in summer. See ${studies.length} diet studies by place, season and method.`
const faq: Faq[] = [
  { q: 'Do deer eat mushrooms?', a: `Yes. In the largest study we found, fungi made up 7.6% of the stomach contents of ${hhN} white-tailed deer across the Southeast and turned up in 55% of the stomachs. The Washington Department of Fish and Wildlife and the Mississippi State University Deer Lab both list mushrooms among normal deer foods.` },
  { q: 'What kinds of mushrooms do deer eat?', a: 'A DNA study of deer droppings in Quebec found that webcaps (Cortinarius) and honey mushrooms and their relatives were eaten most, followed by milk caps, boletes, chanterelles and Russula. Oregon State University Extension adds Amanita species to the list. Deer also eat truffle-like fungi that grow underground.' },
  { q: 'When do deer eat the most mushrooms?', a: `When mushrooms are out. In three Southeastern regions the share of fungi in deer stomachs peaked in summer at 15.6 to ${peak}%, and fell to ${low} to 2.1% in spring. In Maryland and in the southern Appalachians the high point was fall. A 1992 review says mushrooms often dominate deer diets in late summer and fall in western forests.` },
  { q: 'Can deer eat poisonous mushrooms?', a: 'Deer have been recorded eating species that are poisonous to people, including Amanita and Russula species, and a 2022 review of mammals that eat fungi knew of no poisoning case in a wild animal. How deer cope is not known. What is certain is that it tells you nothing about what a person can eat.' },
  { q: 'If a deer eats a mushroom, is it safe for people?', a: 'No. Michigan State University Extension calls this belief untrue and notes that squirrels and rabbits can eat Amanita mushrooms that are deadly to people. Ohio State University Extension lists it among the false rules for telling edible mushrooms from poisonous ones.' },
  { q: 'Why do deer eat mushrooms?', a: 'They are rich and easy to digest. A review of North American studies puts mushroom protein at 16 to 19%, with high phosphorus and potassium. A 2021 paper gives a digestibility of 58 to 91% for mushrooms against 37 to 78% for most plants, and notes they are 80 to 90% water.' },
  { q: 'Will deer eat the mushrooms I grow?', a: 'They can. The University of New Hampshire lists deer, along with squirrels and snails, among pests of mushrooms grown outdoors on logs.' },
]
export const deerMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function DeerPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Do Deer Eat Mushrooms', faq, dataset: { name: 'Fungi in deer diets: North American diet studies', description: DESC, variables: ['Place', 'Deer species', 'Method', 'Sample size', 'Share of diet that was fungi', 'Season'], keywords: ['do deer eat mushrooms', 'deer diet fungi', 'what mushrooms do deer eat'], creditTo: HH } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Do Deer Eat Mushrooms" badges={['Wildlife', `${studies.length} studies`, 'Diet data']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Yes, deer eat mushrooms, and not just a nibble: fungi made up 7.6% of the stomach contents of {hhN} white-tailed deer in the Southeast, and as much as {peak}% in summer.</B> Biologists have counted fungi in deer stomachs since at least the 1960s. We pulled the numbers from {studies.length} studies into one table and one chart. The amounts swing widely with place and season, and none of it says anything about which mushrooms people can eat.</P>
      <KsDeerSeason series={data.seasonal} />
      <Takeaways>
        <li><B>Largest sample:</B> {hhN} deer, fungi 7.6% of stomach volume over the year and present in 55% of stomachs (Harlow and Hooper 1971).</li>
        <li><B>Season:</B> summer was the peak in {summerPeaks} of the {data.seasonal.length} areas charted, at up to {peak}%. Spring was lowest in {springLows} of them.</li>
        <li><B>Method matters:</B> the same 89 deer showed 7.9% fungi by stomach analysis and 1.7% by dropping analysis.</li>
        <li><B>Why they eat them:</B> 16 to 19% protein, plus phosphorus and potassium (Launchbaugh and Urness 1992).</li>
        <li><B>Not a food test:</B> &quot;If an animal eats it, I can eat it&quot; is not true, says Michigan State University Extension.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">What Diet Studies Found: Fungi in Deer Diets</H2>
        <P><B>{studies.filter((s) => /Rumen/.test(s.method)).length} of the {studies.length} studies opened deer stomachs, and every one of them found fungi.</B> Shares are as printed in each paper. Methods differ, so compare rows with care.</P>
        <Table head={['Place', 'Deer', 'Method', 'Sample', 'Share that was fungi', 'Season', 'Study']}>{studies.map((s) => (<Row key={s.id}><td className={td} style={{ ...strong, minWidth: 150 }}>{s.place}</td><td className={td}>{s.deer}</td><td className={td} style={{ minWidth: 140 }}>{s.method}</td><td className={td}>{s.n}</td><td className={td} style={{ minWidth: 200 }}>{s.share}</td><td className={td} style={{ minWidth: 110 }}>{s.season}</td><td className={td} style={{ minWidth: 120 }}><A href={s.url}>{s.cite}</A></td></Row>))}</Table>
        <P>Most of the numbers are from the eastern United States, because those papers are free to read. Western mule deer and black-tailed deer studies exist, and the <A href={LAUNCH}>1992 review by Launchbaugh and Urness</A> says mushrooms often dominate diets in late summer and fall in western forests, but we could only open its abstract. A <A href={CADOTTE}>2021 paper</A> summarizes the wider literature as 5 to 15% of the diet on average, with a range from a trace to about 80%.</P>
      </Section>
      <Section>
        <H2 id="season">When Do Deer Eat the Most Mushrooms?</H2>
        <P><B>In summer and fall, when the most mushrooms are up.</B> In <A href={HH}>Harlow and Hooper&apos;s 1971 survey</A>, fungi filled {hh.map((s) => `${s.v[1]}%`).join(', ')} of summer stomachs in the three regions, and only {hh.map((s) => `${s.v[0]}%`).join(', ')} in spring. Farther north and higher up the peak moves later: in southern Maryland it was fall (6.44%), and in the <A href={WENT}>southern Appalachians</A> fungi were 12.0 to 13.2% of the fall diet and showed up in about 8 of 10 stomachs.</P>
        <P>Acorns did not change the picture much. In that Appalachian study fungi were 13.2% of the fall diet in good acorn years and 12.0% in poor ones. If you hunt mushrooms yourself, the same calendar applies: see <To slug="/fall-mushrooms">fall mushrooms</To> and <To slug="/mushroom-season">mushroom season by state</To>.</P>
      </Section>
      <Section>
        <H2 id="kinds">Which Mushrooms Do Deer Eat?</H2>
        <P><B>Mostly large woodland mushrooms, and many kinds of them.</B> <A href={CADOTTE}>Cadotte and colleagues (2021)</A> read fungal DNA in the droppings of 114 deer on Anticosti Island, Quebec, and judged 580 species of large fungi to have been eaten directly. Webcaps (Cortinarius) and the honey mushroom group led, followed by milk caps, boletes, chanterelles and Russula. The most frequent single species was the saffron milk cap.</P>
        <P><A href={OSU}>Oregon State University Extension</A> names Russula, Lactarius, Amanita and Boletus species in deer and elk diets. Deer spread fungi too: pine seedlings grown with fresh deer droppings from coastal dunes were colonized by <A href={DUNES}>Suillus and Rhizopogon</A>, so the spores survive the trip. Our guides to <A href={'/honey-mushroom-identification-guide'}>honey mushrooms</A> and <A href={'/boletus-edulis'}>king boletes</A> show what some of these look like.</P>
      </Section>
      <Section>
        <H2 id="why">Why Do Deer Eat Mushrooms?</H2>
        <P><B>Mushrooms pack more protein and digest more easily than most plants a deer finds.</B> <A href={LAUNCH}>Launchbaugh and Urness</A> put mushroom protein at 16 to 19%, with phosphorus averaging 0.75% and potassium 2%, at a time of year when other forage barely covers a deer&apos;s needs. <A href={CADOTTE}>Cadotte and colleagues</A> give a wider protein range of 4 to 44% of dry weight, against 8 to 22% for grasses, forbs and shrubs, and add that mushrooms are 80 to 90% water.</P>
        <P>Mushrooms are still a side dish. The <A href={NDA}>National Deer Association</A> describes the yearly diet as 46% browse, 24% forbs, 11% mast and 4% crops, with mushrooms and lichen in the remainder and never more than a small percentage. The <A href={DEERLAB}>Mississippi State University Deer Lab</A> and the <A href={WDFW}>Washington Department of Fish and Wildlife</A> both list mushrooms among regular deer foods.</P>
      </Section>
      <Section>
        <H2 id="people">If Deer Eat a Mushroom, Can People Eat It?</H2>
        <P><B>No. What an animal eats tells you nothing about what is poisonous to you.</B> <A href={MSU}>Michigan State University Extension</A> answers the old saying directly: it is not true, and squirrels and rabbits can eat Amanita mushrooms that are deadly poisonous to people. <A href={OHIO}>Ohio State University Extension</A> lists &quot;mushrooms that squirrels or other animals eat are safe for humans&quot; as false. The <A href={MDC}>Missouri Department of Conservation</A> says the same about bite marks.</P>
        <P>Nobody has worked out why deer can eat species that sicken people. A <A href={ELLIOTT}>2022 review of mammals that eat fungi</A> points out that almost everything known about mushroom toxicity concerns humans and a few pets, and that its authors knew of no poisoning of a wild animal. A nibbled mushroom in the woods is a sign of deer, not a green light. To put a name on one, start with the <A href="/">free mushroom identifier</A> and the <A href="/poisonous-vs-edible-mushrooms">poisonous vs edible guide</A>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Diet studies:</B> the {studies.length} papers linked in the table. {studies.filter((s) => s.read === 'full text').length} were read in full, including the tables, and {studies.filter((s) => s.read !== 'full text').length} as abstracts. Most are from the proceedings of the Southeastern Association of Fish and Wildlife Agencies.</li>
          <li><B>Why studies undercount:</B> soft mushroom tissue breaks down fast in the gut (<A href={OSU}>Oregon State University</A>), and <A href={MENGAK}>Mengak and Wood (1983)</A> found far less fungi by fecal analysis than by stomach analysis in the same deer.</li>
          <li><B>Other sources:</B> <A href={NDA}>National Deer Association</A>, <A href={DEERLAB}>MSU Deer Lab</A>, <A href={WDFW}>WDFW</A>, <A href={MSU}>Michigan State</A>, <A href={OHIO}>Ohio State</A>, <A href={MDC}>Missouri Department of Conservation</A>, <A href={ELLIOTT}>Elliott and colleagues 2022</A>. All read on {longDate(CHECKED)}.</li>
          <li><B>Limits:</B> the table leans on eastern white-tailed deer because western studies sit behind paywalls or on sites that did not open. Studies from the 1970s used different methods and units, so shares are not directly comparable. Sample sizes as small as 4 deer per season are noted in the chart.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Deer know their woods, but they are no guide to your dinner.</B> Identify every wild mushroom on its own features, and see <To slug="/mushroom-foraging">mushroom foraging</To> for how to start safely.</P>
    </ToolShell>
  )
}

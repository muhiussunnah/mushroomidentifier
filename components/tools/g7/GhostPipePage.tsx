import ToolShell from '@/components/tools/ToolShell'
import StateMap from '@/components/tools/StateMap'
import PrimeBanner from '@/components/blog/PrimeBanner'
import WfGhostCheck from '@/components/tools/g7/WfGhostCheck'
import { PLANTS, GHOST } from '@/components/tools/g7/wfGhost'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { MONTHS, monthSpan } from '@/lib/state-mushrooms'
import { US_GEO, ABBR } from '@/lib/us-geo'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import raw from '@/lib/data/g7-ghost.json'

type St = { m: number[] } & Record<string, number | number[]>
const d = raw as unknown as { fetched: string; total: number; world: number; usMonths: number[]; states: Record<string, St>; plants: Record<string, { us: number; m: number[] }>; regions: Record<string, number[]>; years: Record<string, number>; natureserve: { global: string; us: string; reviewed: string; states: Record<string, string> }; pubmed: { all: number; trials: number }; clinicaltrials: number }
const YANG = 'https://pubmed.ncbi.nlm.nih.gov/17139846/', BID = 'https://pubmed.ncbi.nlm.nih.gov/11555270/', ANEZ = 'https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/4/104057/files/2026/04/2025-Ghost-Pipe-Then-and-Now-Economic-Botany.pdf', PSU = 'https://www.psu.edu/news/research/story/traditional-forest-medicinal-plant-ghost-pipe-used-differently-today'
const NS = 'https://explorer.natureserve.org/Taxon/ELEMENT_GLOBAL.2.133249/Monotropa_uniflora', NSR = 'https://www.natureserve.org/nsexplorer/about-the-data/statuses/conservation-status-categories', UPS = 'https://unitedplantsavers.org/species-at-risk-list/', CT = 'https://clinicaltrials.gov/search?term=Monotropa', NPT = 'https://gobotany.nativeplanttrust.org/species/monotropa/uniflora/'
const num = (n: number) => n.toLocaleString('en-US')
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
const peak = (m: number[]) => m.indexOf(Math.max(...m))
const pc = (a: number, b: number) => Math.round((a / b) * 100)
const geo = US_GEO.map((g) => ({ name: g.name, abbr: ABBR[g.name], d: g.d, cx: g.cx, cy: g.cy }))
const rows = Object.entries(d.states).map(([name, s]) => ({ name, m: s.m, n: sum(s.m) }))
const ranked = rows.filter((r) => r.n > 0).sort((a, b) => b.n - a.n), none = rows.filter((r) => r.n === 0).map((r) => r.name)
const late = ranked.filter((r) => r.n >= 100 && peak(r.m) >= 8).sort((a, b) => peak(b.m) - peak(a.m) || b.n - a.n)
const summer = pc(d.usMonths[6] + d.usMonths[7], d.total)
const RANK: Record<string, string> = { S1: 'Critically imperiled', S2: 'Imperiled', S3: 'Vulnerable', S4: 'Apparently secure', S5: 'Secure' }
const rare = Object.entries(d.natureserve.states).filter(([, r]) => ['S1', 'S2', 'S3'].includes(r)).map(([name, r]) => ({ name, r, n: sum(d.states[name]?.m ?? []) })).sort((a, b) => a.r.localeCompare(b.r) || a.name.localeCompare(b.name))
const rareSum = sum(rare.map((x) => x.n))
const counts = Object.fromEntries(Object.entries(d.states).map(([name, s]) => [name, { ghost: sum(s.m), ...Object.fromEntries(Object.keys(d.plants).map((k) => [k, (s[k] as number) ?? 0])) }]))
const peaks = { ghost: peak(d.usMonths), ...Object.fromEntries(Object.entries(d.plants).map(([k, v]) => [k, peak(v.m)])) }
const looks = PLANTS.filter((p) => p.k !== 'ghost').map((p) => ({ p, us: d.plants[p.k].us, m: d.plants[p.k].m, states: rows.filter((r) => ((d.states[r.name][p.k] as number) ?? 0) > 0).length })).sort((a, b) => b.us - a.us)
const info: Record<string, string> = Object.fromEntries(ranked.map((r) => [r.name, `Most in ${MONTHS[peak(r.m)]}. Main months: ${monthSpan(r.m)}.${d.natureserve.states[r.name] && RANK[d.natureserve.states[r.name]] ? ` NatureServe rank here: ${RANK[d.natureserve.states[r.name]].toLowerCase()}.` : ''}`]))
const layers = [{ id: 'all', label: 'All year', values: Object.fromEntries(ranked.map((r) => [r.name, r.n])), unit: 'records' }, ...MONTHS.map((m, i) => ({ id: `m${i}`, label: m, values: Object.fromEntries(ranked.map((r) => [r.name, r.m[i]])), unit: `records in ${m}` }))]
const years = Object.entries(d.years)
const DESC = `Ghost pipe is a plant, not a fungus. Map of ${num(d.total)} confirmed US records by state and month: ${summer}% are from July and August. Hosts, look-alikes and evidence.`
const faq: Faq[] = [
  { q: 'Is ghost pipe a plant or a fungus?', a: 'A plant. Ghost pipe (Monotropa uniflora) is a wildflower in the heath family with a stem, a flower and seeds. It is white because it has no chlorophyll. It takes its food from fungi in the soil instead of making it from sunlight.' },
  { q: 'Where does ghost pipe grow?', a: `In shaded woods in ${ranked.length} of the 50 states on iNaturalist. ${ranked.slice(0, 5).map((r) => `${r.name} (${num(r.n)})`).join(', ')} have the most confirmed records. There are none yet from ${none.join(', ')}.` },
  { q: 'When does ghost pipe bloom?', a: `Mostly in July and August, which hold ${summer}% of US records. It is later in the Deep South: ${late.slice(0, 3).map((r) => `${r.name} peaks in ${MONTHS[peak(r.m)]}`).join(', ')}.` },
  { q: 'What does ghost pipe feed on?', a: 'Fungi of the russula family, which in turn live on tree roots. In a Harvard study of plants in eastern Massachusetts, all 56 root samples held fungi of that family: 18 kinds of Russula and 2 of Lactarius.' },
  { q: 'What are the benefits of ghost pipe?', a: `None has been shown in a human trial. ClinicalTrials.gov lists ${d.clinicaltrials} studies, and none of the ${d.pubmed.all} PubMed papers on the plant is a clinical trial. A 2025 Penn State survey found that people mostly take it for pain, and its authors say the plant's chemistry and effects have not been confirmed.` },
  { q: 'Is ghost pipe rare?', a: `Not overall. NatureServe ranks it secure in the United States. It is ranked critically imperiled, imperiled or vulnerable in ${rare.map((x) => x.name).join(', ')}, and United Plant Savers has it on its At-Risk list of wild medicinal plants.` },
  { q: 'What looks like ghost pipe?', a: `Pinesap is the closest: it is yellow, tan or red and has several flowers per stem. ${looks.slice(0, 3).map((x) => `${x.p.name.replace(/ \(.*\)/, '')} (${num(x.us)} records)`).join(', ')} are the most recorded leafless look-alikes. No mushroom has a flower at its tip.` },
]
export const ghostPipeMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function GhostPipePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: d.fetched, crumb: 'Ghost Pipe', faq, dataset: { name: 'Ghost pipe (Monotropa uniflora) records in the United States by state and month', description: DESC, variables: ['Records per state', 'Records per month', 'NatureServe state rank', 'Look-alike plant records per state'], keywords: ['ghost pipe', 'ghost pipe plant', 'Monotropa uniflora', 'ghost pipe look alikes'], creditTo: 'https://www.inaturalist.org/taxa/49477' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Ghost pipe look-alike checker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Ghost Pipe" badges={['Map', `${num(d.total)} records`]} updated={shortDate(d.fetched)} schema={schema}>
      <P><B>Ghost pipe (Monotropa uniflora) is a plant, not a mushroom: a white wildflower with no chlorophyll that takes its food from fungi of the russula family.</B> It has {num(d.total)} confirmed records in {ranked.length} US states, and {summer}% of them are from July and August. The map shows where it grows and in which months it is up.</P>
      <Section>
        <H2 id="map">Where Does Ghost Pipe Grow, and in Which Months?</H2>
        <StateMap title="Ghost pipe records by state and month" states={geo} start={ranked[0].name} layers={layers} info={{ '*': info }} />
      </Section>
      <Takeaways>
        <li><B>Plant, not fungus:</B> one flower on each stem, {GHOST.tall} tall, in the heath family.</li>
        <li><B>Top states:</B> {ranked.slice(0, 4).map((r) => `${r.name} (${num(r.n)})`).join(', ')}.</li>
        <li><B>Months:</B> {MONTHS[peak(d.usMonths)]} leads with {num(d.usMonths[peak(d.usMonths)])} records. {late[0] ? `${late[0].name} peaks in ${MONTHS[peak(late[0].m)]}.` : ''}</li>
        <li><B>Hosts:</B> 56 of 56 root samples in one study held russula family fungi.</li>
        <li><B>Evidence for health uses:</B> {d.clinicaltrials} human trials registered, {d.pubmed.trials} in PubMed.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="bloom">When Does Ghost Pipe Bloom in Each Region?</H2>
        <P><B>{MONTHS[peak(d.usMonths)]} is the top month in most of the country, but the South runs on its own clock.</B> The table counts confirmed records by region.</P>
        <Table head={['Region', 'Records', 'Top month', 'Main months', 'Share in July and August']}>
          {Object.entries(d.regions).map(([r, m]) => (<Row key={r}><td className={td} style={strong}>{r}</td><td className={td}>{num(sum(m))}</td><td className={td}>{MONTHS[peak(m)]}</td><td className={td}>{monthSpan(m)}</td><td className={td}>{pc(m[6] + m[7], sum(m))}%</td></Row>))}
        </Table>
        {late.length > 0 && <P>States with at least 100 records that peak in fall: {late.map((r) => `${r.name} (${MONTHS[peak(r.m)]}, ${pc(r.m[peak(r.m)], r.n)}% of its ${num(r.n)} records)`).join(', ')}.</P>}
        <Table head={['State', 'Records', 'Top month', 'Main months']}>
          {ranked.slice(0, 12).map((r) => (<Row key={r.name}><td className={td} style={strong}>{r.name}</td><td className={td}>{num(r.n)}</td><td className={td}>{MONTHS[peak(r.m)]}</td><td className={td}>{monthSpan(r.m)}</td></Row>))}
        </Table>
        <P>Photos of ghost pipe rose from {num(years[0][1])} in {years[0][0]} to {num(years[years.length - 1][1])} in {years[years.length - 1][0]}. That mostly shows more people with cameras.</P>
      </Section>
      <Section>
        <H2 id="plant">Why Is Ghost Pipe a Plant and Not a Fungus?</H2>
        <P><B>It flowers and sets seed, which no fungus does.</B> Each stem carries a single flower with petals, stamens and a pistil, and the fruit is a capsule of tiny seeds. What it lacks is chlorophyll, so it cannot make sugar from light. The <A href={NPT}>Native Plant Trust</A> calls it a mycotroph: a plant that parasitizes fungi which are themselves fed by trees.</P>
        <P><B>The fungi are russulas and milk caps.</B> <A href={YANG}>Yang and Pfister (2006)</A> sequenced the fungi on ghost pipe roots at four sites in eastern Massachusetts. All 56 samples belonged to the russula family: 20 types in all, 18 of Russula and 2 of Lactarius. More than half of the plants, 57%, used just three of them. An earlier survey of 331 plants of this subfamily by <A href={BID}>Bidartondo and Bruns (2001)</A> found that each plant lineage is tied to its own narrow group of fungi.</P>
        <P>So where ghost pipe grows, russulas or milk caps are in the soil. See which ones grow in your state on our state pages, for example <To slug="/mushrooms-in-michigan">mushrooms in Michigan</To>.</P>
      </Section>
      <Section>
        <H2 id="lookalikes">What Looks Like Ghost Pipe?</H2>
        <P><B>Pinesap is its closest relative and look-alike, and {looks[0].p.name.replace(/ \(.*\)/, '').toLowerCase()} is the most recorded one, with {num(looks[0].us)} US records.</B> Choose the color and the flowers to narrow it down.</P>
        <WfGhostCheck counts={counts} peak={peaks} start={ranked[0].name} />
        <Table head={['Plant', 'How to tell it from ghost pipe', 'US records', 'States', 'Top month']}>
          {looks.map(({ p, us, m, states }) => (<Row key={p.k}><td className={td} style={{ minWidth: 130 }}><span style={strong}><A href={p.src}>{p.name}</A></span><span className="block text-xs italic">{p.latin}</span></td><td className={td} style={{ minWidth: 220 }}>{p.tell}</td><td className={td}>{num(us)}</td><td className={td}>{states}</td><td className={td}>{MONTHS[peak(m)]}</td></Row>))}
        </Table>
      </Section>
      <Section>
        <H2 id="benefits">Does Ghost Pipe Have Proven Benefits?</H2>
        <P><B>No. There is no human trial of ghost pipe: <A href={CT}>ClinicalTrials.gov</A> lists {d.clinicaltrials} studies for Monotropa, and none of the {d.pubmed.all} PubMed papers on Monotropa uniflora is a clinical trial.</B> Both searches were run on {longDate(d.fetched)}.</P>
        <P>What exists is a survey. <A href={ANEZ}>Anez, Burkhart and Kellogg (2025)</A> of Penn State questioned 489 people in the United States who use, pick or sell ghost pipe, from November 2022 to January 2024. Pain was the most common reason for taking it, named by 84%. The authors write that its chemistry and activity &quot;has not been confirmed&quot;, and that an 1889 report of toxic compounds in the plant has never been checked since. Four respondents reported negative effects, two of them after taking too much. A survey of users cannot show that something works.</P>
        <P>The <A href={PSU}>university&apos;s news release</A> says a study of pain relief in mice was under way in 2025. Until results in people exist, claims about benefits are untested, and so is safety. We give no instructions for using it.</P>
      </Section>
      <Section>
        <H2 id="rare">Is Ghost Pipe Rare, and Should You Pick It?</H2>
        <P><B>It is secure nationally but rare at the edges of its range, and the advice from plant conservation groups is to leave it.</B> <A href={NS}>NatureServe</A> ranks it secure worldwide and in the United States. The state ranks below use its <A href={NSR}>five-step scale</A>. Those {rare.length} states hold {num(rareSum)} of the {num(d.total)} US records.</P>
        <Table head={['State', 'NatureServe rank', 'Confirmed records']}>
          {rare.map((x) => (<Row key={x.name}><td className={td} style={strong}>{x.name}</td><td className={td}>{RANK[x.r]} ({x.r})</td><td className={td}>{num(x.n)}</td></Row>))}
        </Table>
        <P><A href={UPS}>United Plant Savers</A> has ghost pipe on its At-Risk list. For plants on that list it recommends cultivated forms whenever possible and says wild harvesting &quot;should be very limited and carefully monitored&quot;. For ghost pipe no cultivated form exists: the Penn State authors call for research into ways to propagate it reliably. Digging the root destroys the plant, the authors note. A photo costs it nothing.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Records:</B> research grade observations of Monotropa uniflora on <A href="https://www.inaturalist.org/taxa/49477">iNaturalist</A> by state and month, observed up to {longDate(d.fetched)} and read that day. {num(d.world)} exist worldwide.</li>
          <li><B>Hosts:</B> <A href={YANG}>Yang and Pfister, Mycologia 98(4), 2006</A> and <A href={BID}>Bidartondo and Bruns, Molecular Ecology 10(9), 2001</A>, abstracts. The first covers one 100 square kilometer area.</li>
          <li><B>Uses and evidence:</B> <A href={ANEZ}>Anez, Burkhart and Kellogg, Economic Botany 79, 2025</A>, full text, and <A href={PSU}>Penn State news, April 25, 2025</A>. The survey reached people who chose to answer, so it does not describe all users.</li>
          <li><B>Status:</B> <A href={NS}>NatureServe Explorer</A>, global rank reviewed {longDate(d.natureserve.reviewed)}, and <A href={UPS}>United Plant Savers, Species At-Risk List</A>. Many states have no rank yet.</li>
          <li><B>Descriptions:</B> <A href={GHOST.src}>Wikipedia, Monotropa uniflora</A> and the articles linked in the look-alike table.</li>
          <li><B>Limits:</B> records follow people. {none.length} states have no confirmed record, which does not prove the plant is absent.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>If you found something white in the woods and it has no flower at the tip, it may be a mushroom after all.</B> Upload a photo to the <A href="/">free mushroom identifier</A>, or compare it with our <A href="/white-poisonous-mushrooms">white poisonous mushrooms</A> guide. This page is general information, not medical advice.</P>
    </ToolShell>
  )
}

import ToolShell from '@/components/tools/ToolShell'
import StateMap from '@/components/tools/StateMap'
import PrimeBanner from '@/components/blog/PrimeBanner'
import WfCinnabarCheck from '@/components/tools/g7/WfCinnabarCheck'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { MONTHS, monthSpan } from '@/lib/state-mushrooms'
import { US_GEO, ABBR } from '@/lib/us-geo'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import raw from '@/lib/data/g7-cinnabar.json'

type Look = { us: number; m: number[]; states: Record<string, number> }
const d = raw as unknown as { fetched: string; total: number; us: number[]; states: Record<string, number[]>; regions: Record<string, number[]>; rank: [string, number][]; golden: { us: number[]; east: number[]; states: Record<string, number[]> }; relatives: [string, number][]; look: Record<string, Look>; waxcaps: [string, number][] }
const MDC = 'https://mdc.mo.gov/discover-nature/field-guide/cinnabar-chanterelle', JACK = 'https://mdc.mo.gov/discover-nature/field-guide/jack-o-lantern', WIKI = 'https://en.wikipedia.org/wiki/Cantharellus_cinnabarinus', FALSE = 'https://en.wikipedia.org/wiki/Hygrophoropsis_aurantiaca', NC = 'https://www.ncagr.gov/divisions/food-drug-protection/produce-safety-program/ncdhhs-wild-foraged-mushroom-position-statement/open'
const num = (n: number) => n.toLocaleString('en-US')
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
const peak = (m: number[]) => m.indexOf(Math.max(...m))
const pc = (a: number, b: number) => Math.round((a / b) * 100)
const late = (m: number[]) => pc(sum(m.slice(7)), sum(m))
const geo = US_GEO.map((g) => ({ name: g.name, abbr: ABBR[g.name], d: g.d, cx: g.cx, cy: g.cy }))
const ranked = Object.entries(d.states).map(([name, m]) => ({ name, m, n: sum(m) })).sort((a, b) => b.n - a.n)
const eastCin = MONTHS.map((_, i) => ['Northeast', 'Midwest', 'South'].reduce((a, r) => a + d.regions[r][i], 0))
const summer = pc(d.us[6] + d.us[7], d.total)
const pairs = Object.entries(d.golden.states).map(([name, g]) => ({ name, c: d.states[name], g })).sort((a, b) => sum(b.c) - sum(a.c))
const later = pairs.filter((p) => late(p.c) > late(p.g)).length
const LOOK: { k: string; name: string; status: string; tell: string; u: string }[] = [
  { k: 'jack', name: "Jack-o'-lantern", status: 'Poisonous', tell: 'Far larger, 2 to 8 inches across, with sharp, crowded gills, in clusters on wood.', u: JACK },
  { k: 'false', name: 'False chanterelle', status: 'Not recommended', tell: 'Yellow-orange, felt-like cap up to 3 inches with thin, crowded, forked gills.', u: FALSE },
  { k: 'waxcap', name: 'Red and orange waxcaps', status: 'Not a chanterelle', tell: 'Same size and color, but with thick, widely spaced true gills.', u: 'https://en.wikipedia.org/wiki/Hygrocybe_cantharellus' },
  { k: 'cup', name: 'Scarlet cups', status: 'Not a chanterelle', tell: 'A red cup on dead twigs, with no ridges. The only look-alike the Missouri guide lists.', u: MDC },
]
const counts = Object.fromEntries(Object.keys(d.states).concat(Object.values(d.look).flatMap((l) => Object.keys(l.states))).map((s) => [s, { cinnabar: sum(d.states[s] ?? []), ...Object.fromEntries(Object.entries(d.look).map(([k, l]) => [k, l.states[s] ?? 0])) }]))
const info: Record<string, string> = Object.fromEntries(ranked.map((r) => [r.name, `Most in ${MONTHS[peak(r.m)]}. Main months: ${monthSpan(r.m)}. Jack-o'-lanterns recorded here: ${num(d.look.jack.states[r.name] ?? 0)}.`]))
const layers = [{ id: 'all', label: 'All year', values: Object.fromEntries(ranked.map((r) => [r.name, r.n])), unit: 'records' }, ...MONTHS.map((m, i) => ({ id: `m${i}`, label: m, values: Object.fromEntries(ranked.map((r) => [r.name, r.m[i]])), unit: `records in ${m}` })).filter((l) => Object.values(l.values).some((v) => v > 0))]
const second = d.rank.find(([n]) => n.startsWith('Cantharellus ') && n !== 'Cantharellus cinnabarinus') as [string, number]
const DESC = `Cinnabar chanterelle range map: ${num(d.total)} confirmed records in ${ranked.length} states, ${summer}% from July and August. Season by state, size, and a look-alike checker.`
const faq: Faq[] = [
  { q: 'Where do cinnabar chanterelles grow?', a: `In the eastern United States, on the ground in hardwood and mixed woods. They have confirmed records in ${ranked.length} states. ${ranked.slice(0, 5).map((r) => `${r.name} (${num(r.n)})`).join(', ')} have the most. There are no confirmed records from the Pacific or Mountain states.` },
  { q: 'When is cinnabar chanterelle season?', a: `${MONTHS[peak(d.us)]} and August hold ${summer}% of US records, and ${MONTHS[8]} another ${pc(d.us[8], d.total)}%. In the South it starts earlier: ${pc(d.regions.South[4] + d.regions.South[5], sum(d.regions.South))}% of southern records are from May and June.` },
  { q: 'How big is a cinnabar chanterelle?', a: 'Small. The Missouri Department of Conservation gives a cap 1/4 to 1 1/2 inches wide on a stalk 1/2 to 1 1/2 inches long. Wikipedia gives up to 2 3/4 inches across for the largest ones.' },
  { q: 'Is the cinnabar chanterelle edible?', a: 'The Missouri Department of Conservation calls it a good edible with little flavor, and North Carolina lists it among the chanterelles that approved experts may sell to restaurants. It is eaten by experienced foragers. The poisonous jack-o\'-lantern is orange too, and only an expert who has the mushroom in hand can confirm a find.' },
  { q: 'What is the difference between a cinnabar chanterelle and a jack-o\'-lantern?', a: 'Size, underside and habit. The cinnabar is under 2 inches, has blunt forked ridges and grows from soil one by one. The jack-o\'-lantern is 2 to 8 inches across, has sharp crowded gills and grows in clusters on wood. Jack-o\'-lanterns are poisonous.' },
  { q: 'Why is the cinnabar chanterelle red?', a: 'Its color comes from canthaxanthin, a carotenoid pigment. The cap is flamingo pink to red-orange and fades toward pink with age.' },
  { q: 'Is the red chanterelle the same as the cinnabar chanterelle?', a: `Yes. Red chanterelle is another common name for Cantharellus cinnabarinus.${d.relatives.length ? ` A few other red species are recorded in the South: ${d.relatives.map(([n, c]) => `${n} (${num(c)})`).join(', ')}.` : ''}` },
]
export const cinnabarChanterelleMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CinnabarChanterellePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: d.fetched, crumb: 'Cinnabar Chanterelle', faq, dataset: { name: 'Cinnabar chanterelle (Cantharellus cinnabarinus) records in the United States by state and month', description: DESC, variables: ['Records per state', 'Records per month', 'Golden chanterelle records per month', 'Look-alike records per state'], keywords: ['cinnabar chanterelle', 'red chanterelle', 'Cantharellus cinnabarinus'], creditTo: 'https://www.inaturalist.org/taxa/143393' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Cinnabar chanterelle look-alike checker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Cinnabar Chanterelle" badges={['Range Map', `${num(d.total)} records`]} updated={shortDate(d.fetched)} schema={schema}>
      <P><B>The cinnabar chanterelle (Cantharellus cinnabarinus) is a small red to pink-orange chanterelle of the eastern United States, with {num(d.total)} confirmed records in {ranked.length} states and {summer}% of them in July and August.</B> It is the most recorded single Cantharellus species in the country, ahead of <i>{second[0]}</i> with {num(second[1])}. The map shows its range and months.</P>
      <Section>
        <H2 id="map">Where Does the Cinnabar Chanterelle Grow?</H2>
        <StateMap title="Cinnabar chanterelle records by state and month" states={geo} start={ranked[0].name} layers={layers} info={{ '*': info }} />
      </Section>
      <Takeaways>
        <li><B>Range:</B> {ranked.length} states in the Northeast, Midwest and South. None in the Mountain or Pacific states.</li>
        <li><B>Top states:</B> {ranked.slice(0, 4).map((r) => `${r.name} (${num(r.n)})`).join(', ')}.</li>
        <li><B>Season:</B> {MONTHS[peak(d.us)]} peak, {summer}% in July and August.</li>
        <li><B>Against golden chanterelles:</B> {late(eastCin)}% of cinnabar records come from August on, against {late(d.golden.east)}% for the other chanterelles in the same regions.</li>
        <li><B>Size:</B> cap 1/4 to 1 1/2 inches. A jack-o&apos;-lantern is 2 to 8 inches.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="states">Which States Have the Most Cinnabar Chanterelles?</H2>
        <P><B>{ranked[0].name} leads with {num(ranked[0].n)} confirmed records, {pc(ranked[0].n, d.total)}% of the national total.</B> By region: {Object.entries(d.regions).filter(([, m]) => sum(m) > 0).map(([r, m]) => `${r} ${num(sum(m))}`).join(', ')}.</P>
        <Table head={['State', 'Records', 'Top month', 'Main months']}>
          {ranked.slice(0, 15).map((r) => (<Row key={r.name}><td className={td} style={strong}>{r.name}</td><td className={td}>{num(r.n)}</td><td className={td}>{MONTHS[peak(r.m)]}</td><td className={td}>{monthSpan(r.m)}</td></Row>))}
        </Table>
        <P>The other {ranked.length - 15} states with records: {ranked.slice(15).map((r) => `${r.name} (${r.n})`).join(', ')}.</P>
      </Section>
      <Section>
        <H2 id="season">How Does Its Season Differ From Golden Chanterelles?</H2>
        <P><B>The cinnabar runs later than the other chanterelles around it: {late(eastCin)}% of its records fall from August to December, against {late(d.golden.east)}% for all other chanterelle species in the same three regions.</B> The table gives each month&apos;s share of the year.</P>
        <Table head={['Month', 'Cinnabar chanterelle', 'Other chanterelles, East', 'Cinnabar records']}>
          {MONTHS.map((m, i) => ({ m, i })).filter(({ i }) => i >= 3 && i <= 10).map(({ m, i }) => (<Row key={m} mark={i === peak(eastCin)}><td className={td} style={strong}>{m}</td><td className={td}>{pc(eastCin[i], sum(eastCin))}%</td><td className={td}>{pc(d.golden.east[i], sum(d.golden.east))}%</td><td className={td}>{num(eastCin[i])}</td></Row>))}
        </Table>
        <P>State by state the pattern holds in {later} of {pairs.length} states that have at least 100 records of each:</P>
        <Table head={['State', 'Cinnabar: top month', 'Cinnabar: share from August on', 'Others: top month', 'Others: share from August on']}>
          {pairs.map((p) => (<Row key={p.name}><td className={td} style={strong}>{p.name}</td><td className={td}>{MONTHS[peak(p.c)]}</td><td className={td}>{late(p.c)}%</td><td className={td}>{MONTHS[peak(p.g)]}</td><td className={td}>{late(p.g)}%</td></Row>))}
        </Table>
        <P>&quot;Other chanterelles&quot; are all Cantharellus species except the red ones, {num(sum(d.golden.east))} records in the Northeast, Midwest and South. For the week-by-week picture of the whole group, see the <To slug="/chanterelle-season-map">chanterelle season map</To>. The late member of the family is the <To slug="/winter-chanterelle">winter chanterelle</To>.</P>
      </Section>
      <Section>
        <H2 id="size">How Big Is It, and What Does It Look Like?</H2>
        <P><B>It is smaller and more slender than other chanterelles: the cap is 1/4 to 1 1/2 inches wide, on a stalk 1/2 to 1 1/2 inches long and 1/4 to 1/2 inch thick.</B> Those are the figures of the <A href={MDC}>Missouri Department of Conservation</A>. <A href={WIKI}>Wikipedia</A> gives up to 2 3/4 inches for the largest caps.</P>
        <Bullets>
          <li><B>Color:</B> flamingo pink to red-orange, from the pigment canthaxanthin. It turns pinkish with age.</li>
          <li><B>Underside:</B> thick-edged ridges that fork, have cross-veins and run down the stalk. No true gills.</li>
          <li><B>Spore print:</B> pinkish cream.</li>
          <li><B>Where:</B> singly or in groups in moss, leaves and grass, on paths and under oaks. It lives with tree roots and prefers acidic soil.</li>
          <li><B>A pointer:</B> the Missouri guide calls it a sign that other chanterelles are around.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="lookalikes">What Looks Like a Cinnabar Chanterelle?</H2>
        <P><B>The jack-o&apos;-lantern is the one that matters: it is poisonous, and its eastern and southern species have {num(d.look.jack.us)} confirmed US records, {(d.look.jack.us / d.total).toFixed(1)} for every cinnabar chanterelle.</B> Three answers sort the candidates.</P>
        <WfCinnabarCheck counts={counts} start={ranked[0].name} />
        <Table head={['Look-alike', 'Status', 'How it differs', 'US records', 'Top month']}>
          {LOOK.map((x) => (<Row key={x.k}><td className={td} style={strong}><A href={x.u}>{x.name}</A></td><td className={td}><span style={{ fontWeight: 700, color: x.status === 'Poisonous' ? '#b42318' : '#8a5a00' }}>{x.status}</span></td><td className={td} style={{ minWidth: 220 }}>{x.tell}</td><td className={td}>{num(d.look[x.k].us)}</td><td className={td}>{MONTHS[peak(d.look[x.k].m)]}</td></Row>))}
        </Table>
        <P>Jack-o&apos;-lanterns peak in {MONTHS[peak(d.look.jack.m)]}, a month that still holds {pc(d.us[peak(d.look.jack.m)], d.total)}% of cinnabar records, so the two overlap. The Missouri guide says jack-o&apos;-lanterns cause mild to severe stomach upset. Our <A href="/omphalotus-illudens">jack-o&apos;-lantern guide</A> and the <To slug="/false-chanterelle-vs-chanterelle">false chanterelle checker</To> go through the larger orange species. Waxcap counts: {d.waxcaps.map(([n, c]) => `${n} ${num(c)}`).join(', ')}.</P>
      </Section>
      <Section>
        <H2 id="eat">Do People Eat Cinnabar Chanterelles?</H2>
        <P><B>Yes, it is eaten by experienced foragers and sold commercially in at least one state.</B> The <A href={MDC}>Missouri Department of Conservation</A> rates it a good edible that has little flavor but keeps its color when cooked. <A href={NC}>North Carolina</A> names Cantharellus cinnabarinus among the 16 wild mushrooms that approved identification experts may sell to food establishments.</P>
        <P>That is not a reason to eat a red mushroom from the woods. Small red and orange mushrooms of several kinds grow in the same woods, as the counts above show. Only an expert who has the mushroom in hand can confirm it. The <To slug="/wild-edible-mushrooms">wild edible mushroom finder</To> lists the source and look-alike for each kind, and our <A href="/cantharellus-cibarius">chanterelle guide</A> covers the golden ones.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Records:</B> research grade observations on <A href="https://www.inaturalist.org/taxa/143393">iNaturalist</A> by state and month, observed up to {longDate(d.fetched)} and read that day. Chanterelles and look-alikes come from the same pull.</li>
          <li><B>Size and features:</B> <A href={MDC}>Missouri Department of Conservation, cinnabar chanterelle</A> and <A href={WIKI}>Wikipedia, Cantharellus cinnabarinus</A>.</li>
          <li><B>Look-alikes:</B> <A href={JACK}>Missouri Department of Conservation, jack-o&apos;-lantern</A>, <A href={FALSE}>Wikipedia, Hygrophoropsis aurantiaca</A> and its waxcap articles.</li>
          <li><B>Sale list:</B> <A href={NC}>North Carolina Department of Health and Human Services</A>, position statement of May 12, 2017.</li>
          <li><B>Limits:</B> small red mushrooms are easy to photograph and easy to name, so this species is recorded more often than larger chanterelles that need a closer look. Counts are not abundance.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Red, small and ridged is a good start, not a verdict.</B> Send your photos through the <A href="/">free mushroom identifier</A> and show the mushroom to a local club before anyone eats it. If someone feels ill after a wild mushroom meal, call Poison Control at <A href="tel:18002221222">1-800-222-1222</A>.</P>
    </ToolShell>
  )
}

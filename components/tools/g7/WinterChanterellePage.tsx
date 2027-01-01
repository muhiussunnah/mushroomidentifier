import ToolShell from '@/components/tools/ToolShell'
import StateMap from '@/components/tools/StateMap'
import PrimeBanner from '@/components/blog/PrimeBanner'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { MONTHS, monthSpan } from '@/lib/state-mushrooms'
import { US_GEO, ABBR } from '@/lib/us-geo'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import raw from '@/lib/data/g7-yellowfoot.json'

type Sp = { latin: string; us: number[]; states: Record<string, number[]>; regions: Record<string, number[]> }
const d = raw as unknown as { fetched: string; species: Record<'tub' | 'ign' | 'lut', Sp>; goldenPacific: number[]; hedgehogPacific: number[]; look: Record<string, { us: number; m: number[]; states: Record<string, number> }> }
const TRAPPE = 'https://pubmed.ncbi.nlm.nih.gov/21148873/', WIKI = 'https://en.wikipedia.org/wiki/Craterellus_tubaeformis', WIGN = 'https://en.wikipedia.org/wiki/Craterellus_ignicolor', WLUT = 'https://en.wikipedia.org/wiki/Craterellus_lutescens', FALSE = 'https://en.wikipedia.org/wiki/Hygrophoropsis_aurantiaca', MT = 'https://dphhs.mt.gov/assets/publichealth/FCS/SanitarianResourcePage/GuidanceDocuments/MushroomGuide.pdf'
const num = (n: number) => n.toLocaleString('en-US')
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
const peak = (m: number[]) => m.indexOf(Math.max(...m))
const pc = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)
const part = (m: number[], idx: number[]) => idx.reduce((a, i) => a + m[i], 0)
const LATE = [9, 10, 11, 0], WINTER = [11, 0, 1]
const T = d.species.tub, I = d.species.ign, L = d.species.lut
const total = sum(T.us)
const geo = US_GEO.map((g) => ({ name: g.name, abbr: ABBR[g.name], d: g.d, cx: g.cx, cy: g.cy }))
const ranked = Object.entries(T.states).map(([name, m]) => ({ name, m, n: sum(m) })).sort((a, b) => b.n - a.n)
const regions = Object.entries(T.regions).map(([r, m]) => ({ r, m, n: sum(m) })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n)
const pac = T.regions.Pacific, ne = T.regions.Northeast
const west3 = ['Washington', 'Oregon', 'California'].map((n) => ranked.find((r) => r.name === n)).filter((r): r is { name: string; m: number[]; n: number } => !!r)
const info: Record<string, string> = Object.fromEntries(ranked.map((r) => [r.name, `Most in ${MONTHS[peak(r.m)]}. ${r.n >= 30 ? `${pc(part(r.m, LATE), r.n)}% of records fall from October to January.` : 'Too few records for a season.'} Flame chanterelle here: ${num(sum(I.states[r.name] ?? []))}.`]))
const layers = [{ id: 'all', label: 'Yellowfoot, all year', values: Object.fromEntries(ranked.map((r) => [r.name, r.n])), unit: 'records' },
  ...MONTHS.map((m, i) => ({ id: `m${i}`, label: `Yellowfoot in ${m}`, values: Object.fromEntries(ranked.map((r) => [r.name, r.m[i]])), unit: `records in ${m}` })),
  { id: 'ign', label: 'Flame chanterelle, all year', values: Object.fromEntries(Object.entries(I.states).map(([n, m]) => [n, sum(m)])), unit: 'records' }]
const SPECIES: { s: Sp; name: string; u: string; note: string }[] = [
  { s: T, name: 'Winter chanterelle (yellowfoot)', u: WIKI, note: 'Gray-brown cap, pale forked ridges, hollow yellow stem. West Coast and Northeast.' },
  { s: I, name: 'Flame chanterelle', u: WIGN, note: 'Pinkish or brownish-orange ridges, a cap that opens into a hole with age. In moss, summer to fall.' },
  { s: L, name: 'Yellow foot', u: WLUT, note: 'Brighter, with an almost smooth underside. Wet conifer woods.' },
]
const DESC = `Winter chanterelle (yellowfoot) range map from ${num(total)} confirmed US records: ${pc(part(pac, LATE), sum(pac))}% of Pacific finds fall from October to January. Season, habitat and look-alikes.`
const faq: Faq[] = [
  { q: 'When is winter chanterelle season?', a: `On the Pacific coast from October into February: November has ${pc(pac[10], sum(pac))}% of Pacific records, December ${pc(pac[11], sum(pac))}% and January ${pc(pac[0], sum(pac))}%. In the Northeast it is a fall mushroom that peaks in ${MONTHS[peak(ne)]}.` },
  { q: 'Where do winter chanterelles grow?', a: `${ranked.slice(0, 4).map((r) => `${r.name} (${num(r.n)})`).join(', ')} have the most confirmed records, and ${ranked.length} states have at least one. The Pacific states hold ${pc(sum(pac), total)}% of the total.` },
  { q: 'Is yellowfoot the same as winter chanterelle?', a: 'Yes, both names are used for Craterellus tubaeformis. Yellow foot is also the common name of the rarer Craterellus lutescens, and the eastern flame chanterelle, Craterellus ignicolor, looks similar. Funnel chanterelle and trumpet chanterelle are further names.' },
  { q: 'What do winter chanterelles grow on?', a: 'Mostly on well-rotted wood and moss in conifer forests. In a study of 64 forest plots in northwestern Oregon, 88% of the mushrooms grew on well-decayed logs and wood, and the species was tied to western hemlock.' },
  { q: 'Are winter chanterelles edible?', a: 'They are eaten by experienced foragers and sold commercially: Montana lists the trumpet chanterelle among the wild mushrooms that may be offered to consumers. Only an expert who has the mushroom in hand can confirm a find.' },
  { q: 'How do you tell a winter chanterelle from a golden chanterelle?', a: 'The winter chanterelle is smaller, with a cap of 1/2 to 1 1/2 inches, a gray-brown top and a thin hollow stem. Golden chanterelles are larger and yellow, and peak about a month earlier on the Pacific coast.' },
]
export const winterChanterelleMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function WinterChanterellePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: d.fetched, crumb: 'Winter Chanterelle', faq, dataset: { name: 'Winter chanterelle (Craterellus tubaeformis) and relatives: US records by state and month', description: DESC, variables: ['Records per state', 'Records per month', 'Share of records from October to January by region', 'Records of Craterellus ignicolor and C. lutescens'], keywords: ['winter chanterelle', 'yellowfoot mushroom', 'Craterellus tubaeformis'], creditTo: 'https://www.inaturalist.org/taxa/350511' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Winter Chanterelle" badges={['Range Map', `${num(total)} records`]} updated={shortDate(d.fetched)} schema={schema}>
      <P><B>The winter chanterelle, or yellowfoot (Craterellus tubaeformis), is a small brown-capped chanterelle with a hollow yellow stem, and on the Pacific coast it earns its name: {pc(part(pac, LATE), sum(pac))}% of records there fall from October to January.</B> In the Northeast the same name belongs to a mushroom of {MONTHS[peak(ne)]}. The map covers {num(total)} confirmed US records in {ranked.length} states.</P>
      <Section>
        <H2 id="map">Where Does the Winter Chanterelle Grow?</H2>
        <StateMap title="Winter chanterelle records by state and month" states={geo} start={ranked[0].name} layers={layers} info={{ '*': info }} />
      </Section>
      <Takeaways>
        <li><B>Top states:</B> {ranked.slice(0, 4).map((r) => `${r.name} (${num(r.n)})`).join(', ')}.</li>
        <li><B>Two ranges:</B> Pacific states {pc(sum(pac), total)}% of records, Northeast {pc(sum(ne), total)}%.</li>
        <li><B>Latest state:</B> {ranked[0].name} peaks in {MONTHS[peak(ranked[0].m)]}. {ranked.find((r) => r.name === 'Alaska') ? `Alaska peaks in ${MONTHS[peak((ranked.find((r) => r.name === 'Alaska') as { m: number[] }).m)]}.` : ''}</li>
        <li><B>Habitat:</B> 88% of mushrooms grew on well-decayed wood in an Oregon study.</li>
        <li><B>Relatives:</B> flame chanterelle {num(sum(I.us))} records, Craterellus lutescens {num(sum(L.us))}.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="winter">Is the Winter Chanterelle Really a Winter Mushroom?</H2>
        <P><B>In the West, yes. In the East, no.</B> December to February holds {pc(part(pac, WINTER), sum(pac))}% of Pacific records and {pc(part(ne, WINTER), sum(ne))}% of Northeast records. The table shows each region with records.</P>
        <Table head={['Region', 'Records', 'Top month', 'Share October to January', 'Share December to February']}>
          {regions.map((x) => (<Row key={x.r}><td className={td} style={strong}>{x.r}</td><td className={td}>{num(x.n)}</td><td className={td}>{MONTHS[peak(x.m)]}</td><td className={td}>{pc(part(x.m, LATE), x.n)}%</td><td className={td}>{pc(part(x.m, WINTER), x.n)}%</td></Row>))}
        </Table>
        <Table head={['State', 'Records', 'Top month', 'Main months', 'October to January']}>
          {ranked.filter((r) => r.n >= 30).map((r) => (<Row key={r.name}><td className={td} style={strong}>{r.name}</td><td className={td}>{num(r.n)}</td><td className={td}>{MONTHS[peak(r.m)]}</td><td className={td}>{monthSpan(r.m)}</td><td className={td}>{pc(part(r.m, LATE), r.n)}%</td></Row>))}
        </Table>
        <P>The season slides south along the coast: {west3.map((r) => `${r.name} peaks in ${MONTHS[peak(r.m)]}`).join(', ')}. States with fewer than 30 records: {ranked.filter((r) => r.n < 30).map((r) => `${r.name} (${r.n})`).join(', ')}.</P>
      </Section>
      <Section>
        <H2 id="late">How Much Later Is It Than the Golden Chanterelle?</H2>
        <P><B>About a month on the Pacific coast: golden chanterelles peak there in {MONTHS[peak(d.goldenPacific)]}, the winter chanterelle in {MONTHS[peak(pac)]}.</B> From December to February the winter chanterelle has {pc(part(pac, WINTER), sum(pac))}% of its records and the golden ones {pc(part(d.goldenPacific, WINTER), sum(d.goldenPacific))}%.</P>
        <Table head={['Month', 'Winter chanterelle, Pacific', 'Golden chanterelles, Pacific', 'Hedgehogs, Pacific']}>
          {[7, 8, 9, 10, 11, 0, 1, 2].map((i) => (<Row key={i} mark={i === peak(pac)}><td className={td} style={strong}>{MONTHS[i]}</td><td className={td}>{pc(pac[i], sum(pac))}%</td><td className={td}>{pc(d.goldenPacific[i], sum(d.goldenPacific))}%</td><td className={td}>{pc(d.hedgehogPacific[i], sum(d.hedgehogPacific))}%</td></Row>))}
        </Table>
        <P>Each column is the share of that mushroom&apos;s own Pacific records: {num(sum(pac))} winter chanterelles, {num(sum(d.goldenPacific))} golden chanterelles of all Cantharellus species, {num(sum(d.hedgehogPacific))} hedgehogs. Hedgehogs are in the table because the Oregon study below found them to be a good indicator of winter chanterelles. They peak in {MONTHS[peak(d.hedgehogPacific)]}. The <To slug="/chanterelle-season-map">chanterelle season map</To> follows the golden ones week by week.</P>
      </Section>
      <Section>
        <H2 id="species">Which Mushrooms Are Called Yellowfoot?</H2>
        <P><B>Two Craterellus species are called yellowfoot, and a third, the flame chanterelle, was filed under the same Latin name until 1975.</B> The western winter chanterelle may be a species of its own: genetic differences between western, eastern and European populations were already noted in 2004.</P>
        <Table head={['Mushroom', 'US records', 'States', 'Top month', 'Most records in', 'How to know it']}>
          {SPECIES.map((x) => { const st = Object.entries(x.s.states).sort((a, b) => sum(b[1]) - sum(a[1])); return (<Row key={x.s.latin}><td className={td} style={{ minWidth: 130 }}><span style={strong}><A href={x.u}>{x.name}</A></span><span className="block text-xs italic">{x.s.latin}</span></td><td className={td}>{num(sum(x.s.us))}</td><td className={td}>{st.length}</td><td className={td}>{MONTHS[peak(x.s.us)]}</td><td className={td}>{st.slice(0, 2).map(([n]) => n).join(', ')}</td><td className={td} style={{ minWidth: 200 }}>{x.note}</td></Row>) })}
        </Table>
      </Section>
      <Section>
        <H2 id="habitat">Where Does It Grow in the Woods?</H2>
        <P><B>On rotten wood and moss under conifers. In an Oregon study, 88% of winter chanterelles grew on well-decayed logs and wood, although such wood covered only 3 to 26% of the ground.</B> <A href={TRAPPE}>Trappe (2004)</A> surveyed 64 plots in the Coast and Cascade Ranges of northwestern Oregon.</P>
        <Bullets>
          <li><B>Tree partner:</B> its presence was highly correlated with western hemlock. It can also pair with Douglas fir and Sitka spruce, but was rare in stands without hemlock.</li>
          <li><B>Old wood matters most in young forest:</B> the volume of well-decayed wood was most important in stands under 100 years old.</li>
          <li><B>Not important:</B> slope, elevation and the direction a slope faces.</li>
          <li><B>Indicator:</B> hedgehog mushrooms in a stand were a good sign of winter chanterelles.</li>
          <li><B>Elsewhere:</B> <A href={WIKI}>Wikipedia</A> describes it on moss or rotten wood, in North America mostly in conifer bogs, and growing in large groups.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="lookalikes">What Does It Look Like, and What Gets Confused With It?</H2>
        <P><B>A cap of 1/2 to 1 1/2 inches, gray-brown and funnel-shaped, over pale, shallow, forked ridges and a hollow yellow stem 1 to 4 1/2 inches tall.</B> The spore print is light orange-pink. The sources we read name no poisonous look-alike, which is not the same as none existing.</P>
        <Table head={['Confused with', 'How it differs', 'US records']}>
          <Row><td className={td} style={strong}>Golden chanterelles</td><td className={td}>Larger and yellow, with a weaker but fruitier taste. On the Pacific coast: Cantharellus californicus and the Pacific golden chanterelle.</td><td className={td}>{num(sum(d.goldenPacific))} in the Pacific states</td></Row>
          <Row><td className={td} style={strong}><A href={WLUT}>Craterellus lutescens</A></td><td className={td}>Brighter stem and underside, almost no ridges, very wet places.</td><td className={td}>{num(sum(L.us))}</td></Row>
          <Row><td className={td} style={strong}><A href={WIGN}>Flame chanterelle</A></td><td className={td}>Eastern, more orange, out in summer.</td><td className={td}>{num(sum(I.us))}</td></Row>
        </Table>
        <P>Check every mushroom in a patch, not one: shallow forked ridges instead of thin gills, and a hollow stem. The orange <A href={FALSE}>false chanterelle</A>, which has thin crowded gills, has {num(d.look.false.us)} US records and peaks in {MONTHS[peak(d.look.false.m)]}. For the red member of the family, see the <To slug="/cinnabar-chanterelle">cinnabar chanterelle</To>.</P>
      </Section>
      <Section>
        <H2 id="eat">Do People Eat Winter Chanterelles?</H2>
        <P><B>Yes. It is eaten by experienced foragers and sold commercially.</B> <A href={MT}>Montana&apos;s health department</A> lists the trumpet chanterelle, Craterellus tubaeformis, among 13 kinds of wild mushrooms that licensed sellers may offer. <A href={WIKI}>Wikipedia</A> calls it an excellent edible for frying and soups.</P>
        <P>A name on a sale list says nothing about the mushroom in your basket. Only an expert who has it in hand can confirm it. The <To slug="/wild-edible-mushrooms">wild edible mushroom finder</To> shows what else is recorded in your state in the cold months, and our guide to <A href="/winter-mushrooms">winter mushrooms</A> covers the season.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Records:</B> research grade observations on <A href="https://www.inaturalist.org/taxa/350511">iNaturalist</A>, named to species, by state and month, observed up to {longDate(d.fetched)} and read that day.</li>
          <li><B>Habitat:</B> <A href={TRAPPE}>Trappe MJ, Mycologia 96(3), 2004</A>, abstract. One region, northwestern Oregon.</li>
          <li><B>Features:</B> Wikipedia articles on <A href={WIKI}>Craterellus tubaeformis</A>, <A href={WIGN}>C. ignicolor</A>, <A href={WLUT}>C. lutescens</A> and <A href={FALSE}>Hygrophoropsis aurantiaca</A>.</li>
          <li><B>Sale list:</B> <A href={MT}>Montana Department of Public Health and Human Services</A>, guidance of March 3, 2017.</li>
          <li><B>Limits:</B> photos are named by volunteers, and western and eastern records may turn out to be different species. Counts follow people, so a month with few records can also be a month with few observers.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Found a patch? Photograph the cap, the underside and a cut stem.</B> The <A href="/">free mushroom identifier</A> gives a first opinion, and a local mycological club gives the one that counts. If someone feels ill after eating a wild mushroom, call Poison Control at <A href="tel:18002221222">1-800-222-1222</A>.</P>
    </ToolShell>
  )
}

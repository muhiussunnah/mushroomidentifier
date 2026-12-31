import ToolShell from '@/components/tools/ToolShell'
import StateMap from '@/components/tools/StateMap'
import PrimeBanner from '@/components/blog/PrimeBanner'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import To from '@/components/tools/g5/To'
import raw from '@/lib/data/g6-truffles.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong } from '@/components/tools/ui'
import { US_GEO, ABBR } from '@/lib/us-geo'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type C = [string, number]
type St = { w: number; o: number; sp: C[]; t: C[]; m: number[]; c: C[] }
const d = raw as unknown as { fetched: string; total: number; wild: number; orchard: number; noState: number; species: number; specimens: number; trees: C[]; withTree: number; months: number[]; st: Record<string, St>; sp: { s: string; n: number; o: boolean; st: C[]; t: C[]; m: number[] }[] }
const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const num = (n: number) => n.toLocaleString('en-US')
const best = (m: number[]) => (m.some(Boolean) ? M[m.indexOf(Math.max(...m))] : 'no month noted')
const states = US_GEO.map((g) => ({ name: g.name, abbr: ABBR[g.name], d: g.d, cx: g.cx, cy: g.cy }))
const ranked = Object.entries(d.st).sort((a, b) => b[1].w - a[1].w)
const none = states.filter((s) => !d.st[s.name]).map((s) => s.name)
const list = (c: C[]) => c.map(([a, b]) => `${a} (${b})`).join(', ')
const info = Object.fromEntries(states.map((s) => { const x = d.st[s.name]; return [s.name, x ? `${x.w} wild record${x.w === 1 ? '' : 's'}${x.o ? ` and ${x.o} of orchard species` : ''}. Species named most: ${x.sp.length ? list(x.sp) : 'not named'}. Trees on the labels: ${x.t.length ? list(x.t) : 'none given'}. Most finds in ${best(x.m)}.` : 'No truffle specimen with this state on its label. Few people dig for them here, so this is a gap in the records and not proof that none grow.'] }))
const CULINARY: Record<string, string> = { 'Tuber oregonense': 'Oregon winter white truffle', 'Tuber gibbosum': 'Oregon spring white truffle', 'Tuber lyonii': 'Pecan truffle', 'Tuber canaliculatum': 'Appalachian or Michigan truffle', 'Tuber melanosporum': 'Black winter (Périgord) truffle', 'Tuber brumale': 'Brumale, an orchard contaminant', 'Tuber aestivum': 'Burgundy or summer truffle' }
const OSU = 'https://extension.oregonstate.edu/catalog/em-9369-oregon-native-edible-truffles'
const pick = (s: string) => d.sp.find((x) => x.s === s)!
const DESC = `Where truffles grow in the US, mapped from ${num(d.total)} museum specimens and field records. Pick a state for its species, host trees and best month. Oregon leads.`
const oakPct = Math.round((d.trees[0][1] / d.withTree) * 100)
const FAQ = [
  { q: 'Where do truffles grow in the United States?', a: `Native truffles have been collected in ${ranked.length} states. Oregon has the most records with ${ranked[0][1].w}, then ${ranked[1][0]} with ${ranked[1][1].w} and ${ranked[2][0]} with ${ranked[2][1].w}. The kinds cooks want come mainly from the Pacific Northwest, plus the pecan truffle of the South.` },
  { q: 'What trees do truffles grow under?', a: `Oak is named most on US labels, on ${d.trees[0][1]} of ${d.withTree} records that name a tree. Pine, Douglas fir and hickory or pecan follow. Oregon white truffles grow with Douglas fir.` },
  { q: 'How deep do truffles grow?', a: 'Most sit in the top few inches of soil, close to the fine roots of the host tree. Some push up far enough to crack the surface or show through the leaf litter.' },
  { q: 'Are wild truffles in the US poisonous?', a: 'Oregon State University says none of the native truffles of Oregon are poisonous, although only a few are worth eating. The real risk is a mix-up: young amanitas and earthballs are also round and can sit half buried. Cut every find in half.' },
  { q: 'Can I find truffles without a dog?', a: 'People do, by looking for small pits that squirrels and voles have dug. Without a dog you mostly find unripe truffles with little scent. Raking the ground harms the roots, so many landowners do not allow it.' },
]
export const truffleMapMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function TruffleMapPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: d.fetched, crumb: 'Where Truffles Grow', faq: FAQ, dataset: { name: 'Truffle records in the United States by state, species and host tree', description: DESC, variables: ['Records per state', 'Host tree on the label', 'Month of collection', 'Species'], keywords: ['where do truffles grow', 'truffle map united states', 'native truffles by state'], creditTo: 'https://www.gbif.org/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Where Truffles Grow" badges={['US Map', `${num(d.total)} records`]} updated={shortDate(d.fetched)} schema={schema}>
      <P><B>Truffles grow underground on the roots of living trees, mostly oak, pine, Douglas fir, hickory and pecan.</B> In the US, Oregon has by far the most records. We mapped {num(d.total)} specimens and field records of true truffles, the genus Tuber, and read the tree and month from their labels.</P>
      <Takeaways>
        <li><B>Top states:</B> {ranked.slice(0, 5).map(([s, x]) => `${s} (${x.w})`).join(', ')}.</li>
        <li><B>Top tree:</B> oak, on {oakPct}% of the labels that name one.</li>
        <li><B>Best known natives:</B> Oregon white truffles in the Northwest and the pecan truffle in the South.</li>
        <li><B>Orchard truffles:</B> {d.orchard} records are European species that came in on planted trees.</li>
      </Takeaways>
      <Section>
        <H2 id="map">US Truffle Map</H2>
        <StateMap title="Truffle records by state" states={states} start="Oregon" info={{ '*': info }} layers={[
          { id: 'wild', label: 'Wild truffles', unit: 'records', values: Object.fromEntries(states.map((s) => [s.name, d.st[s.name]?.w ?? 0])) },
          { id: 'orchard', label: 'Orchard species', unit: 'records', values: Object.fromEntries(states.map((s) => [s.name, d.st[s.name]?.o ?? 0])) }]} />
        <P>A dark state is often a state with a truffle scientist. Oregon and Michigan have long running collections, so read the map as proof of where truffles do grow, not as proof of where they do not. {none.length ? `${none.slice(0, 3).join(', ')} and ${none.length - 3} other states have no labeled record at all.` : ''}</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="trees">Which Trees Do Truffles Grow Under?</H2>
        <P>These are the trees that collectors wrote on the label, for {d.withTree} wild records. A label can name more than one tree.</P>
        <Table head={['Tree', 'Records', 'Share']}>
          {d.trees.slice(0, 10).map(([t, n]) => (<Row key={t}><td className={td}><span style={strong}>{t}</span></td><td className={td}>{n}</td><td className={td}><span className="flex items-center gap-2"><span aria-hidden="true" style={{ display: 'inline-block', height: 8, width: `${(n / d.trees[0][1]) * 120}px`, background: 'var(--accent)' }} />{Math.round((n / d.withTree) * 100)}%</span></td></Row>))}
        </Table>
        <P>The tree feeds the fungus and gets water and minerals back. That is why truffles stop when the tree dies or the roots are torn up. They do not grow on wood, in compost or in a kit.</P>
        <div className="not-prose"><IdentifyBanner /></div>
      </Section>
      <Section>
        <H2 id="kinds">Truffle Species Found in the US</H2>
        <P>At least {d.species} species are on the labels, and most are small and bland. The rows marked as orchard are European kinds that people planted.</P>
        <Table head={['Species', 'Records', 'States', 'Trees', 'Most finds']}>
          {d.sp.filter((x) => x.n >= 20 || CULINARY[x.s]).map((x) => (<Row key={x.s} mark={!!CULINARY[x.s]}><td className={td}><span style={strong}>{CULINARY[x.s] ?? x.s.replace('Tuber ', 'Tuber ')}</span>{CULINARY[x.s] && <span className="block text-xs italic">{x.s}</span>}{x.o && <span className="block text-xs font-bold">Orchard species</span>}</td><td className={td}>{x.n}</td><td className={td}>{x.st.map(([s]) => s).join(', ') || 'Not on the label'}</td><td className={td}>{x.t.map(([s]) => s).join(', ') || 'Not on the label'}</td><td className={td}>{best(x.m)}</td></Row>))}
        </Table>
        <P>Oregon State University counts four native Oregon truffles as gourmet: the winter white, the spring white, the Oregon black and the Oregon brown. The last two belong to other genera, so they are not in this count.</P>
      </Section>
      <Section>
        <H2 id="regions">Pacific Northwest, South and East</H2>
        <Bullets>
          <li><B>Pacific Northwest:</B> winter whites peak in {best(pick('Tuber oregonense').m)} on the labels and spring whites in {best(pick('Tuber gibbosum').m)}. Both live with Douglas fir west of the Cascades.</li>
          <li><B>South:</B> the pecan truffle turns up in orchards from {pick('Tuber lyonii').st.map(([s]) => s).join(', ')} and beyond, most often in {best(pick('Tuber lyonii').m)}.</li>
          <li><B>East and Great Lakes:</B> Tuber canaliculatum is the one cooks ask for. Its labels point to {pick('Tuber canaliculatum').t.map(([s]) => s.toLowerCase()).join(', ')} and to {best(pick('Tuber canaliculatum').m)}.</li>
          <li><B>Orchards:</B> black winter truffles have fruited on farms in Kentucky, California and North Carolina, where a <A href="https://par.nsf.gov/biblio/10486749">soil study</A> compared 93 orchard trees. They need alkaline soil. A project in Missouri aimed for a pH of 7.5 to 7.9.</li>
        </Bullets>
        <P>For dates by species, see the <To slug="/truffle-season">truffle season calendar</To>. For what they cost, see <A href="/truffle-price">truffle prices</A>.</P>
      </Section>
      <Section>
        <H2 id="check">True Truffle or Something Else?</H2>
        <P>Cut it in half. A true truffle is firm and marbled with pale veins. A false truffle is often spongy or pulpy inside, and an earthball turns purple black with a rough skin. If you see the outline of a tiny mushroom with a cap and gills, stop: it is an unopened mushroom and may be a deadly amanita.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Records:</B> {num(d.specimens)} museum specimens and {d.total - d.specimens} field observations of Tuber in the United States from the <A href="https://www.gbif.org/species/8282501">Global Biodiversity Information Facility</A>, read on {longDate(d.fetched)}.</li>
          <li><B>Missing states:</B> {d.noState} wild records give no state, so they count for trees and months but not on the map.</li>
          <li><B>Trees:</B> we searched the label text for tree names. A tree that stands nearby is not always the host.</li>
          <li><B>Eating quality:</B> <A href={OSU}>Oregon State University Extension</A>. Orchard soil: a <A href="https://projects.sare.org/sare_project/FNC10-834/">SARE farmer project in Missouri</A>.</li>
          <li><B>Permits:</B> we did not check local rules. Digging is banned in many parks, so ask the land manager first.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={FAQ} /></Section>
    </ToolShell>
  )
}

import ToolShell from '@/components/tools/ToolShell'
import StateMap from '@/components/tools/StateMap'
import PrimeBanner from '@/components/blog/PrimeBanner'
import raw from '@/lib/data/g5-symbols.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { US_GEO, ABBR } from '@/lib/us-geo'
import { MONTHS } from '@/lib/state-mushrooms'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type Off = { s: string; c: string; n: string; y: number; law: string | null; u: string; f: number; us: number; m: number[]; id: number }
const data = raw as unknown as { checked: string; official: Off[]; own: { s: string; top: [string, string, number]; sig: [string, string, number, number] | null }[] }
const checked = longDate(data.checked); const num = (n: number) => n.toLocaleString('en-US')
const off = [...data.official].sort((a, b) => a.y - b.y || a.s.localeCompare(b.s)); const N = off.length
const share = (x: Off) => Math.round((x.f / x.us) * 100)
const WORDS: Record<number, string> = { 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight' }
const best = (x: Off) => MONTHS[x.m.indexOf(Math.max(...x.m))]
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)
const GUIDE: Record<string, string> = { Minnesota: '/morchella-esculenta', Utah: '/boletus-edulis', Illinois: '/puffball-mushroom', Vermont: '/hericium-erinaceus-lions-mane-mushroom' }
const PENDING: { s: string; c: string; t: string; u: string }[] = [
  { s: 'Oklahoma', c: 'Morel', t: 'House Bill 3263 passed the House 78 to 11 in March 2026. The state wildlife department lists it as waiting for the full Senate. A local fungi club reported that it became law in May 2026, but we could not confirm that at an official source.', u: 'https://www.wildlifedepartment.com/about/legislation' },
  { s: 'Pennsylvania', c: 'Hemlock varnish shelf', t: 'A lawmaker announced the idea in March 2025. We found no bill number or vote.', u: 'https://www.yahoo.com/news/pennsylvania-could-getting-official-state-111400392.html' },
  { s: 'New York', c: "Peck's milk cap", t: 'Bills were introduced in several sessions between 2020 and 2023. We found no law.', u: 'https://newyorkmyc.org/news/bills-for-state-fungus-lactarius-peckii/' },
  { s: 'Washington', c: 'Pine mushroom (western matsutake)', t: 'House Bill 2365 proposed it in 2018. We found no law.', u: 'https://lawfilesext.leg.wa.gov/Biennium/2017-18/Htm/Bills/House%20Bills/2365-S.htm' },
  { s: 'Massachusetts', c: 'Giant puffball', t: 'Senate bill S.2060 was introduced in the 2021 to 2022 session. We found no law.', u: 'https://en.wikipedia.org/wiki/List_of_U.S._state_mushrooms' },
]
const states = US_GEO.map((g) => ({ name: g.name, abbr: ABBR[g.name], d: g.d, cx: g.cx, cy: g.cy }))
const val = (s: string) => (off.some((x) => x.s === s) ? 2 : PENDING.some((x) => x.s === s) ? 1 : 0)
const info = Object.fromEntries(states.map(({ name: s }) => {
  const o = off.find((x) => x.s === s); if (o) return [s, `Official state mushroom: ${o.c} (${o.n}), since ${o.y}. ${num(o.f)} confirmed finds in ${s}, most in ${best(o)}.`]
  const p = PENDING.find((x) => x.s === s); if (p) return [s, `Proposed: ${p.c}. ${p.t}`]
  const w = data.own.find((x) => x.s === s); return [s, `No official state mushroom that we could find.${w ? ` The mushroom people record most here is ${w.top[0] || w.top[1]} (${w.top[1]}).` : ''}`]
}))
const get = (s: string) => off.find((x) => x.s === s) as Off
const tx = get('Texas'); const ca = get('California'); const co = get('Colorado')
const DESC = `State mushrooms of the United States: all ${N} official ones on a map, with the year, the law, how many have been found in the state and the best month to see each. Checked ${checked}.`
const faq: Faq[] = [
  { q: 'How many states have a state mushroom?', a: `At least ${N} that we could confirm by ${checked}: ${off.map((x) => x.s).join(', ')}. Oklahoma may be one more. Reports disagree on whether its 2026 bill became law.` },
  { q: 'Which state was first to have a state mushroom?', a: 'Minnesota. Its law naming the morel dates from 1984. Oregon followed in 1999, and no other state joined them until Texas in 2021.' },
  { q: 'What is the state mushroom of Texas?', a: `The Texas star (${tx.n}), a brown pod that splits open into a star with a hiss. Lawmakers named it in 2021. Every one of the ${num(tx.us)} confirmed US records on iNaturalist is in Texas.` },
  { q: 'What is the state mushroom of California?', a: `The California golden chanterelle (${ca.n}), named by Assembly Bill 261 in 2023. It grows with live oaks and is found mostly from November to March.` },
  { q: 'What is the state mushroom of Missouri?', a: `The smooth chanterelle (${get('Missouri').n}). Senate Bill 1544 was signed in July 2026 and took effect on August 28, 2026. Many lists still show it as only proposed.` },
  { q: 'What is the state mushroom of Colorado?', a: `The emperor mushroom (${co.n}), since 2025. It is a large almond-scented Agaricus of high spruce forests, and only ${co.us} records are confirmed on iNaturalist so far.` },
  { q: 'Does a state mushroom have legal protection?', a: 'The designations we read only name a symbol. Picking rules come from whoever manages the land, so check with the park or forest first.' },
]
export const stateSymbolsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function StateSymbolsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: data.checked, crumb: 'State Mushrooms', faq, dataset: { name: 'Official state mushrooms of the United States', description: DESC, variables: ['State', 'Mushroom', 'Species', 'Year', 'Law', 'Confirmed finds in the state'], keywords: ['state mushrooms', 'official state mushroom', 'state symbols'], creditTo: 'https://www.inaturalist.org/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="State Mushrooms" badges={['Interactive Map', `${N} official`]} updated={shortDate(data.checked)} schema={schema}>
      <P><B>{N} US states have an official state mushroom that we could confirm: {off.map((x) => x.s).join(', ')}.</B> {WORDS[off.filter((x) => x.y >= 2023).length] ?? off.filter((x) => x.y >= 2023).length} of them joined between 2023 and 2026, so older lists are out of date. Tap a state to see its mushroom, or the one people find there most.</P>
      <StateMap title="Which states have a state mushroom?" states={states} start="Texas" info={{ '*': info }} layers={[{ id: 'status', label: 'Status', unit: '', values: Object.fromEntries(states.map((s) => [s.name, val(s.name)])) }]} cats={[{ v: 2, label: 'Official', color: '#7fb77e' }, { v: 1, label: 'Proposed or not confirmed', color: '#f3dc9b' }, { v: 0, label: 'None found', color: '#f7f8f7' }]} />
      <Takeaways>
        <li><B>First:</B> Minnesota, the morel, in 1984.</li>
        <li><B>Newest:</B> Missouri, the smooth chanterelle, in effect since August 28, 2026.</li>
        <li><B>Most local:</B> the Texas star. All {num(tx.us)} confirmed US finds are in Texas.</li>
        <li><B>Hardest to find:</B> Colorado&apos;s emperor, with {co.us} confirmed records.</li>
      </Takeaways>
      <Section>
        <H2 id="list">List of Official State Mushrooms</H2>
        <P><B>In the order the states chose them.</B> The last two columns are our own count from confirmed iNaturalist records.</P>
        <Table head={['State', 'Mushroom', 'Year', 'Law', 'Found in the state', 'Best month']}>{off.map((x) => (<Row key={x.s}><td className={td} style={strong}>{x.s}</td><td className={td}><span style={strong}>{GUIDE[x.s] && x.s !== 'Vermont' ? <A href={GUIDE[x.s]}>{x.c}</A> : x.c}</span><span className="block text-xs italic">{x.n}</span></td><td className={td}>{x.y}</td><td className={td}><A href={x.u}>{x.law ?? 'State record'}</A></td><td className={td}>{num(x.f)} ({share(x)}% of US finds)</td><td className={td}>{best(x)}</td></Row>))}</Table>
        <P>Minnesota&apos;s row counts every true morel. The law names <i>Morchella esculenta</i>, but scientists now keep that name for a European species, and American yellow morels go by <i>Morchella americana</i>.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="proposed">States Still Trying</H2>
        <Table head={['State', 'Mushroom', 'What happened']}>{PENDING.map((x) => (<Row key={x.s}><td className={td} style={strong}>{x.s}</td><td className={td}>{x.c}</td><td className={td}>{x.t} <A href={x.u}>Source</A></td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="should">What Should the Other States Pick?</H2>
        <P><B>Here is what the records say.</B> The first column is the mushroom people photograph most in that state. The second is more interesting: a species that turns up there far more often than in the country as a whole. Those make better symbols.</P>
        <Table head={['State', 'Recorded most', 'More typical of this state', 'How much more']}>{data.own.map((x) => (<Row key={x.s}><td className={td} style={strong}>{x.s}</td><td className={td}>{cap(x.top[0] || x.top[1])} <span className="text-xs">({num(x.top[2])})</span></td><td className={td}>{x.sig ? <>{cap(x.sig[0])}<span className="block text-xs italic">{x.sig[1]}</span></> : 'None stands out'}</td><td className={td}>{x.sig ? `${x.sig[3]} times the US rate` : ''}</td></Row>))}</Table>
        <P>The most typical one is chosen from species with a common name, and known poisonous ones are skipped. It is not a list of edible mushrooms.</P>
      </Section>
      <Section>
        <H2 id="find">Can You Find Your State Mushroom?</H2>
        <Bullets>
          <li><B>Easy:</B> the giant puffball in Illinois and the golden chanterelles in Oregon and California. They are big and bright.</li>
          <li><B>Need timing:</B> morels in Minnesota, almost all of them in {best(get('Minnesota'))}. Utah&apos;s porcini comes with the late summer rains.</li>
          <li><B>Look on dead wood:</B> Vermont&apos;s bear&apos;s head tooth hangs from logs and trunks like a white icicle. It is a cousin of <A href="/hericium-erinaceus-lions-mane-mushroom">lion&apos;s mane</A>.</li>
          <li><B>Look at stumps:</B> the Texas star grows on the buried roots of dead cedar elms, in fall and winter.</li>
          <li><B>Blue milk:</B> Kentucky&apos;s indigo milk cap bleeds dark blue when you cut it.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="method">How Did We Check?</H2>
        <Bullets>
          <li><B>Laws:</B> state sites where they opened, on {checked}. For Kentucky and Missouri we used bill trackers, for Utah and Illinois news reports, and for California the State Parks Foundation.</li>
          <li><B>Finds:</B> research grade records on <A href="https://www.inaturalist.org/taxa/355435">iNaturalist</A>. They follow where people walk and take photos, not how many mushrooms there are.</li>
          <li><B>Not found is not proof.</B> A bill can pass quietly. If your state is missing, its legislature&apos;s site has the final word.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">Final Safety Reminder</H2><P>Several state mushrooms are eaten, and each one has look-alikes that can make you ill. Being a state symbol does not make a mushroom in your hand safe. Check it with the <A href="/">free mushroom identifier</A> and a local expert first.</P></Section>
    </ToolShell>
  )
}

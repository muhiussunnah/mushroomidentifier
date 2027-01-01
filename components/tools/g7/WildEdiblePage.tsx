import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import WfEdibleFinder, { type WfGroup } from '@/components/tools/g7/WfEdibleFinder'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { monthSpan, MONTHS } from '@/lib/state-mushrooms'
import { TOOL_TITLES, TOOL_PAGES, liveToolTitle } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import raw from '@/lib/data/g7-wild-edible.json'

type Src = { l: string; u: string }
type Group = { k: string; name: string; latin: string; status: string; by: Src[]; say: string; look: string; level: string; lookBy: Src; link: string; us: number[]; total: number; species: number; top: [string, number][]; states: number }
const d = raw as unknown as { fetched: string; usTotal: number; stateSum: number; groups: Group[]; states: Record<string, Record<string, number[]>>; regions: Record<string, { total: number; top: [string, number][]; lift: [string, number][]; months: number[] }> }
const num = (n: number) => n.toLocaleString('en-US')
const G = d.groups
const byKey = Object.fromEntries(G.map((g) => [g.k, g]))
const short = (s: string) => s.replace(/^Missouri Dept\. of Conservation, .*/, 'Missouri Dept. of Conservation').replace(/^North Carolina DHHS.*/, 'North Carolina DHHS').replace(/^Montana DPHHS.*/, 'Montana DPHHS').replace(/^North American Mycological Association.*/, 'NAMA').replace(/^Wikipedia.*/, 'Wikipedia')
const cite = (s: string) => (s.startsWith('Missouri') ? s.replace('Missouri Dept. of Conservation, ', 'Missouri guide: ') : short(s))
const isTool = new Set(TOOL_PAGES.map((t) => t.slug))
const href = (p: string) => (!p ? '' : isTool.has(p) ? (liveToolTitle(p) ? p : '') : p)
const peak = (m: number[]) => m.indexOf(Math.max(...m))
const inSeason = MONTHS.map((_, i) => G.filter((g) => g.us[i] >= Math.max(...g.us) / 2).length)
const perMonth = MONTHS.map((_, i) => G.reduce((a, g) => a + g.us[i], 0))
const bestKinds = peak(inSeason), bestRecords = peak(perMonth), quiet = perMonth.indexOf(Math.min(...perMonth))
const tied = MONTHS.filter((_, i) => inSeason[i] === inSeason[bestKinds])
const onSale = G.filter((g) => g.by.some((s) => /^(North Carolina|Montana)/.test(s.l))).length
const deadly = G.filter((g) => g.level === 'Deadly'), poison = G.filter((g) => g.level === 'Poisonous'), none = G.filter((g) => g.level === 'None named')
const stateTotals = Object.entries(d.states).map(([n, g]) => ({ n, t: Object.values(g).reduce((a, m) => a + m.reduce((x, y) => x + y, 0), 0) })).sort((a, b) => b.t - a.t)
const sources = Array.from(new Map(G.flatMap((g) => [...g.by, g.lookBy]).map((s) => [s.u, s])).values())
const mdc = sources.filter((s) => s.l.startsWith('Missouri')), other = sources.filter((s) => !s.l.startsWith('Missouri'))
const NC = other.find((s) => s.l.startsWith('North Carolina')) as Src, MT = other.find((s) => s.l.startsWith('Montana')) as Src
const MDCV = 'https://mdc.mo.gov/discover-nature/field-guide/velvet-foot', MDCF = 'https://mdc.mo.gov/discover-nature/field-guide/frosts-bolete', MDCG = 'https://mdc.mo.gov/discover-nature/field-guide/big-red-false-morel', MDCR = 'https://mdc.mo.gov/discover-nature/field-guide/fairy-ring-mushroom', MDCA = 'https://mdc.mo.gov/discover-nature/field-guide/destroying-angel'
const DESC = `Pick a state and a month to see which of ${G.length} wild edible mushrooms are recorded there, from ${num(d.usTotal)} confirmed US records, each with its worst look-alike.`
const faq: Faq[] = [
  { q: 'What are the most common wild edible mushrooms in the United States?', a: `By confirmed iNaturalist records, ${G.slice(0, 5).map((g) => `${g.name.toLowerCase()} (${num(g.total)})`).join(', ')}. Records follow what people notice and can name from a photo, so big, bright mushrooms on trees rank higher than small ones in leaf litter.` },
  { q: 'What month is best for wild edible mushrooms?', a: `${tied.join(' and ')}. In ${tied.length > 1 ? 'each of those months' : 'that month'} ${inSeason[bestKinds]} of the ${G.length} kinds on our list are in their main season across the country, and ${MONTHS[bestRecords]} has the most records, ${num(perMonth[bestRecords])}. ${MONTHS[quiet]} is the quietest month with ${num(perMonth[quiet])}.` },
  { q: 'Which wild edible mushrooms have deadly look-alikes?', a: `On our list: ${deadly.map((g) => g.name.toLowerCase()).join(', ')}. False morels, the deadly galerina and young destroying angels are the ones the Missouri Department of Conservation warns about for these.` },
  { q: 'Which wild edible mushroom is the easiest to identify?', a: `No wild mushroom is foolproof. For ${none.length} of the ${G.length} kinds here, the source we read names no poisonous look-alike, for example ${none.slice(0, 4).map((g) => g.name.toLowerCase()).join(', ')}. That still leaves mix-ups the source did not list, and reactions that differ from person to person.` },
  { q: 'Can I eat a mushroom because the finder lists it for my state?', a: 'No. The finder shows which species people have photographed in your state in that month. It cannot see your mushroom. Have a local expert confirm it in hand, and call Poison Control at 1-800-222-1222 if someone feels ill after eating a wild mushroom.' },
  { q: 'Why do morels rank so low in the list?', a: `Morels have ${num(byKey.morel.total)} confirmed records across ${byKey.morel.species} named species. Morel photos are often named only as far as the genus, and those do not reach the confirmed, species-level records we count. The finder therefore undercounts morels more than most others.` },
  { q: 'Which wild mushrooms may be sold to restaurants?', a: `It depends on the state. North Carolina approves 16 kinds when an approved mushroom identification expert has checked them, and Montana lists 13. ${onSale} of the ${G.length} kinds in this finder are on one or both lists. Other states have their own rules.` },
]
export const wildEdibleMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function WildEdiblePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: d.fetched, crumb: 'Wild Edible Mushrooms', faq, dataset: { name: 'Wild edible mushrooms recorded in the United States by state and month', description: DESC, variables: ['Records per state and month', 'Source that treats it as edible', 'Most dangerous look-alike named', 'Main months'], keywords: ['wild edible mushrooms', 'edible wild mushrooms', 'edible mushrooms in the wild'], creditTo: 'https://www.inaturalist.org/' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Wild edible mushroom finder by state and month', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  const cards: WfGroup[] = G.map((g) => ({ k: g.k, name: g.name, latin: g.latin, say: g.say, by: Array.from(new Set(g.by.map((s) => short(s.l)))).join(', '), look: g.look, level: g.level, lookBy: short(g.lookBy.l), href: href(g.link) }))
  const Name = ({ g }: { g: Group }) => (href(g.link) ? <A href={g.link}>{g.name}</A> : <>{g.name}</>)
  return (
    <ToolShell slug={slug} h1={title} crumb="Wild Edible Mushrooms" badges={['Finder', `${num(d.usTotal)} records`]} updated={shortDate(d.fetched)} schema={schema}>
      <P><B>The wild edible mushrooms recorded most in the United States are {G.slice(0, 4).map((g) => g.name.toLowerCase().replace(/ \(.*\)/, '')).join(', ')} and {G[4].name.toLowerCase()}, out of {G.length} kinds that a named source treats as edible.</B> We counted {num(d.usTotal)} confirmed records of them by state and month. Pick your state and a month to see which ones people find there, and the look-alike to rule out for each.</P>
      <Section>
        <H2 id="finder">Which Wild Edible Mushrooms Are Out in Your State This Month?</H2>
        <WfEdibleFinder groups={cards} states={d.states} start={{ state: stateTotals[2].n, month: bestRecords }} />
      </Section>
      <Takeaways>
        <li><B>Most recorded:</B> {G.slice(0, 3).map((g) => `${g.name.toLowerCase()} (${num(g.total)})`).join(', ')}.</li>
        <li><B>Best months:</B> {tied.join(' and ')}, with {inSeason[bestKinds]} of {G.length} kinds in their main season. {MONTHS[bestRecords]} has the most records.</li>
        <li><B>Deadly look-alikes:</B> {deadly.length} kinds have one, among them {deadly.slice(0, 3).map((g) => g.name.toLowerCase()).join(', ')}.</li>
        <li><B>Widest spread:</B> {G.filter((g) => g.states === 50).map((g) => g.name.toLowerCase()).join(', ')} have records in all 50 states.</li>
        <li><B>Rule:</B> a record is not an identification. An expert has to see the mushroom itself.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="top">What Are the 10 Most Recorded Wild Edible Mushrooms?</H2>
        <P><B>{G[0].name} leads with {num(G[0].total)} confirmed records, ahead of {G[1].name.toLowerCase()} with {num(G[1].total)}.</B> &quot;Main months&quot; are the months with at least half as many US records as the best month.</P>
        <Table head={['Rank', 'Mushroom', 'US records', 'Peak month', 'Main months', 'States']}>
          {G.slice(0, 10).map((g, i) => (<Row key={g.k}><td className={td}>{i + 1}</td><td className={td} style={{ ...strong, minWidth: 150 }}><Name g={g} /><span className="block text-xs italic font-normal" style={{ color: 'var(--text-muted)' }}>{g.latin}</span></td><td className={td}>{num(g.total)}</td><td className={td}>{MONTHS[peak(g.us)]}</td><td className={td} style={{ minWidth: 130 }}>{monthSpan(g.us)}</td><td className={td}>{g.states}</td></Row>))}
        </Table>
        <P>Ranks 11 to {G.length}: {G.slice(10).map((g) => `${g.name.toLowerCase()} (${num(g.total)})`).join(', ')}.</P>
      </Section>
      <Section>
        <H2 id="regions">Which Wild Edible Mushrooms Stand Out in Each Region?</H2>
        <P><B>Each part of the country has its own list.</B> The last column names the kinds that make up a much larger share of the region&apos;s records than of the national total. A 2.0 means twice the national share.</P>
        <Table head={['Region', 'Records', 'Recorded most', 'Stands out']}>
          {Object.entries(d.regions).map(([r, v]) => (<Row key={r}><td className={td} style={strong}>{r}</td><td className={td}>{num(v.total)}</td><td className={td} style={{ minWidth: 180 }}>{v.top.slice(0, 3).map(([k, n]) => `${byKey[k].name} (${num(n)})`).join(', ')}</td><td className={td} style={{ minWidth: 180 }}>{v.lift.map(([k, x]) => `${byKey[k].name} (${x.toFixed(1)})`).join(', ')}</td></Row>))}
        </Table>
        <P>{stateTotals[0].n} has the most records of these kinds, {num(stateTotals[0].t)}, then {stateTotals[1].n} with {num(stateTotals[1].t)}. {stateTotals[stateTotals.length - 1].n} has the fewest, {num(stateTotals[stateTotals.length - 1].t)}. For every species in one state, not only the edible ones, see our state pages, such as <To slug="/mushrooms-in-california">mushrooms in California</To> and <To slug="/mushrooms-in-ohio">mushrooms in Ohio</To>.</P>
      </Section>
      <Section>
        <H2 id="months">Which Month Has the Most Kinds in Season?</H2>
        <P><B>{tied.join(' and ')}: {inSeason[bestKinds]} of the {G.length} kinds are in their main season nationwide.</B> In {MONTHS.filter((_, i) => inSeason[i] === 0).join(' and ')} none is. The records of {MONTHS[quiet]} are mostly {[...G].sort((a, b) => b.us[quiet] - a.us[quiet]).slice(0, 3).map((g) => `${g.name.toLowerCase().replace(/ \(.*\)/, '')} (${num(g.us[quiet])})`).join(', ')}.</P>
        <Table head={['Month', 'Kinds in main season', 'US records', 'Recorded most']}>
          {MONTHS.map((m, i) => (<Row key={m} mark={i === bestRecords}><td className={td} style={strong}>{m}</td><td className={td}>{inSeason[i]}</td><td className={td}>{num(perMonth[i])}</td><td className={td}>{[...G].sort((a, b) => b.us[i] - a.us[i]).slice(0, 2).map((g) => g.name.replace(/ \(.*\)/, '')).join(', ')}</td></Row>))}
        </Table>
        <P>For the two big seasons in detail, see <To slug="/spring-mushrooms">spring mushrooms by state</To> and <To slug="/fall-mushrooms">fall mushrooms by state</To>. The <To slug="/mushroom-season">mushroom season chart</To> covers all species.</P>
      </Section>
      <Section>
        <H2 id="lookalikes">Which Ones Have a Dangerous Look-Alike?</H2>
        <P><B>{deadly.length} of the {G.length} kinds have a look-alike that can kill, and {poison.length} more have a poisonous one.</B> The table repeats what each source says. &quot;None named&quot; means only that the source lists no poisonous look-alike.</P>
        <Table head={['Mushroom', 'What the source says', 'Look-alike to rule out', 'Level']}>
          {[...G].sort((a, b) => ['Deadly', 'Poisonous', 'Caution', 'None named'].indexOf(a.level) - ['Deadly', 'Poisonous', 'Caution', 'None named'].indexOf(b.level) || b.total - a.total).map((g) => (
            <Row key={g.k}>
              <td className={td} style={{ ...strong, minWidth: 140 }}><Name g={g} /><span className="block text-xs italic font-normal" style={{ color: 'var(--text-muted)' }}>{g.latin}</span></td>
              <td className={td} style={{ minWidth: 190 }}>{g.say} <span className="text-xs">{g.by.map((s, i) => (<span key={s.u}>{i ? ', ' : ''}<A href={s.u}>{cite(s.l)}</A></span>))}</span></td>
              <td className={td} style={{ minWidth: 220 }}>{g.look} <span className="text-xs"><A href={g.lookBy.u}>{cite(g.lookBy.l)}</A></span></td>
              <td className={td}><span style={{ fontWeight: 700, color: g.level === 'Deadly' || g.level === 'Poisonous' ? '#b42318' : g.level === 'Caution' ? '#8a5a00' : 'var(--text-primary)' }}>{g.level}</span></td>
            </Row>))}
        </Table>
        <P>Our <To slug="/mushroom-look-alikes">look-alike index</To> counts which pairs people really mix up. The guides on <A href="/poisonous-vs-edible-mushrooms">poisonous and edible mushrooms</A> and <A href="/edible-mushroom-identification">edible mushroom identification</A> show the features to check.</P>
      </Section>
      <Section>
        <H2 id="left-out">Which Wild Mushrooms Did We Leave Off the List?</H2>
        <P><B>Anything a source tells people not to eat, and every amanita.</B> Some of these are eaten by experienced foragers, but the risk of a mix-up is the reason they are missing here.</P>
        <Bullets>
          <li><B>All amanitas,</B> including Caesar&apos;s mushrooms and blushers. The <A href={MDCA}>destroying angel</A> is in the same genus, and the Missouri guide notes that other amanitas look similar.</li>
          <li><B>Wild velvet foot (enoki).</B> The Missouri Department of Conservation <A href={MDCV}>does not recommend it</A>, because it is easily confused with the deadly galerina.</li>
          <li><B>False morels.</B> The same guide lists the <A href={MDCG}>big red false morel</A> as poisonous and says it is safest to consider all false morels toxic.</li>
          <li><B>Red-pored boletes</B> such as <A href={MDCF}>Frost&apos;s bolete</A>, and the <A href={MDCR}>fairy ring mushroom</A>, which the guide calls edible &quot;with caution&quot; because poisonous lawn mushrooms resemble it.</li>
        </Bullets>
        <P>For mushrooms sold in stores, such as shiitake and cremini, see <To slug="/types-of-edible-mushrooms">types of edible mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Records:</B> research grade observations on <A href="https://www.inaturalist.org/">iNaturalist</A>, named to species, observed up to {longDate(d.fetched)} and read that day: {num(d.usTotal)} for the United States and {num(d.stateSum)} in the 50 states. The national query also covers Washington, DC, which is not one of the 50.</li>
          <li><B>Sale lists:</B> <A href={NC.u}>North Carolina Department of Health and Human Services</A>, position statement of May 12, 2017 (16 kinds), and <A href={MT.u}>Montana Department of Public Health and Human Services</A>, guidance of March 3, 2017 (13 kinds). Both apply only to mushrooms checked by a trained identifier.</li>
          <li><B>Edibility and look-alikes:</B> Missouri Department of Conservation field guide pages for {mdc.map((s, i) => (<span key={s.u}>{i ? ', ' : ''}<A href={s.u}>{s.l.replace('Missouri Dept. of Conservation, ', '')}</A></span>))}. Also {other.filter((s) => s !== NC && s !== MT).map((s, i) => (<span key={s.u}>{i ? ', ' : ''}<A href={s.u}>{s.l}</A></span>))}. All read on {longDate(d.fetched)}.</li>
          <li><B>Groups:</B> {G.filter((g) => g.species > 1).length} rows are groups. Morels, for example, sum {byKey.morel.species} named Morchella species and chanterelles {byKey.chanterelle.species}. A group row does not mean every member is eaten everywhere.</li>
          <li><B>Limits:</B> records show where people take photos, so cities and trails weigh more. A month with no record is not proof of absence. A source written for Missouri or North Carolina may miss look-alikes from other regions.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>No list or app replaces an expert with the mushroom in hand.</B> Use the <A href="/">free mushroom identifier</A> for a first idea, then have a local mycological club confirm it. Rules on picking differ by state and land: see <To slug="/mushroom-foraging">mushroom foraging rules by state</To>. If someone feels ill after eating a wild mushroom, call Poison Control at <A href="tel:18002221222">1-800-222-1222</A>.</P>
    </ToolShell>
  )
}

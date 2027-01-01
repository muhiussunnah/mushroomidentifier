import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import WfSeasonPicker from '@/components/tools/g7/WfSeasonPicker'
import { shares, part, sum, label, p1, type WfSeasonData, type WfSp } from '@/components/tools/g7/wfSeason'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { MONTHS } from '@/lib/state-mushrooms'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import raw from '@/lib/data/g7-spring.json'
import credits from '@/lib/data/species-photos.json'

const d = raw as unknown as WfSeasonData
const IDX = d.idx, SPRING = 0, FALL = 2
const MDC = 'https://mdc.mo.gov/discover-nature/field-guide/morels', NAMA = 'https://namyco.org/interests/toxicology/mushroom-poisoning-syndromes/'
const num = (n: number) => n.toLocaleString('en-US')
const sp = (id: string): WfSp => d.species[id]
const low = (s: WfSp) => (s.c ? (/^(American|North|California|Pacific|Missouri|Oregon|Caesar|Asian|European)\b/.test(s.c) ? s.c : s.c.charAt(0).toLowerCase() + s.c.slice(1)) : s.n)
const Flag = ({ s }: { s: WfSp }) => (s.f ? <span className="block text-xs font-bold" style={{ color: '#b42318' }}>{s.f}</span> : s.e ? <span className="block text-xs font-bold" style={{ color: 'var(--accent)' }}>Eaten by foragers</span> : null)
const rows = Object.entries(d.states).map(([name, s]) => { const sh = shares(s.m); const n = part(s.m, IDX); return { name, s, sh, spring: sh[SPRING], n, best: IDX.reduce((a, i) => (s.m[i] > s.m[a] ? i : a), IDX[0]), first: sh[SPRING] === Math.max(...sh), beatsFall: sh[SPRING] > sh[FALL] } })
const byShare = [...rows].sort((a, b) => b.spring - a.spring)
const usAll = sum(d.us.m), usSpring = part(d.us.m, IDX), usShare = usSpring / usAll
const starts = IDX.map((i) => ({ i, states: rows.filter((r) => r.best === i).map((r) => r.name) }))
const early3 = rows.filter((r) => r.n >= 300).map((r) => ({ ...r, march: r.s.m[2] / r.n })).sort((a, b) => b.march - a.march)
const springFirst = rows.filter((r) => r.first).map((r) => r.name), overFall = rows.filter((r) => r.beatsFall).map((r) => r.name)
const conc = d.us.conc.slice(0, 12)
/* Morels against false morels and verpas, March to May. */
const morelStates = rows.filter((r) => r.s.mor > 0).sort((a, b) => b.s.mor - a.s.mor)
const morAll = sum(rows.map((r) => r.s.mor)), falAll = sum(rows.map((r) => r.s.fal))
const falseFirst = rows.filter((r) => r.s.fal > r.s.mor && r.s.fal >= 20).sort((a, b) => b.s.fal / Math.max(1, b.s.mor) - a.s.fal / Math.max(1, a.s.mor))
const usMor = d.us.morels.sort((a, b) => b[1] - a[1]), usFal = d.us.falseMorels.sort((a, b) => b[2] - a[2])
const early = d.us.byMonth[0].find(([id]) => d.us.conc.some((c) => c[0] === id && c[1] / c[2] > 0.8))
const inTop = new Map<string, number>()
Object.values(d.states).forEach((s) => s.top.forEach(([id]) => inTop.set(id, (inTop.get(id) ?? 0) + 1)))
const flagged = Array.from(inTop.entries()).map(([id, n]) => ({ id, n, s: sp(id) })).sort((a, b) => b.n - a.n)
const eaten = flagged.filter((x) => x.s.e && !x.s.f), bad = flagged.filter((x) => x.s.f)
const [dA, dB] = [d.fetched[0], d.fetched[d.fetched.length - 1]]
const used = Array.from(new Set(Object.values(d.states).flatMap((s) => s.top.map(([id]) => id)))).filter((id) => sp(id).p && (credits as Record<string, string>)[id])
const DESC = `Spring mushrooms for all 50 states: the species recorded most from March to May, the spring-only ones, and ${num(morAll)} morel records against ${num(falAll)} false morels.`
const faq: Faq[] = [
  { q: 'What mushrooms grow in the spring?', a: `From March to May the most recorded in the United States are ${d.us.top.slice(0, 6).map(([id, n]) => `${low(sp(id))} (${num(n)})`).join(', ')}. Morels get the attention, but brackets and oyster mushrooms on wood make up much of the spring list.` },
  { q: 'When do spring mushrooms start?', a: `In ${early3[0].name} and ${early3[1].name} first: ${p1(early3[0].march)}% and ${p1(early3[1].march)}% of their spring records come in March. In ${starts[2].states.length} of 50 states the strongest spring month is ${MONTHS[starts[2].i]}. Nationwide, ${MONTHS[IDX[0]]} holds ${p1(d.us.m[IDX[0]] / usAll)}% of the year's records and ${MONTHS[IDX[2]]} ${p1(d.us.m[IDX[2]] / usAll)}%.` },
  { q: 'What is the first mushroom of spring?', a: `In March the most recorded species nationwide are ${d.us.byMonth[0].slice(0, 4).map(([id, n]) => `${low(sp(id))} (${num(n)})`).join(', ')}. Most of these grow on wood and are found in winter too.${early ? ` The first spring-only species on that list is ${low(sp(early[0]))}.` : ''}` },
  { q: 'What looks like a morel but is poisonous?', a: `False morels. The Missouri Department of Conservation says their caps are wrinkled or brain-like instead of pitted, and the inside is chambered instead of hollow. In our state lists there are ${num(falAll)} spring records of false morels and verpas against ${num(morAll)} of true morels.` },
  { q: 'Which spring mushrooms do foragers eat?', a: `Among the most recorded spring species, ${eaten.slice(0, 5).map((x) => low(x.s)).join(', ')} are treated as edible by a named source such as a state agency. Each has look-alikes, and only an expert who has the mushroom in hand can confirm it.` },
  { q: 'Is spring or fall better for mushrooms?', a: `Fall, in most of the country. Spring holds ${p1(usShare)}% of confirmed US records and fall ${p1(part(d.us.m, [8, 9, 10]) / usAll)}%. Spring beats fall in ${overFall.length} states${overFall.length ? `: ${overFall.join(', ')}` : ''}.` },
]
export const springMushroomsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function SpringMushroomsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: dB, crumb: 'Spring Mushrooms', faq, dataset: { name: 'Spring mushroom records by state, March to May', description: DESC, variables: ['Records per state in spring', 'Most recorded spring species per state', 'Share of a species\' records that fall in spring', 'Morel and false morel records per state'], keywords: ['spring mushrooms', 'mushrooms in spring by state', 'spring mushroom season'], creditTo: 'https://www.inaturalist.org/' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Spring mushrooms by state', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Spring Mushrooms" badges={['Season Data', '50 states']} updated={shortDate(dB)} schema={schema}>
      <P><B>{label(sp(d.us.top[0][0]))}, {low(sp(d.us.top[1][0]))} and {low(sp(d.us.top[2][0]))} are the mushrooms recorded most in the United States from March to May, and the {low(sp(conc[0][0]))} is the one most tied to spring: {num(conc[0][1])} of its {num(conc[0][2])} records fall in those months.</B> Spring is a short list: it holds {p1(usShare)}% of the year&apos;s confirmed records. Pick your state to see its own.</P>
      <Section>
        <H2 id="tool">What Mushrooms Grow in Your State in Spring?</H2>
        <WfSeasonPicker season="spring" idx={IDX} span="March to May" states={d.states} species={d.species} start={[...morelStates].filter((r) => r.s.mor >= 300).sort((a, b) => b.s.mor / b.n - a.s.mor / a.n)[0].name} />
      </Section>
      <Takeaways>
        <li><B>Size of the season:</B> {num(usSpring)} of {num(usAll)} confirmed US records, or {p1(usShare)}%.</li>
        <li><B>Only in spring:</B> {conc.slice(0, 3).map(([id, n, t]) => `${low(sp(id))} (${Math.round((n / t) * 100)}%)`).join(', ')}.</li>
        <li><B>Morels:</B> {num(morAll)} spring records in the state lists, led by {morelStates.slice(0, 3).map((r) => r.name).join(', ')}.</li>
        <li><B>False morels and verpas:</B> {num(falAll)} records in the same months, or {Math.round((falAll / morAll) * 100)} for every 100 morels.</li>
        <li><B>Earliest states:</B> {early3.slice(0, 3).map((r) => `${r.name} (${p1(r.march)}% of spring records in March)`).join(', ')}.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="only">Which Mushrooms Show Up Only in Spring?</H2>
        <P><B>{label(sp(conc[0][0]))} has {num(conc[0][1])} of its {num(conc[0][2])} US records between March and May.</B> The table ranks the species with at least {num(d.concMin)} confirmed US records by how much of their year falls in spring. {conc.filter(([id]) => sp(id).e === 'Morels').length} of the 12 are morels, and {conc.filter(([id]) => sp(id).f).map(([id]) => `the ${low(sp(id))} (${sp(id).n})`).join(' and ') || 'none'} {conc.filter(([id]) => sp(id).f).length === 1 ? 'is' : 'are'} poisonous.</P>
        <Table head={['Mushroom', 'Share in spring', 'Spring records', 'Peak month']}>
          {conc.map(([id, n, t, m]) => { const x = sp(id); return (<Row key={id}><td className={td}><span style={strong}>{label(x)}</span>{x.c ? <span className="block text-xs italic">{x.n}</span> : null}<Flag s={x} /></td><td className={td} style={strong}>{Math.round((n / t) * 100)}%</td><td className={td}>{num(n)} of {num(t)}</td><td className={td}>{MONTHS[m.indexOf(Math.max(...m))]}</td></Row>) })}
        </Table>
        <P>By plain count the order is different, because long-lived brackets are photographed all year: {d.us.top.slice(0, 5).map(([id, n, t]) => `${low(sp(id))} ${num(n)} (${Math.round((n / t) * 100)}% of its year)`).join(', ')}.</P>
      </Section>
      <Section>
        <H2 id="morels">How Many Spring Finds Are Morels, and How Many Are False Morels?</H2>
        <P><B>For every 100 confirmed morels in spring there are {Math.round((falAll / morAll) * 100)} confirmed false morels or verpas.</B> The <A href={MDC}>Missouri Department of Conservation</A> says it is safest to consider all false morels toxic, and the <A href={NAMA}>North American Mycological Association</A> lists Gyromitra among the mushrooms that hold the poison gyromitrin.</P>
        <Table head={['State', 'Morels, Mar to May', 'False morels and verpas', 'Per 100 morels', 'Morels as share of spring records']}>
          {morelStates.slice(0, 14).map((r) => (<Row key={r.name}><td className={td} style={strong}>{r.name}</td><td className={td}>{num(r.s.mor)}</td><td className={td}>{num(r.s.fal)}</td><td className={td}>{Math.round((r.s.fal / r.s.mor) * 100)}</td><td className={td}>{p1(r.s.mor / r.n)}%</td></Row>))}
        </Table>
        {falseFirst.length > 0 && <P>In {falseFirst.slice(0, 5).map((r) => `${r.name} (${r.s.fal} to ${r.s.mor})`).join(', ')} the false morels and verpas outnumber the true ones.</P>}
        <P>Nationwide the most recorded morels in spring are {usMor.slice(0, 3).map(([n, a]) => `${n} (${num(a)})`).join(', ')}, and the most recorded look-alike is the {usFal[0][1] ? usFal[0][1].toLowerCase() : usFal[0][0]} (<i>{usFal[0][0]}</i>) with {num(usFal[0][2])}. The <A href="/morel-mushroom-map">morel mushroom map</A> follows the season north week by week, and <To slug="/morel-mushrooms">our morel overview</To> covers types and prices. A morel is hollow from tip to base when cut lengthwise. See the guides to <A href="/morchella-esculenta">true morels</A> and the <A href="/gyromitra-esculenta">false morel</A>.</P>
      </Section>
      <Section>
        <H2 id="start">Where Does Spring Start First?</H2>
        <P><B>{early3[0].name} starts first: {p1(early3[0].march)}% of its spring records are already in by the end of March, against {p1(d.us.m[IDX[0]] / usSpring)}% nationwide.</B> In {starts[2].states.length} of 50 states {MONTHS[starts[2].i]} is the strongest spring month. The table lists the ten earliest states.</P>
        <Table head={['State', 'March', 'April', 'May', 'Spring records']}>
          {early3.slice(0, 10).map((r) => (<Row key={r.name}><td className={td} style={strong}>{r.name}</td><td className={td}>{p1(r.march)}%</td><td className={td}>{p1(r.s.m[3] / r.n)}%</td><td className={td}>{p1(r.s.m[4] / r.n)}%</td><td className={td}>{num(r.n)}</td></Row>))}
        </Table>
        <P>Each cell is the month&apos;s share of the state&apos;s March to May records. The latest states, with the smallest March share, are {early3.slice(-5).reverse().map((r) => `${r.name} (${p1(r.march)}%)`).join(', ')}.</P>
        <P>The leaders change month by month. In {MONTHS[IDX[0]]} it is {d.us.byMonth[0].slice(0, 3).map(([id]) => low(sp(id))).join(', ')}. By {MONTHS[IDX[2]]} it is {d.us.byMonth[2].slice(0, 3).map(([id]) => low(sp(id))).join(', ')}.</P>
      </Section>
      <Section>
        <H2 id="states">Which States Have the Biggest Spring Season?</H2>
        <P><B>{byShare[0].name} leads: {p1(byShare[0].spring)}% of its confirmed records come from March to May.</B> {springFirst.length ? `Spring is the busiest of the four seasons in ${springFirst.length} ${springFirst.length === 1 ? 'state' : 'states'}: ${springFirst.join(', ')}.` : 'In no state is spring the busiest of the four seasons.'}</P>
        <Table head={['State', 'Spring share', 'Spring records', 'Recorded most in spring']}>
          {byShare.slice(0, 10).map((r) => (<Row key={r.name}><td className={td} style={strong}>{r.name}</td><td className={td}>{p1(r.spring)}%</td><td className={td}>{num(r.n)}</td><td className={td}>{r.s.top.slice(0, 2).map(([id]) => label(sp(id))).join(', ')}</td></Row>))}
        </Table>
        <P>The smallest spring shares are in {byShare.slice(-5).reverse().map((r) => `${r.name} (${p1(r.spring)}%)`).join(', ')}. For the other end of the year see <To slug="/fall-mushrooms">fall mushrooms by state</To>, and for all months the <To slug="/mushroom-season">mushroom season chart</To>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>State data:</B> research grade observations on <A href="https://www.inaturalist.org/">iNaturalist</A>, counted by species and month. {Object.values(d.states).filter((s) => s.d === dA).length} states were read on {longDate(dA)} and {Object.values(d.states).filter((s) => s.d === dB).length} on {longDate(dB)}.</li>
          <li><B>National data:</B> monthly US records of the {d.usSpecies} most recorded species, read on {longDate(d.usFetched)}.</li>
          <li><B>State lists:</B> for each month we hold a state&apos;s 150 to 500 most recorded species. A species that ranked lower in one spring month is counted without that month, which can hide at most {d.maxGap} records in the lists shown, and it is left out of the &quot;mostly spring&quot; list.</li>
          <li><B>Morel counts:</B> every Morchella species in a state&apos;s list of its 500 most recorded species. False morels are Gyromitra and the genera split from it. Verpas are counted with them. Many morel photos never get a species name, so real numbers are higher on both sides.</li>
          <li><B>City Nature Challenge:</B> this yearly event in late April adds a burst of photos in many cities, so the spring counts hold many common species from city walks.</li>
          <li><B>Labels:</B> poisonous labels cover well-documented species only. &quot;Eaten by foragers&quot; means a named source, such as a state agency, treats the species as edible. See the <To slug="/wild-edible-mushrooms">wild edible mushroom finder</To> for the source and the look-alike of each.</li>
        </Bullets>
        <details className="text-xs" style={{ color: 'var(--text-faint)' }}>
          <summary style={{ cursor: 'pointer' }}>Photo credits (iNaturalist, open licenses)</summary>
          <p className="mt-2 leading-relaxed">{used.map((id) => `${sp(id).n}: ${(credits as Record<string, string>)[id]}`).join('; ')}.</p>
        </details>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Spring holds fewer records than fall, and the look-alikes matter just as much.</B> Check a find with the <A href="/">free mushroom identifier</A>, and let a local expert see the mushroom itself before anyone eats it. {bad.length ? `Poisonous species in the spring lists include ${bad.slice(0, 3).map((x) => low(x.s)).join(', ')}.` : ''}</P>
    </ToolShell>
  )
}

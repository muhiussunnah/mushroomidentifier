import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import WfSeasonPicker from '@/components/tools/g7/WfSeasonPicker'
import { shares, part, sum, label, p1, SEASONS, type WfSeasonData, type WfSp } from '@/components/tools/g7/wfSeason'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { MONTHS } from '@/lib/state-mushrooms'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import raw from '@/lib/data/g7-fall.json'
import credits from '@/lib/data/species-photos.json'

const d = raw as unknown as WfSeasonData
const IDX = d.idx, FALL = 2
const num = (n: number) => n.toLocaleString('en-US')
const sp = (id: string): WfSp => d.species[id]
const low = (s: WfSp) => (s.c ? (/^(American|North|California|Pacific|Missouri|Oregon|Caesar|Asian|European)\b/.test(s.c) ? s.c : s.c.charAt(0).toLowerCase() + s.c.slice(1)) : s.n)
const Flag = ({ s }: { s: WfSp }) => (s.f ? <span className="block text-xs font-bold" style={{ color: '#b42318' }}>{s.f}</span> : s.e ? <span className="block text-xs font-bold" style={{ color: 'var(--accent)' }}>Eaten by foragers</span> : null)
const rows = Object.entries(d.states).map(([name, s]) => { const sh = shares(s.m); const best = IDX.reduce((a, i) => (s.m[i] > s.m[a] ? i : a), IDX[0]); return { name, s, sh, fall: sh[FALL], rank: [...sh].sort((a, b) => b - a).indexOf(sh[FALL]) + 1, top: sh.indexOf(Math.max(...sh)), best, n: part(s.m, IDX) } })
const byShare = [...rows].sort((a, b) => b.fall - a.fall)
const first = rows.filter((r) => r.rank === 1)
const notFirst = rows.filter((r) => r.rank !== 1).sort((a, b) => a.fall - b.fall)
const usShare = part(d.us.m, IDX) / sum(d.us.m), usAll = sum(d.us.m), usFall = part(d.us.m, IDX)
const usBest = IDX.reduce((a, i) => (d.us.m[i] > d.us.m[a] ? i : a), IDX[0])
const byMonth = IDX.map((i) => ({ i, states: rows.filter((r) => r.best === i).map((r) => r.name) }))
const conc = d.us.conc.slice(0, 12)
/* In how many states is a labelled species among the 12 most recorded fall species? */
const inTop = new Map<string, number>()
Object.values(d.states).forEach((s) => s.top.forEach(([id]) => inTop.set(id, (inTop.get(id) ?? 0) + 1)))
const flagged = Array.from(inTop.entries()).map(([id, n]) => ({ id, n, s: sp(id) })).sort((a, b) => b.n - a.n)
const bad = flagged.filter((x) => x.s.f).slice(0, 8), eaten = flagged.filter((x) => x.s.e && !x.s.f).slice(0, 8)
const everywhere = flagged.slice(0, 3)
const [dA, dB] = [d.fetched[0], d.fetched[d.fetched.length - 1]]
const used = Array.from(new Set([...Object.values(d.states).flatMap((s) => s.top.slice(0, 12).map(([id]) => id))])).filter((id) => sp(id).p && (credits as Record<string, string>)[id])
const DESC = `Fall mushrooms for all 50 states: ${p1(usShare)}% of ${(usAll / 1e6).toFixed(1)} million confirmed US records fall from September to November. See your state's top species, by records.`
const faq: Faq[] = [
  { q: 'What mushrooms grow in the fall?', a: `Nationwide the most recorded from September to November are ${d.us.top.slice(0, 6).map(([id, n]) => `${low(sp(id))} (${num(n)})`).join(', ')}. The list changes by state, so pick yours in the tool on this page.` },
  { q: 'Is fall the best season for mushrooms?', a: `In ${first.length} of 50 states, yes: fall holds more confirmed records than any other season. Nationwide ${p1(usShare)}% of records come from September to November. The exceptions are ${notFirst.slice(0, 5).map((r) => `${r.name} (${SEASONS[r.top].name.toLowerCase()})`).join(', ')}${notFirst.length > 5 ? ' and others' : ''}.` },
  { q: 'Which month is best for fall mushrooms?', a: `${MONTHS[usBest]} nationwide, with ${num(d.us.m[usBest])} records. By state, ${byMonth.map((x) => `${MONTHS[x.i]} is strongest in ${x.states.length}`).join(', ')}.` },
  { q: 'Which fall mushrooms are poisonous?', a: `Among the most recorded fall species, ${bad.slice(0, 5).map((x) => `${low(x.s)} (top 12 in ${x.n} states)`).join(', ')} are poisonous. Many more are, and deadly species such as the destroying angel and deadly galerina also fruit in fall.` },
  { q: 'Which edible mushrooms are found in fall?', a: `Foragers look for ${eaten.slice(0, 6).map((x) => low(x.s)).join(', ')} in fall. Each has look-alikes, and only an expert who has the mushroom in hand can confirm it.` },
  { q: 'Do mushrooms grow after the first frost?', a: `Yes, in smaller numbers. November still holds ${p1(d.us.m[10] / usAll)}% of the year's US records and December ${p1(d.us.m[11] / usAll)}%. Brackets such as turkey tail stay on wood all winter.` },
]
export const fallMushroomsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function FallMushroomsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: dB, crumb: 'Fall Mushrooms', faq, dataset: { name: 'Fall mushroom records by state, September to November', description: DESC, variables: ['Records per state in fall', 'Share of yearly records in fall', 'Most recorded fall species per state', 'Share of a species\' records that fall in fall'], keywords: ['fall mushrooms', 'autumn mushrooms', 'mushrooms in fall by state'], creditTo: 'https://www.inaturalist.org/' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Fall mushrooms by state', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Fall Mushrooms" badges={['Season Data', '50 states']} updated={shortDate(dB)} schema={schema}>
      <P><B>Fall is the busiest mushroom season in {first.length} of 50 states: {p1(usShare)}% of all confirmed US records, {num(usFall)} of {num(usAll)}, fall between September and November.</B> {MONTHS[usBest]} alone holds {p1(d.us.m[usBest] / usAll)}%. Which species you meet depends on where you live, so pick your state.</P>
      <Section>
        <H2 id="tool">What Mushrooms Grow in Your State in Fall?</H2>
        <WfSeasonPicker season="fall" idx={IDX} span="September to November" states={d.states} species={d.species} start={byShare[0].name} />
      </Section>
      <Takeaways>
        <li><B>Most fall-heavy states:</B> {byShare.slice(0, 3).map((r) => `${r.name} (${p1(r.fall)}%)`).join(', ')}.</li>
        <li><B>Least:</B> {byShare.slice(-3).reverse().map((r) => `${r.name} (${p1(r.fall)}%)`).join(', ')}.</li>
        <li><B>Recorded most in fall:</B> {d.us.top.slice(0, 3).map(([id, n]) => `${low(sp(id))} (${num(n)})`).join(', ')}.</li>
        <li><B>Most bound to fall:</B> {low(sp(conc[0][0]))}, with {Math.round((conc[0][1] / conc[0][2]) * 100)}% of its {num(conc[0][2])} US records in these three months.</li>
        <li><B>In the most state lists:</B> {everywhere.map((x) => `${low(x.s)} (${x.n} states)`).join(', ')}.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="top">Which Mushrooms Are Recorded Most in Fall?</H2>
        <P><B>{label(sp(d.us.top[0][0]))} leads the country from September to November with {num(d.us.top[0][1])} confirmed records.</B> The third column shows how much of each species&apos; year that is.</P>
        <Table head={['Mushroom', 'US records, Sep to Nov', 'Share of its year', 'States where it is in the fall top 12']}>
          {d.us.top.map(([id, n, t]) => { const x = sp(id); return (<Row key={id}><td className={td}><span style={strong}>{label(x)}</span>{x.c ? <span className="block text-xs italic">{x.n}</span> : null}<Flag s={x} /></td><td className={td}>{num(n)}</td><td className={td}>{Math.round((n / t) * 100)}%</td><td className={td}>{inTop.get(id) ?? 0}</td></Row>) })}
        </Table>
      </Section>
      <Section>
        <H2 id="specialists">Which Mushrooms Are True Fall Specialists?</H2>
        <P><B>{label(sp(conc[0][0]))} is the most fall-bound of the well-recorded species: {Math.round((conc[0][1] / conc[0][2]) * 100)} of every 100 records are from September, October or November.</B> The table ranks species with at least {num(d.concMin)} confirmed US records by that share.</P>
        <Table head={['Mushroom', 'Share in fall', 'Fall records', 'Peak month']}>
          {conc.map(([id, n, t, m]) => { const x = sp(id); return (<Row key={id}><td className={td}><span style={strong}>{label(x)}</span>{x.c ? <span className="block text-xs italic">{x.n}</span> : null}<Flag s={x} /></td><td className={td} style={strong}>{Math.round((n / t) * 100)}%</td><td className={td}>{num(n)} of {num(t)}</td><td className={td}>{MONTHS[m.indexOf(Math.max(...m))]}</td></Row>) })}
        </Table>
        <P>{conc.filter(([id]) => sp(id).e && !sp(id).f).length} of these {conc.length} are eaten by experienced foragers{conc.some(([id]) => sp(id).f) ? `, and ${conc.filter(([id]) => sp(id).f).length} are poisonous` : ''}. Poisonous species fruit in the same weeks: see the table further down. The <To slug="/wild-edible-mushrooms">wild edible mushroom finder</To> gives the look-alike to rule out for each edible kind.</P>
      </Section>
      <Section>
        <H2 id="states">How Does Fall Compare With the Rest of the Year in Each State?</H2>
        <P><B>The fall share runs from {p1(byShare[0].fall)}% in {byShare[0].name} to {p1(byShare[byShare.length - 1].fall)}% in {byShare[byShare.length - 1].name}.</B> {byShare[1].name} follows with {p1(byShare[1].fall)}%. At the other end the main season is a different one: {byShare.slice(-4).reverse().map((r) => `${SEASONS[r.top].name.toLowerCase()} in ${r.name}`).join(', ')}.</P>
        <Table head={['State', 'Fall share', 'Fall records', 'Busiest season', 'Best fall month', 'Recorded most in fall']}>
          {byShare.map((r) => (<Row key={r.name}><td className={td} style={strong}>{r.name}</td><td className={td}>{p1(r.fall)}%</td><td className={td}>{num(r.n)}</td><td className={td}>{SEASONS[r.top].name}</td><td className={td}>{MONTHS[r.best]}</td><td className={td} style={{ minWidth: 150 }}>{r.s.top[0] ? label(sp(r.s.top[0][0])) : ''}</td></Row>))}
        </Table>
      </Section>
      <Section>
        <H2 id="month">Is September, October or November the Best Fall Month?</H2>
        <P><B>{MONTHS[usBest]} for the country as a whole, but only {byMonth.find((x) => x.i === usBest)?.states.length} states agree: {byMonth.filter((x) => x.i !== usBest).map((x) => `${x.states.length} peak in ${MONTHS[x.i]}`).join(' and ')}.</B> The table groups the states by their strongest fall month.</P>
        <Table head={['Strongest fall month', 'States', 'Where']}>
          {byMonth.map((x) => (<Row key={x.i}><td className={td} style={strong}>{MONTHS[x.i]}</td><td className={td}>{x.states.length}</td><td className={td}>{x.states.join(', ') || 'None'}</td></Row>))}
        </Table>
        <P>When fall ends, the season does not stop everywhere. Our guide to <A href="/winter-mushrooms">winter mushrooms</A> covers what is left, and <To slug="/spring-mushrooms">spring mushrooms by state</To> picks up in March. For all twelve months side by side, see the <To slug="/mushroom-season">mushroom season chart</To>.</P>
      </Section>
      <Section>
        <H2 id="poisonous">Which Common Fall Mushrooms Are Poisonous?</H2>
        <P><B>{label(bad[0].s)} is among the 12 most recorded fall species in {bad[0].n} states, more than any other poisonous mushroom.</B> The table counts the states where each labelled species makes that top 12.</P>
        <Table head={['Mushroom', 'Label', 'States with it in the fall top 12']}>
          {[...bad, ...eaten].map((x) => (<Row key={x.id}><td className={td}><span style={strong}>{label(x.s)}</span>{x.s.c ? <span className="block text-xs italic">{x.s.n}</span> : null}</td><td className={td}><span style={{ fontWeight: 700, color: x.s.f ? '#b42318' : 'var(--accent)' }}>{x.s.f ?? 'Eaten by foragers'}</span></td><td className={td}>{x.n}</td></Row>))}
        </Table>
        <P>The labels cover well-documented species only. A mushroom with no label here is not known to be harmless. &quot;Eaten by foragers&quot; means a named source, such as a state agency, treats it as edible, and every one of them has look-alikes. If someone may have eaten a poisonous mushroom, call Poison Control at <A href="tel:18002221222">1-800-222-1222</A>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>State data:</B> research grade observations on <A href="https://www.inaturalist.org/">iNaturalist</A>, counted by species and month. {Object.values(d.states).filter((s) => s.d === dA).length} states were read on {longDate(dA)} and {Object.values(d.states).filter((s) => s.d === dB).length} on {longDate(dB)}.</li>
          <li><B>National data:</B> monthly US records of the {d.usSpecies} most recorded species, read on {longDate(d.usFetched)}. &quot;Share in fall&quot; is September to November divided by the whole year.</li>
          <li><B>What counts:</B> gilled mushrooms, boletes, brackets, puffballs, cups and jelly fungi. Lichens, molds, slime molds and psychoactive species are left out.</li>
          <li><B>State lists:</B> for each month we hold a state&apos;s 150 to 500 most recorded species. A species below that line in one fall month is left out of the &quot;mostly fall&quot; list, because its count would be incomplete. In the top 12 lists such a gap can hide at most {d.maxGap} records of one species.</li>
          <li><B>Limits:</B> records follow people and weather. A wet October weekend adds more photos than a dry month of fruiting. Brackets that last for months are photographed in every season.</li>
        </Bullets>
        <details className="text-xs" style={{ color: 'var(--text-faint)' }}>
          <summary style={{ cursor: 'pointer' }}>Photo credits (iNaturalist, open licenses)</summary>
          <p className="mt-2 leading-relaxed">{used.map((id) => `${sp(id).n}: ${(credits as Record<string, string>)[id]}`).join('; ')}.</p>
        </details>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>A fall list tells you what to expect, not what you found.</B> Run your photos through the <A href="/">free mushroom identifier</A>, then have a local expert confirm any wild mushroom in hand before anyone eats it.</P>
    </ToolShell>
  )
}

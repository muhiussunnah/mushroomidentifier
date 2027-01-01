import ToolShell from '@/components/tools/ToolShell'
import StateMap from '@/components/tools/StateMap'
import PrimeBanner from '@/components/blog/PrimeBanner'
import WfRedCheck from '@/components/tools/g7/WfRedCheck'
import { RED, NAMA, bad } from '@/components/tools/g7/wfRed'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { MONTHS, monthSpan } from '@/lib/state-mushrooms'
import { US_GEO, ABBR } from '@/lib/us-geo'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import raw from '@/lib/data/g7-red.json'

const d = raw as unknown as { fetched: string; us: Record<string, number>; months: Record<string, number[]>; states: Record<string, Record<string, number>>; fly: Record<string, number[]>; forms: Record<string, [number, number]>; usForms: { guessowii: number; flavivolvata: number }; flyMonths: number[] }
const num = (n: number) => n.toLocaleString('en-US')
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
const peak = (m: number[]) => m.indexOf(Math.max(...m))
const row = (k: string) => RED.find((r) => r.k === k)!
const geo = US_GEO.map((g) => ({ name: g.name, abbr: ABBR[g.name], d: g.d, cx: g.cx, cy: g.cy }))
const flyStates = Object.entries(d.fly).map(([name, m]) => ({ name, m, n: sum(m), muscaria: d.states[name]?.fly ?? 0, peach: d.states[name]?.peach ?? 0 })).sort((a, b) => b.n - a.n)
const withMuscaria = Object.values(d.states).filter((s) => s.fly).length
const peachFirst = flyStates.filter((s) => s.peach > s.muscaria).sort((a, b) => b.peach - a.peach)
const formRows = Object.entries(d.forms).map(([name, [y, r]]) => ({ name, y, r, share: y / (y + r) })).filter((x) => x.y + x.r >= 50).sort((a, b) => b.share - a.share)
const yellowStates = formRows.filter((x) => x.share >= 0.9), redStates = formRows.filter((x) => x.share <= 0.1), mixed = formRows.filter((x) => x.share > 0.1 && x.share < 0.9)
const info: Record<string, string> = Object.fromEntries(flyStates.map((s) => { const f = d.forms[s.name]; return [s.name, `Most in ${MONTHS[peak(s.m)]}. Fly agaric ${num(s.muscaria)}, peach-colored fly agaric ${num(s.peach)}.${f && f[0] + f[1] >= 20 ? ` Of ${num(f[0] + f[1])} records named to a color form, ${Math.round((f[0] / (f[0] + f[1])) * 100)}% are the yellow one.` : ''}`] }))
const layers = [{ id: 'all', label: 'All year', values: Object.fromEntries(flyStates.map((s) => [s.name, s.n])), unit: 'records' }, ...MONTHS.map((m, i) => ({ id: `m${i}`, label: m, values: Object.fromEntries(flyStates.map((s) => [s.name, s.m[i]])), unit: `records in ${m}` }))]
const flyAll = d.us.fly + d.us.peach
const DESC = `A red mushroom with white spots is nearly always the poisonous fly agaric: ${num(d.us.fly)} confirmed US records. Compare ${RED.length} red and yellow look-alikes by state.`
const faq: Faq[] = [
  { q: 'What is the red mushroom with white spots called?', a: `The fly agaric, Amanita muscaria. It has a red cap with white warts, white gills, a ring on the stem and a bulb at the base. It is by far the most recorded of the ${RED.length} kinds on this page, with ${num(d.us.fly)} confirmed records in ${withMuscaria} states.` },
  { q: 'Is the red mushroom with white spots poisonous?', a: 'Yes. The North American Mycological Association lists it among the mushrooms with ibotenic acid and muscimol. Symptoms start within 30 minutes to 2 hours: nausea and vomiting, confusion, convulsions and a deep sleep that can look like a coma. Call Poison Control at 1-800-222-1222.' },
  { q: 'What is a yellow mushroom with white spots?', a: `In the Northeast it is usually the American yellow fly agaric, a yellow to orange form of the same poisonous species, with ${num(d.usForms.guessowii)} records named to that form. If the spots are yellow too, it may be yellow patches (${num(d.us.patches)} records). In the Pacific Northwest the sunshine amanita is yellow with whitish patches.` },
  { q: 'Where does the fly agaric grow in the United States?', a: `${flyStates.slice(0, 5).map((s) => `${s.name} (${num(s.n)})`).join(', ')} have the most records of the fly agaric and its peach-colored southern relative. Nationwide ${MONTHS[peak(d.flyMonths)]} is the top month.` },
  { q: 'Can a fly agaric kill you?', a: 'The North American Mycological Association says there are no reliably documented human deaths from these toxins in the past 100 years, apart from one camper who froze while unconscious. Call Poison Control in every case, above all for a child. Dogs and especially cats can die from it.' },
  { q: 'What red mushroom with white spots grows in Georgia and Florida?', a: `Mostly the peach-colored fly agaric, Amanita persicina. Georgia has ${num(d.states.Georgia?.peach ?? 0)} confirmed records of it against ${num(d.states.Georgia?.fly ?? 0)} of the true fly agaric, and Florida ${num(d.states.Florida?.peach ?? 0)} against ${num(d.states.Florida?.fly ?? 0)}. The ringless false fly agaric is bright red with pale warts and also southeastern.` },
  { q: 'What is a white mushroom with a red top and no spots?', a: `Often a red russula, such as the emetic russula: an evenly red cap on a white, chalk-like stem with no ring. It causes vomiting. Only ${num(d.us.russula)} US records are confirmed to that species, because red russulas are hard to tell apart in photos. A fly agaric that lost its warts in rain is the other candidate.` },
]
export const redSpottedMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function RedSpottedPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: d.fetched, crumb: 'Red Mushroom With White Spots', faq, dataset: { name: 'Red and yellow capped amanitas and look-alikes: US records by state and month', description: DESC, variables: ['Records per state', 'Records per month', 'Cap color, spots, ring and base', 'Status'], keywords: ['red mushroom with white spots', 'mushroom with red cap', 'yellow mushroom with white spots'], creditTo: 'https://www.inaturalist.org/' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Red and yellow cap mushroom checker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Red Mushroom With White Spots" badges={['Checker', `${num(flyAll)} records`]} updated={shortDate(d.fetched)} schema={schema}>
      <P><B>A red mushroom with white spots is almost always a fly agaric (Amanita muscaria), a poisonous mushroom with {num(d.us.fly)} confirmed records in {withMuscaria} US states.</B> In the Southeast the look-alike with a peach to orange cap is its relative Amanita persicina, and in the Northeast the fly agaric is usually yellow to orange. Answer five questions to sort the candidates for your state.</P>
      <div className="rounded-2xl p-5 my-4" style={{ border: '2px solid #b42318', background: 'var(--bg-card)', color: 'var(--text-primary)' }}>
        <p className="font-bold mb-1">A child or a pet ate one? Call now, before symptoms start.</p>
        <p className="text-sm">Poison Control: <A href="tel:18002221222">1-800-222-1222</A>. For pets call your vet. Keep a piece of the mushroom or a photo.</p>
      </div>
      <Section>
        <H2 id="checker">Which Red or Yellow Mushroom Did You Find?</H2>
        <WfRedCheck counts={d.states} months={d.months} forms={d.forms} start={flyStates[2]?.name ?? 'Michigan'} />
      </Section>
      <Takeaways>
        <li><B>Most likely:</B> the fly agaric, {num(d.us.fly)} records. {MONTHS[peak(d.months.fly)]} is its top month nationwide.</li>
        <li><B>Southeast:</B> the peach-colored fly agaric takes its place. {peachFirst.slice(0, 3).map((s) => `${s.name} ${num(s.peach)} to ${num(s.muscaria)}`).join(', ')}.</li>
        <li><B>Yellow with white spots:</B> the yellow form of the fly agaric, {num(d.usForms.guessowii)} named records, against {num(d.usForms.flavivolvata)} of the red western form.</li>
        <li><B>Red without spots:</B> {row('chip').name.toLowerCase()} ({num(d.us.chip)}), Frost&apos;s bolete ({num(d.us.bolete)}), Jackson&apos;s slender Caesar ({num(d.us.caesar)}).</li>
        <li><B>Poisonous:</B> symptoms of the fly agaric group start within 30 minutes to 2 hours, says the North American Mycological Association.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">Red Mushrooms With White Spots and Their Look-Alikes</H2>
        <P><B>{RED.filter((r) => bad(r.status)).length} of these {RED.length} are poisonous, and none belongs on a plate.</B> Counts are confirmed US records. The yellow fly agaric is counted inside the fly agaric as well.</P>
        <Table head={['Mushroom', 'Cap and spots', 'Ring and base', 'Status', 'US records', 'Main months']}>
          {RED.map((r) => (
            <Row key={r.k} mark={r.k === 'fly'}>
              <td className={td} style={{ minWidth: 140 }}><span style={strong}>{r.name}</span><span className="block text-xs italic">{r.latin}</span><span className="block text-xs"><A href={r.src.u}>{r.src.l.replace(/^Missouri Dept\. of Conservation.*/, 'Missouri Dept. of Conservation').replace(/^Wikipedia.*/, 'Wikipedia')}</A></span></td>
              <td className={td} style={{ minWidth: 200 }}>{r.look}</td>
              <td className={td} style={{ minWidth: 130 }}>{r.ring.length > 1 ? 'Ring often missing' : r.ring[0] === 'yes' ? 'Ring' : 'No ring'}; {r.base.includes('sack') ? 'white sack' : r.base.length > 1 ? 'bulb, sometimes plain' : r.base[0] === 'bulb' ? 'bulb' : 'no bulb or sack'}; {r.under}</td>
              <td className={td}><span style={{ fontWeight: 700, color: bad(r.status) ? '#b42318' : '#8a5a00' }}>{r.status}</span></td>
              <td className={td}>{num(d.us[r.k] ?? 0)}</td>
              <td className={td} style={{ minWidth: 110 }}>{d.months[r.k] ? monthSpan(d.months[r.k]) : ''}</td>
            </Row>))}
        </Table>
        <P>For red mushrooms of every kind, see our guide to <A href="/red-mushrooms">red mushrooms</A>. Yellow ones are in <A href="/yellow-mushrooms">yellow mushrooms</A>.</P>
      </Section>
      <Section>
        <H2 id="map">Where and When Does the Fly Agaric Grow?</H2>
        <P><B>{flyStates[0].name} has the most records, {num(flyStates[0].n)}, followed by {flyStates[1].name} with {num(flyStates[1].n)}.</B> The map counts the fly agaric and the peach-colored fly agaric together. Choose a month to see where they are out.</P>
        <StateMap title="Fly agaric records by state and month" states={geo} start={flyStates[0].name} layers={layers} info={{ '*': info }} />
        <Table head={['State', 'Records', 'Top month', 'Main months']}>
          {flyStates.slice(0, 12).map((s) => (<Row key={s.name}><td className={td} style={strong}>{s.name}</td><td className={td}>{num(s.n)}</td><td className={td}>{MONTHS[peak(s.m)]}</td><td className={td}>{monthSpan(s.m)}</td></Row>))}
        </Table>
        <P>The season moves with the climate: {flyStates.slice(0, 6).map((s) => `${MONTHS[peak(s.m)]} in ${s.name}`).join(', ')}. {Object.keys(d.fly).length} states have at least one confirmed record.</P>
      </Section>
      <Section>
        <H2 id="color">Is the Fly Agaric Red or Yellow in Your State?</H2>
        <P><B>Yellow to orange in the East and Midwest, red in the West: in {yellowStates.length} states at least 9 in 10 named records are the yellow form, and in {redStates.length} western states at most 1 in 10.</B> Observers have named {num(d.usForms.guessowii)} US records to the yellow form (var. guessowii) and {num(d.usForms.flavivolvata)} to the red western form (subsp. flavivolvata). The table shows the split in states with at least 50 such records.</P>
        <Table head={['Color form named most', 'States', 'Share yellow']}>
          <Row><td className={td} style={strong}>Yellow to orange</td><td className={td}>{yellowStates.map((x) => x.name).sort().join(', ') || 'None'}</td><td className={td}>90% or more</td></Row>
          <Row><td className={td} style={strong}>Both</td><td className={td}>{mixed.map((x) => `${x.name} (${Math.round(x.share * 100)}%)`).join(', ') || 'None'}</td><td className={td}>Between 10% and 90%</td></Row>
          <Row><td className={td} style={strong}>Red</td><td className={td}>{redStates.map((x) => x.name).sort().join(', ') || 'None'}</td><td className={td}>10% or less</td></Row>
        </Table>
        <P>Most fly agaric records carry no form name, so this is a sample. A yellow cap with white warts is the same poisonous species. Yellow warts on an orange cap point to <A href={row('patches').src.u}>yellow patches</A> instead.</P>
      </Section>
      <Section>
        <H2 id="poison">How Poisonous Is a Red Mushroom With White Spots?</H2>
        <P><B>It is poisonous, but rarely deadly to people.</B> The <A href={NAMA}>North American Mycological Association</A> puts the fly agaric group under ibotenic acid and muscimol. Symptoms appear within 30 minutes to 2 hours and last for several hours: nausea and vomiting, confusion, convulsions, and drowsiness that can end in a coma-like sleep. The same page reports no reliably documented human deaths from these toxins in the past 100 years.</P>
        <P>Pets are another matter. The association says dogs and especially cats can die from these toxins. Read <A href="/dog-ate-mushroom">what to do if a dog ate a mushroom</A>, <To slug="/can-dogs-eat-mushrooms">can dogs eat mushrooms</To> and <To slug="/can-cats-eat-mushrooms">can cats eat mushrooms</To>. Our <A href="/amanita-muscaria">fly agaric guide</A> shows every part of the mushroom.</P>
      </Section>
      <Section>
        <H2 id="no-spots">What If the Red Cap Has No Spots?</H2>
        <P><B>First check whether rain removed them.</B> Age and rain fade the red and knock the warts off a fly agaric. Then look at the stem and under the cap:</P>
        <Bullets>
          <li><B>White sack at the base, yellow gills and stem:</B> {row('caesar').name} ({num(d.us.caesar)} records). It can be confused with the fly agaric and the death cap.</li>
          <li><B>White stem that snaps like chalk, no ring:</B> a red russula. The {row('russula').name.toLowerCase().replace(' (sickener)', '')} causes vomiting.</li>
          <li><B>Pores instead of gills, blue bruises:</B> {row('bolete').name} ({num(d.us.bolete)} records). &quot;Pores of red may put you to bed&quot; is the Missouri guide&apos;s rule for red-pored boletes.</li>
          <li><B>Small, on wood chips:</B> {row('chip').name.toLowerCase()} ({num(d.us.chip)} records), {num(d.states.California?.chip ?? 0)} of them in California.</li>
          <li><B>No ring, powdery stem, Southeast:</B> {row('ringless').name.toLowerCase()} ({num(d.us.ringless)} records), top month {MONTHS[peak(d.months.ringless)]}. Its pale warts wash off in rain too.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Records:</B> research grade observations on <A href="https://www.inaturalist.org/">iNaturalist</A> by state and month, observed up to {longDate(d.fetched)} and read that day.</li>
          <li><B>Features:</B> {Array.from(new Map(RED.map((r) => [r.src.u, r.src])).values()).map((s, i) => (<span key={s.u}>{i ? ', ' : ''}<A href={s.u}>{s.l}</A></span>))}.</li>
          <li><B>Poisoning:</B> <A href={NAMA}>North American Mycological Association, mushroom poisoning syndromes</A>.</li>
          <li><B>Limits:</B> the checker knows {RED.length} kinds. Many red russulas, waxcaps and boletes are not in it. Counts follow where people take photos, and species that need a microscope are undercounted.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Look, photograph, and leave it.</B> Upload your photos to the <A href="/">free mushroom identifier</A> for a second opinion. No mushroom on this page should be eaten, and only an expert with the mushroom in hand can name it for certain.</P>
    </ToolShell>
  )
}

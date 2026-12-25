import ToolShell from '@/components/tools/ToolShell'
import CountyMap from '@/components/tools/CountyMap'
import PrimeBanner from '@/components/blog/PrimeBanner'
import raw from '@/lib/data/g5-chanterelle.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { MONTHS } from '@/lib/state-mushrooms'
import { TOOL_TITLES, liveToolTitle } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type St = { w: number; h: number; total: number; counties: { n: string; d: string; r: number; m: number | null }[]; start: number; q1: number; mid: number; q3: number; end: number; months: number[]; years: { y: number; n: number; start: number; mid: number; end: number }[]; species: { t: string; n: number }[] }
const data = raw as unknown as { fetched: string; states: Record<string, St> }
const num = (n: number) => n.toLocaleString('en-US')
const day = (n: number, short = false) => new Date(Date.UTC(2027, 0, n)).toLocaleDateString('en-US', { month: short ? 'short' : 'long', day: 'numeric', timeZone: 'UTC' })
const COMMON: Record<string, string> = { 'Cantharellus formosus': 'Pacific golden chanterelle', 'Cantharellus subalbidus': 'White chanterelle', 'Cantharellus roseocanus': 'Rainbow chanterelle', 'Cantharellus cascadensis': 'Cascade chanterelle', 'Cantharellus cinnabarinus': 'Cinnabar chanterelle', 'Cantharellus lateritius': 'Smooth chanterelle', 'Cantharellus chicagoensis': 'Chicago chanterelle', 'Cantharellus minor': 'Small chanterelle', 'Cantharellus flavolateritius': 'Yellow smooth chanterelle', 'Cantharellus phasmatis': 'Ghost chanterelle', 'Cantharellus appalachiensis': 'Appalachian chanterelle' }
/* Trees each group grows with, in plain words. */
const TREES: Record<string, string> = { Missouri: 'oak and hickory woods, often on mossy slopes and along creeks', Ohio: 'oak, beech and hemlock woods, above all in the hills of the southeast', Oregon: 'second-growth Douglas fir and western hemlock in the Coast Range and on the west side of the Cascades' }

function build(state: string, slug: string) {
  const s = data.states[state]; const title = TOOL_TITLES[slug]; const checked = longDate(data.fetched)
  const ranked = [...s.counties].filter((c) => c.r).sort((a, b) => b.r - a.r)
  const dated = s.counties.filter((c): c is typeof c & { m: number } => c.m != null).sort((a, b) => a.m - b.m)
  const best = s.months.indexOf(Math.max(...s.months))
  const early = [...s.years].sort((a, b) => a.mid - b.mid)[0]; const late = [...s.years].sort((a, b) => b.mid - a.mid)[0]
  const description = `Chanterelle season in ${state}: most finds fall ${day(s.start, true)} to ${day(s.end, true)}, middle ${day(s.mid, true)}. County map of ${num(s.total)} dated records, the species that grow there and the poisonous look-alike.`
  const faq: Faq[] = [
    { q: `When is chanterelle season in ${state}?`, a: `Most chanterelles in ${state} are found between ${day(s.start)} and ${day(s.end)}. The middle date of ${num(s.total)} dated records is ${day(s.mid)}, and ${MONTHS[best]} is the busiest month.` },
    { q: `Where do chanterelles grow in ${state}?`, a: `On the ground in ${TREES[state]}. By records, ${ranked.slice(0, 4).map((c) => `${c.n} (${num(c.r)})`).join(', ')} lead the counties. They grow from soil, never from wood.` },
    { q: `What kinds of chanterelles grow in ${state}?`, a: `${s.species.slice(0, 4).map((x) => `${COMMON[x.t] ?? x.t} (${x.t}, ${num(x.n)} records)`).join(', ')}. Many records stop at the genus because several golden species look alike.` },
    { q: 'What looks like a chanterelle but is poisonous?', a: "The jack-o'-lantern. It is orange, grows in dense clusters from wood or buried roots, and has thin, sharp gills that peel away. A chanterelle has blunt, forked ridges that run into the stem and grows singly or scattered from soil." },
    { q: 'How soon after rain do chanterelles come up?', a: 'Hunters usually look one to two weeks after a good soaking rain in warm weather. They grow slowly and can stand for weeks, so a patch is worth a second visit.' },
  ]
  return { s, title, checked, ranked, dated, best, early, late, description, faq }
}
export const chanterelleStateMetadata = (state: string, slug: string) => { const d = build(state, slug); return toolMetadata(slug, d.title, d.description) }

export default function ChanterellePage({ state, slug, guide }: { state: string; slug: string; guide?: string }) {
  const d = build(state, slug); const { s } = d
  const crumb = `Chanterelles in ${state}`
  const lo = Math.min(...s.years.map((y) => y.start)); const hi = Math.max(...s.years.map((y) => y.end)); const x = (n: number) => ((n - lo) / (hi - lo)) * 100
  const others = Object.entries(data.states).sort((a, b) => a[1].mid - b[1].mid)
  const schema = toolSchema({ slug, title: d.title, description: d.description, modified: data.fetched, crumb, faq: d.faq, dataset: { name: `Chanterelle records in ${state} by county`, description: d.description, variables: ['Records per county', 'Middle date of the season', 'Season by year'], keywords: [`chanterelle mushrooms in ${state}`, `chanterelle season ${state}`], creditTo: 'https://www.inaturalist.org/taxa/47348' } })
  return (
    <ToolShell slug={slug} h1={d.title} crumb={crumb} badges={['Season Data', `${num(s.total)} records`]} updated={shortDate(data.fetched)} schema={schema}>
      <P><B>Chanterelle season in {state} runs from about {day(s.start)} to {day(s.end)}, with the middle on {day(s.mid)}.</B> That comes from {num(s.total)} dated chanterelle photos in {d.ranked.length} of the state&apos;s {s.counties.length} counties. Look in {TREES[state]}.</P>
      <Takeaways>
        <li><B>Season:</B> 80% of finds fall between {day(s.start)} and {day(s.end)}, half between {day(s.q1)} and {day(s.q3)}.</li>
        <li><B>Top counties:</B> {d.ranked.slice(0, 4).map((c) => `${c.n} (${num(c.r)})`).join(', ')}.</li>
        <li><B>Main species:</B> {s.species.slice(0, 3).map((q) => COMMON[q.t] ?? q.t).join(', ')}.</li>
        <li><B>Year to year:</B> the middle date ranged from {day(d.early.mid)} ({d.early.y}) to {day(d.late.mid)} ({d.late.y}).</li>
        <li><B>Look-alike:</B> jack-o&apos;-lanterns are orange, poisonous and grow from wood.</li>
      </Takeaways>
      <Section><H2 id="map">{state} Chanterelle Map by County</H2><P><B>Darker counties have more records.</B> Tap one for its count and the middle of its own season.</P>
        <CountyMap state={state} what="chanterelle" w={s.w} h={s.h} start={d.ranked[0].n} counties={s.counties.map((c) => ({ n: c.n, d: c.d, r: c.r, m: c.m ? day(c.m) : null, f: null }))} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="counties">Which {state} Counties Have the Most Chanterelle Records?</H2>
        <Table head={['County', 'Records', 'Share of state', 'Middle of season']}>{d.ranked.slice(0, 15).map((c) => (<Row key={c.n}><td className={td} style={strong}>{c.n}</td><td className={td}>{num(c.r)}</td><td className={td}>{((c.r / s.total) * 100).toFixed(1)}%</td><td className={td}>{c.m ? day(c.m) : 'Too few records'}</td></Row>))}</Table>
        {d.dated.length > 4 && <P>Among counties with at least 10 records, {d.dated[0].n} reaches its middle date first ({day(d.dated[0].m)}) and {d.dated[d.dated.length - 1].n} last ({day(d.dated[d.dated.length - 1].m)}).</P>}
      </Section>
      <Section>
        <H2 id="species">Which Chanterelles Grow in {state}?</H2>
        <Table head={['Species', 'Latin name', 'Records']}>{s.species.map((q) => (<Row key={q.t}><td className={td} style={strong}>{COMMON[q.t] ?? 'No common name in use'}</td><td className={td}><i>{q.t}</i></td><td className={td}>{num(q.n)}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="years">Early and Late Chanterelle Years in {state}</H2>
        <P><B>Rain moves the season more than the calendar does.</B> Each bar runs from the first 10% of finds to the last 10%, and the dark mark is the middle.</P>
        <div className="rounded-2xl p-4 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          {s.years.map((y) => (<div key={y.y} className="flex items-center gap-3 py-1 text-sm"><span className="w-12 font-semibold" style={{ color: 'var(--text-primary)' }}>{y.y}</span><span className="relative flex-1" style={{ height: 16, background: 'var(--bg-secondary)', borderRadius: 4 }}><span className="absolute" style={{ left: `${x(y.start)}%`, width: `${x(y.end) - x(y.start)}%`, top: 3, height: 10, background: '#e8913a', borderRadius: 4 }} /><span className="absolute" style={{ left: `calc(${x(y.mid)}% - 2px)`, width: 4, top: 0, height: 16, background: '#14532d', borderRadius: 2 }} /></span><span className="w-32 text-right text-xs" style={{ color: 'var(--text-muted)' }}>{day(y.mid, true)} ({num(y.n)} finds)</span></div>))}
          <div className="flex justify-between text-xs mt-1 pl-14" style={{ color: 'var(--text-faint)', paddingRight: 140 }}><span>{day(lo, true)}</span><span>{day(hi, true)}</span></div>
        </div>
      </Section>
      <Section>
        <H2 id="lookalike">Chanterelle or Jack-o&apos;-Lantern?</H2>
        <Table head={['Check', 'Chanterelle', "Jack-o'-lantern"]}>{[['Underside', 'Blunt, forked ridges that look melted into the cap', 'Thin, sharp gills you can bend and peel'], ['Where it grows', 'Single or scattered, from soil', 'In a dense cluster, from wood or buried roots'], ['Inside', 'Pale, like string cheese', 'Orange all the way through'], ['Smell', 'Often fruity, like apricot', 'No fruity smell']].map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td></Row>))}</Table>
        <P>The <A href="/cantharellus-cibarius">chanterelle guide</A> and the <A href="/omphalotus-illudens">jack-o&apos;-lantern guide</A> show both with photos.</P>
      </Section>
      <Section>
        <H2 id="compare">How Does {state} Compare?</H2>
        <Table head={['State', 'First 10% of finds', 'Middle', 'Last 10% begins', 'Records']}>{others.map(([n, o]) => { const sl = `/chanterelle-season-${n.toLowerCase()}`; return (<Row key={n} mark={n === state}><td className={td} style={strong}>{n !== state && liveToolTitle(sl) ? <A href={sl}>{n}</A> : n}</td><td className={td}>{day(o.start)}</td><td className={td}>{day(o.mid)}</td><td className={td}>{day(o.end)}</td><td className={td}>{num(o.total)}</td></Row>) })}</Table>
        {liveToolTitle('/chanterelle-season-map') && <P>For every other state, open the <A href="/chanterelle-season-map">chanterelle season map</A>.</P>}
      </Section>
      <Section>
        <H2 id="method">How Were These Dates Worked Out?</H2>
        <Bullets>
          <li><B>Source:</B> all {num(s.total)} Cantharellus observations in {state} with a photo, date and place on <A href="https://www.inaturalist.org/taxa/47348">iNaturalist</A>, read on {d.checked}, including finds that wait for a second identification.</li>
          <li><B>More people, more records:</B> counties with cities and trails rank high. A county with none may still have chanterelles.</li>
          <li><B>Private spots:</B> counties only, never coordinates.</li>
          <li><B>Permission:</B> ask the land manager. Rules differ between state forests, parks and private land.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={d.faq} /></Section>
      <Section><H2 id="safety">Final Safety Reminder</H2><P>Jack-o&apos;-lanterns fool people every summer. Check the underside and the base of every single mushroom{guide ? <>, compare it with our <A href={guide}>{state} mushroom guide</A></> : null}, use the <A href="/">free mushroom identifier</A> for a first opinion, and have a local expert confirm a new find before anyone eats it.</P></Section>
    </ToolShell>
  )
}

import ToolShell from '@/components/tools/ToolShell'
import CountyMap from '@/components/tools/CountyMap'
import PrimeBanner from '@/components/blog/PrimeBanner'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import raw from '@/lib/data/g5-poison.json'
import { Section, H2, H3, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { MONTHS, monthSpan } from '@/lib/state-mushrooms'
import { TOOL_TITLES, liveToolTitle } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type Sp = { t: string; c: string | null; g: string; m: number[]; n: number; id: number | null }
type St = { w: number; h: number; total: number; deadly: number; counties: { n: string; d: string; r: number; x: number }[]; species: Sp[]; months: number[]; placeId: number }
const data = raw as unknown as { fetched: string; states: Record<string, St> }
const num = (n: number) => n.toLocaleString('en-US')
const NAMA = 'https://namyco.org/interests/toxicology/mushroom-poisoning-syndromes/'
const GROUP: Record<string, { name: string; onset: string; what: string; act: string }> = {
  amatoxin: { name: 'Amatoxins: liver and kidney damage', onset: '6 to 24 hours', what: 'Nothing for hours, then severe vomiting and diarrhea, a false recovery, and liver failure.', act: 'Emergency room at once, even without symptoms.' },
  gyromitrin: { name: 'Gyromitrin: false morels', onset: 'Hours, often 6 or more', what: 'Vomiting, headache and dizziness, in bad cases liver damage and seizures.', act: 'Call Poison Control and go in.' },
  muscimol: { name: 'Muscimol and ibotenic acid: fly agaric group', onset: '30 minutes to 2 hours', what: 'Confusion, twitching, agitation, then deep sleep.', act: 'Call Poison Control. Children need a hospital.' },
  gut: { name: 'Gut irritants', onset: '20 minutes to 4 hours', what: 'Cramps, vomiting and diarrhea, sometimes violent.', act: 'Call Poison Control. If the sickness starts after 6 hours, treat it as amatoxin.' },
  other: { name: 'Other toxins', onset: 'Varies', what: 'Blood cell damage or nerve signs, depending on the species.', act: 'Call Poison Control.' },
}
const GUIDE: Record<string, string> = { 'Amanita phalloides': '/death-cap-mushroom-identification', 'Amanita bisporigera': '/amanita-bisporigera-destroying-angel', 'Galerina marginata': '/galerina-marginata', 'Amanita muscaria': '/amanita-muscaria', 'Omphalotus illudens': '/omphalotus-illudens', 'Chlorophyllum molybdites': '/chlorophyllum-molybdites', 'Scleroderma citrinum': '/scleroderma-citrinum', 'Hypholoma fasciculare': '/hypholoma-fasciculare', 'Agaricus xanthodermus': '/agaricus-xanthodermus', 'Gyromitra esculenta': '/gyromitra-esculenta', 'Leucocoprinus birnbaumii': '/yellow-mushroom-in-potted-plant' }
const nm = (s: Sp) => (s.c ? s.c.charAt(0).toUpperCase() + s.c.slice(1) : s.t)

function build(state: string, slug: string) {
  const s = data.states[state]
  const title = TOOL_TITLES[slug]; const checked = longDate(data.fetched)
  const dead = s.species.filter((x) => x.g === 'amatoxin')
  const best = s.months.indexOf(Math.max(...s.months))
  const dm = MONTHS.map((_, i) => dead.reduce((n, x) => n + x.m[i], 0)); const dbest = dm.indexOf(Math.max(...dm))
  const ranked = [...s.counties].filter((c) => c.r).sort((a, b) => b.r - a.r)
  const deadC = [...s.counties].filter((c) => c.x).sort((a, b) => b.x - a.x)
  const quarter = [...s.months.map((n, i) => ({ n, i }))].sort((a, b) => b.n - a.n).slice(0, 3)
  const share = Math.round((quarter.reduce((n, x) => n + x.n, 0) / s.total) * 100)
  const description = `Poisonous mushrooms in ${state}: ${s.species.length} toxic species mapped by county from ${num(s.total)} confirmed finds, ${dead.length} of them deadly, with the months they appear and how fast each kind makes you sick.`
  const faq: Faq[] = [
    { q: `What poisonous mushrooms grow in ${state}?`, a: `The toxic species confirmed most often are ${s.species.slice(0, 5).map((x) => `${nm(x)} (${x.t}, ${num(x.n)} records)`).join(', ')}. Our data covers ${s.species.length} well-documented species. Many others are harmful or untested.` },
    { q: `Are there deadly mushrooms in ${state}?`, a: `Yes. ${dead.map((x) => `${nm(x)} (${x.t}, ${num(x.n)})`).join(', ')} ${dead.length > 1 ? 'have' : 'has'} been confirmed, in ${deadC.length} counties. ${deadC.length ? `${deadC[0].n} County has the most records.` : ''} All of them hold amatoxins, which destroy the liver.` },
    { q: `When do poisonous mushrooms appear in ${state}?`, a: `${MONTHS[best]} has the most records of toxic species, and ${quarter.map((x) => MONTHS[x.i]).join(', ')} together hold ${share}%. The deadly species peak in ${MONTHS[dbest]}.` },
    { q: 'What should I do if someone ate a wild mushroom?', a: 'Call Poison Control at 1-800-222-1222 right away. It is free and open day and night. Call 911 if the person has collapsed, has a seizure or cannot breathe. Keep a piece of the mushroom in a paper bag, or take photos. Do not wait for symptoms, because the deadliest kinds start late.' },
    { q: 'Is it dangerous to touch a poisonous mushroom?', a: 'No. The toxins in these species work only when they are eaten. Wash your hands after handling them and keep small children and pets away.' },
    { q: `Which yard mushrooms in ${state} are poisonous?`, a: `The one to know on open lawns is the green-spored parasol (Chlorophyllum molybdites)${(() => { const c = s.species.find((x) => x.t === 'Chlorophyllum molybdites'); return c ? `, with ${num(c.n)} records in ${state}` : '' })()}. In mulch and wood chips, watch for deadly galerina.` },
  ]
  return { s, title, checked, dead, best, dbest, ranked, deadC, quarter, share, description, faq }
}
export const poisonStateMetadata = (state: string, slug: string) => { const d = build(state, slug); return toolMetadata(slug, d.title, d.description) }

export default function PoisonStatePage({ state, slug, guide }: { state: string; slug: string; guide?: string }) {
  const d = build(state, slug); const { s } = d
  const crumb = `Poisonous Mushrooms in ${state}`
  const groups = Object.keys(GROUP).filter((g) => s.species.some((x) => x.g === g))
  const schema = toolSchema({ slug, title: d.title, description: d.description, modified: data.fetched, crumb, faq: d.faq, dataset: { name: `Poisonous mushroom records in ${state} by county`, description: d.description, variables: ['Confirmed records per species', 'Records per county', 'Records per month'], keywords: [`poisonous mushrooms in ${state}`, `toxic mushrooms in ${state}`], creditTo: 'https://www.inaturalist.org/' } })
  const max = Math.max(...s.months); const dm = MONTHS.map((_, i) => d.dead.reduce((n, x) => n + x.m[i], 0))
  const page = `/mushrooms-in-${state.toLowerCase().replace(/ /g, '-')}`
  return (
    <ToolShell slug={slug} h1={d.title} crumb={crumb} badges={['Safety Data', `${num(s.total)} records`]} updated={shortDate(data.fetched)} schema={schema}>
      <div className="rounded-2xl p-5 mb-6" style={{ border: '2px solid #b42318', background: 'var(--bg-card)' }}><p className="text-sm" style={{ color: 'var(--text-primary)' }}><strong style={{ color: '#b42318' }}>Someone ate a wild mushroom?</strong> Call Poison Control at <a href="tel:+18002221222" className="font-bold underline">1-800-222-1222</a> now, before symptoms start. Free, day and night.</p></div>
      <P><B>{s.species.length} well-documented poisonous mushrooms have been confirmed in {state}, and {d.dead.length} of them can kill.</B> We mapped {num(s.total)} confirmed iNaturalist records by county and month. The deadly ones have turned up in {d.deadC.length} of the state&apos;s {s.counties.length} counties, most often in {MONTHS[d.dbest]}.</P>
      <Takeaways>
        <li><B>Most recorded:</B> {s.species.slice(0, 3).map((x) => `${nm(x)} (${num(x.n)})`).join(', ')}.</li>
        <li><B>Deadly:</B> {d.dead.map((x) => `${nm(x)} (${num(x.n)})`).join(', ')}.</li>
        <li><B>Riskiest months:</B> {d.quarter.map((x) => MONTHS[x.i]).join(', ')}, {d.share}% of all toxic finds.</li>
        <li><B>The six hour rule:</B> sickness that starts more than six hours after a meal can mean amatoxins. Go to an emergency room.</li>
      </Takeaways>
      <Section><H2 id="map">Poisonous Mushroom Map of {state} by County</H2><P><B>Darker counties have more confirmed records of toxic species.</B> Tap a county to see how many were deadly ones.</P>
        <CountyMap state={state} what="poisonous mushroom" w={s.w} h={s.h} start={d.ranked[0].n} counties={s.counties.map((c) => ({ n: c.n, d: c.d, r: c.r, m: null, f: null }))} extra={{ label: 'Deadly species', by: Object.fromEntries(s.counties.map((c) => [c.n, c.x])) }} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="list">List of Poisonous Mushrooms in {state}</H2>
        <P><B>We sorted the species by what they do to the body, because the time until symptoms start decides how dangerous a case is.</B></P>
        {groups.map((g) => (
          <div key={g}>
            <H3>{GROUP[g].name}</H3>
            <P><B>{/^var/i.test(GROUP[g].onset) ? 'Onset varies' : `Starts after ${GROUP[g].onset.toLowerCase()}`}.</B> {GROUP[g].what} {GROUP[g].act}</P>
            <Table head={['Mushroom', 'Records', 'Main months']}>{s.species.filter((x) => x.g === g).map((x) => (<Row key={x.t}><td className={td}><span style={strong}>{GUIDE[x.t] ? <A href={GUIDE[x.t]}>{nm(x)}</A> : nm(x)}</span>{x.c ? <span className="block text-xs italic">{x.t}</span> : null}</td><td className={td}>{num(x.n)}</td><td className={td}>{monthSpan(x.m)}</td></Row>))}</Table>
          </div>))}
        <div className="not-prose"><IdentifyBanner /></div>
      </Section>
      <Section>
        <H2 id="months">When Are Poisonous Mushrooms Out in {state}?</H2>
        <div className="rounded-2xl p-4 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          {MONTHS.map((m, i) => (<div key={m} className="flex items-center gap-3 py-1 text-sm"><span className="w-24" style={{ color: 'var(--text-primary)' }}>{m}</span><span className="flex-1 flex" style={{ height: 14 }}><span style={{ width: `${(dm[i] / max) * 100}%`, background: '#a83a16' }} /><span style={{ width: `${((s.months[i] - dm[i]) / max) * 100}%`, background: '#f0b75e' }} /></span><span className="w-24 text-right text-xs" style={{ color: 'var(--text-muted)' }}>{num(s.months[i])}, {num(dm[i])} deadly</span></div>))}
        </div>
      </Section>
      <Section>
        <H2 id="counties">{state} Counties With the Most Records</H2>
        <Table head={['County', 'Toxic species records', 'Deadly species records']}>{d.ranked.slice(0, 12).map((c) => (<Row key={c.n}><td className={td} style={strong}>{c.n}</td><td className={td}>{num(c.r)}</td><td className={td}>{num(c.x)}</td></Row>))}</Table>
        <P>Counties with cities and busy trails log more finds. A county with none is not free of poisonous mushrooms.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Records:</B> research grade observations of 30 or so documented toxic species on <A href={`https://www.inaturalist.org/observations?place_id=${s.placeId}&iconic_taxa=Fungi&quality_grade=research`}>iNaturalist</A>, read on {d.checked}.</li>
          <li><B>Onset times and effects:</B> the <A href={NAMA}>North American Mycological Association&apos;s list of poisoning syndromes</A>.</li>
          <li><B>Not complete:</B> small brown Inocybe and Cortinarius species, many of them toxic, are rarely confirmed from photos and are missing here.</li>
          <li><B>Never use this list to decide that a mushroom is fine to eat.</B></li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={d.faq} /></Section>
      <Section><H2 id="safety">Final Safety Reminder</H2><P>No rule of thumb sorts poisonous mushrooms from the rest: not color, not insects, not a silver spoon. Compare a find with the <A href="/top-10-poisonous-mushroom-identification">ten most poisonous mushrooms</A>{guide ? <> and our <A href={guide}>{state} mushroom guide</A></> : null}{liveToolTitle(page) ? <>, see what else is out in <A href={page}>{state} by month</A></> : null}, run photos through the <A href="/">free mushroom identifier</A>, and let a local expert have the last word.</P></Section>
    </ToolShell>
  )
}

import ToolShell from '@/components/tools/ToolShell'
import CountyMap from '@/components/tools/CountyMap'
import To from '@/components/tools/g5/To'
import PrimeBanner from '@/components/blog/PrimeBanner'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import raw from '@/lib/data/g6-poison.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { MONTHS, monthSpan } from '@/lib/state-mushrooms'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type Sp = { t: string; c: string | null; g: string; m: number[]; n: number; top: string | null }
type Twin = { k: string; e: string; p: string; em: number[]; pm: number[]; clash: number[]; tell: string }
type Odd = { t: string; c: string | null; n: number; x: number }
type St = { odd: Odd[]; rare: Odd[]; w: number; h: number; total: number; deadly: number; counties: { n: string; d: string; r: number; x: number }[]; species: Sp[]; months: number[]; placeId: number; twins: Twin[] }
const data = raw as unknown as { fetched: string; seasonFetched: string; rate: Record<string, { p: number; d: number }>; states: Record<string, St> }
const num = (n: number) => n.toLocaleString('en-US')
const NAMA = 'https://namyco.org/interests/toxicology/mushroom-poisoning-syndromes/'
const KIND: Record<string, string> = { amatoxin: 'Deadly', gyromitrin: 'False morel toxin', muscimol: 'Brain', gut: 'Stomach', other: 'Blood or nerves' }
const GUIDE: Record<string, string> = { 'Amanita phalloides': '/death-cap-mushroom-identification', 'Amanita bisporigera': '/amanita-bisporigera-destroying-angel', 'Amanita ocreata': '/amanita-ocreata', 'Galerina marginata': '/galerina-marginata', 'Amanita muscaria': '/amanita-muscaria', 'Omphalotus illudens': '/omphalotus-illudens', 'Chlorophyllum molybdites': '/chlorophyllum-molybdites', 'Scleroderma citrinum': '/scleroderma-citrinum', 'Hypholoma fasciculare': '/hypholoma-fasciculare', 'Agaricus xanthodermus': '/agaricus-xanthodermus', 'Gyromitra esculenta': '/gyromitra-esculenta', 'Leucocoprinus birnbaumii': '/yellow-mushroom-in-potted-plant' }
const TWIN_PAGE: Record<string, string> = { chanterelle: '/false-chanterelle-vs-chanterelle', honey: '/honey-mushroom-look-alikes', puffball: '/puffball-mushroom-look-alikes', matsutake: '/matsutake-look-alikes' }
const nm = (s: { t: string; c: string | null }) => (s.c ? s.c.charAt(0).toUpperCase() + s.c.slice(1) : s.t)
const county = (n: string) => (/ city$/.test(n) ? n : `${n} County`)
const list = (a: string[]) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`)

function build(state: string, slug: string) {
  const s = data.states[state]; const title = TOOL_TITLES[slug]
  const dead = s.species.filter((x) => x.g === 'amatoxin')
  const dm = MONTHS.map((_, i) => dead.reduce((n, x) => n + x.m[i], 0)); const dbest = dm.indexOf(Math.max(...dm)); const best = s.months.indexOf(Math.max(...s.months))
  const ranked = [...s.counties].filter((c) => c.r).sort((a, b) => b.r - a.r); const deadC = [...s.counties].filter((c) => c.x).sort((a, b) => b.x - a.x)
  const twins = [...s.twins].sort((a, b) => b.clash.length - a.clash.length || Math.max(...b.pm) - Math.max(...a.pm)); const tight = twins[0]
  const rate = Object.entries(data.rate).sort((a, b) => b[1].d - a[1].d); const place = rate.findIndex(([n]) => n === state) + 1; const me = data.rate[state]
  const danger = MONTHS.map((_, i) => s.twins.filter((t) => t.clash.includes(i)).length); const peakClash = danger.indexOf(Math.max(...danger))
  const description = `Poisonous mushrooms in ${state}, mapped by county from ${num(s.total)} confirmed finds: ${s.species.length} toxic species, ${dead.length} deadly, and the months when edible look-alikes are out too.`
  const faq: Faq[] = [
    { q: `What is the most common poisonous mushroom in ${state}?`, a: `${nm(s.species[0])} (${s.species[0].t}), with ${num(s.species[0].n)} confirmed records in the state${s.species[0].top ? `, most of them from ${county(s.species[0].top)}` : ''}. ${nm(s.species[1])} is second with ${num(s.species[1].n)}.` },
    { q: `Are there deadly mushrooms in ${state}?`, a: `Yes. ${list(dead.map((x) => `${nm(x)} (${num(x.n)} records)`))} ${dead.length > 1 ? 'hold' : 'holds'} amatoxins, which destroy the liver. They have been confirmed in ${deadC.length} ${state === 'Virginia' ? 'counties and cities' : 'counties'}, with the most in ${county(deadC[0].n)}, and peak in ${MONTHS[dbest]}.` },
    { q: `Which edible mushroom in ${state} has the most dangerous twin?`, a: `By timing, ${tight.e.toLowerCase()}. They share ${list(tight.clash.map((i) => MONTHS[i]))} with ${tight.p.toLowerCase()}.` },
    { q: `Is ${state} worse than other states for deadly mushrooms?`, a: `Out of every 1,000 mushroom records in ${state}, ${me.d} are deadly species. That ranks ${place} of the 20 states we compared. ${rate[0][0]} is first with ${rate[0][1].d}.` },
    { q: 'What should I do if someone ate a wild mushroom?', a: 'Call Poison Control at 1-800-222-1222 at once, day or night, without waiting for symptoms. Call 911 for a collapse, a seizure or trouble breathing. Keep a piece of the mushroom in a paper bag, or photograph it from above and below.' },
  ]
  const calendar = MONTHS.map((m, i) => { const top = [...s.species].sort((a, b) => b.m[i] - a.m[i])[0]; return { m, n: s.months[i], top: top.m[i] ? top : null, k: top.m[i], d: dm[i] } })
  const share = s.counties.filter((c) => c.r >= 40).map((c) => ({ ...c, p: Math.round((c.x / c.r) * 100) })).sort((a, b) => b.p - a.p || b.r - a.r)
  return { s, calendar, share, title, dead, dm, dbest, best, ranked, deadC, twins, rate, place, me, peakClash, danger, description, faq }
}
export const poisonStateMetadata = (state: string, slug: string) => { const d = build(state, slug); return toolMetadata(slug, d.title, d.description) }

export default function PoisonStatePage({ state, slug, guide }: { state: string; slug: string; guide?: string }) {
  const d = build(state, slug); const { s } = d; const crumb = `Poisonous Mushrooms in ${state}`; const checked = longDate(data.fetched)
  const schema = toolSchema({ slug, title: d.title, description: d.description, modified: data.fetched, crumb, faq: d.faq, dataset: { name: `Poisonous mushroom records in ${state} by county and month`, description: d.description, variables: ['Confirmed records per species', 'Records per county', 'Months shared with edible look-alikes'], keywords: [`poisonous mushrooms in ${state}`, `toxic mushrooms in ${state}`], creditTo: 'https://www.inaturalist.org/' } })
  const page = `/mushrooms-in-${state.toLowerCase().replace(/ /g, '-')}`; const maxD = d.rate[0][1].d
  return (
    <ToolShell slug={slug} h1={d.title} crumb={crumb} badges={['Safety Data', `${num(s.total)} records`]} updated={shortDate(data.fetched)} schema={schema}>
      <div className="rounded-2xl p-5 mb-6" style={{ border: '2px solid #b42318', background: 'var(--bg-card)' }}><p className="text-sm" style={{ color: 'var(--text-primary)' }}><strong style={{ color: '#b42318' }}>Someone ate a wild mushroom?</strong> Call Poison Control at <a href="tel:+18002221222" className="font-bold underline">1-800-222-1222</a> now, before symptoms start. Free, day and night.</p></div>
      <P><B>{state} has {s.species.length} well-documented poisonous mushrooms on record, and {d.dead.length} of them can kill.</B> {nm(s.species[0])} is the one people find most. We mapped {num(s.total)} confirmed finds by county, then checked which edible mushrooms are out in the same weeks as a poisonous twin.</P>
      <Takeaways>
        <li><B>Found most:</B> {list(s.species.slice(0, 3).map((x) => `${nm(x)} (${num(x.n)})`))}.</li>
        <li><B>Deadly in {state}:</B> {list(d.dead.map((x) => `${nm(x)} (${num(x.n)})`))}, peaking in {MONTHS[d.dbest]}.</li>
        <li><B>Most mix-up risk:</B> {MONTHS[d.peakClash]}, when {d.danger[d.peakClash]} of the {s.twins.length} edible kinds below share the woods with a poisonous twin.</li>
        <li><B>Against other states:</B> {d.me.d} of every 1,000 mushroom records here are deadly species, number {d.place} of 20 states.</li>
        <li><B>Late sickness is the worst sign:</B> trouble that starts 6 hours or more after a meal needs an emergency room.</li>
      </Takeaways>
      <Section>
        <H2 id="map">Where Are Poisonous Mushrooms Found in {state}?</H2>
        <P><B>{list(d.ranked.slice(0, 3).map((c) => county(c.n)))} have the most confirmed finds.</B> Tap the map for any other place, with its deadly species counted apart. Records follow people, so a pale county may only be a quiet one.</P>
        <CountyMap state={state} what="poisonous mushroom" w={s.w} h={s.h} start={d.ranked[0].n} counties={s.counties.map((c) => ({ n: c.n, d: c.d, r: c.r, m: null, f: null }))} extra={{ label: 'Deadly species', by: Object.fromEntries(s.counties.map((c) => [c.n, c.x])) }} />
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="twins">Which Edible Mushrooms Have a Poisonous Twin at the Same Time?</H2>
        <P><B>In {state} the closest overlap is {d.twins[0].e.toLowerCase()} and {d.twins[0].p.toLowerCase()}, together in {list(d.twins[0].clash.map((i) => MONTHS[i]))}.</B> Each strip shows January to December from {state} records. Green is the edible, red is the twin, and the outlined months have both.</P>
        <div className="space-y-4 mb-4">
          {d.twins.map((t, i) => { const me = Math.max(...t.em), mp = Math.max(...t.pm); return (
            <div key={t.k} className="rounded-2xl p-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <p className="text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{t.e} and {t.p.toLowerCase()}</p>
              <div role="img" aria-label={`${t.e} and ${t.p}: both out in ${t.clash.length ? list(t.clash.map((i) => MONTHS[i])) : 'no month in common'}`} className="grid gap-1" style={{ gridTemplateColumns: 'repeat(12, minmax(0, 1fr))' }}>
                {MONTHS.map((m, i) => (<div key={m} className="rounded-md p-1 text-center" style={{ border: t.clash.includes(i) ? '2px solid var(--text-primary)' : '2px solid transparent', background: 'var(--bg-secondary)' }}><div className="flex items-end justify-center gap-0.5" style={{ height: 34 }}><span style={{ width: 7, height: `${Math.max(t.em[i] ? 6 : 0, (t.em[i] / me) * 100)}%`, background: '#2f7d4f' }} /><span style={{ width: 7, height: `${Math.max(t.pm[i] ? 6 : 0, (t.pm[i] / mp) * 100)}%`, background: '#b42318' }} /></div><span className="text-[10px]" style={{ color: 'var(--text-faint)' }}>{m[0]}</span></div>))}
              </div>
              <p className="text-sm mt-3" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>{t.clash.length ? `Both out in ${list(t.clash.map((i) => MONTHS[i]))}.` : 'Rarely out together here.'}</strong> {i < 2 || !TWIN_PAGE[t.k] ? `${t.tell} ` : null}{TWIN_PAGE[t.k] ? <>{i < 2 ? 'See ' : 'How to tell them apart: '}<To slug={TWIN_PAGE[t.k]}>{t.e.toLowerCase()} and their look-alikes</To>.</> : null}</p>
            </div>) })}
        </div>
        <div className="not-prose"><IdentifyBanner /></div>
      </Section>
      <Section>
        <H2 id="list">Poisonous Mushrooms of {state}, by Number of Finds</H2>
        <Table head={['Mushroom', 'Harms', 'Finds', 'Top county', 'Main months']}>{s.species.map((x) => (<Row key={x.t} mark={x.g === 'amatoxin'}><td className={td}><span style={strong}>{GUIDE[x.t] ? <A href={GUIDE[x.t]}>{nm(x)}</A> : nm(x)}</span>{x.c ? <span className="block text-xs italic">{x.t}</span> : null}</td><td className={td}>{KIND[x.g]}</td><td className={td}>{num(x.n)}</td><td className={td}>{x.top ?? 'not given'}</td><td className={td}>{monthSpan(x.m)}</td></Row>))}</Table>
        <P>Stomach and brain poisons mostly act within 4 hours. The deadly ones and false morels often wait 6 hours or more. Webcaps and fibercaps, many of them toxic too, are missing because photos rarely settle their names.</P>
      </Section>
      <Section>
        <H2 id="calendar">{state} Poisonous Mushroom Calendar</H2>
        <P><B>{MONTHS[d.best]} is the busiest month, with {num(s.months[d.best])} toxic finds.</B> Deadly species peak in {MONTHS[d.dbest]}{d.best === d.dbest ? ' as well' : ''}.</P>
        <Table head={['Month', 'Toxic finds', 'Seen most', 'Deadly finds']}>{d.calendar.map((c) => (<Row key={c.m} mark={c.m === MONTHS[d.dbest]}><td className={td} style={strong}>{c.m}</td><td className={td}>{num(c.n)}</td><td className={td}>{c.top ? `${nm(c.top)} (${num(c.k)})` : 'None'}</td><td className={td}>{num(c.d)}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="stands-out">What Stands Out in {state}</H2>
        <P><B>{nm(s.odd[0])} is the most typical one here.</B> It takes {s.odd[0].x} times the share of mushroom records that it has across the US.{s.odd[1] ? ` Next ${s.odd.length > 2 ? 'come' : 'comes'} ${list(s.odd.slice(1).map((x) => `${nm(x)} (${x.x} times)`))}.` : ''}{s.rare.length ? ` On the other side, ${list(s.rare.map((x) => `${nm(x)} (${x.x} times)`))} ${s.rare.length > 1 ? 'are' : 'is'} scarcer here than in the country as a whole.` : ''}</P>
        <P>Where do the deadly ones weigh most? In {county(d.share[0].n)}, {d.share[0].p}% of the toxic finds are deadly species. {d.share.length > 3 ? `${county(d.share[1].n)} follows with ${d.share[1].p}%, while ${county(d.share[d.share.length - 1].n)} has ${d.share[d.share.length - 1].p ? `${d.share[d.share.length - 1].p}%` : 'none or almost none'}.` : ''} The state average is {Math.round((s.deadly / s.total) * 100)}%. Only places with 40 finds or more count here.</P>
      </Section>
      <Section>
        <H2 id="compare">How Does {state} Compare With Other States?</H2>
        <P><B>{state} ranks {d.place} of 20 for deadly species, with {d.me.d} per 1,000 mushroom records, and {d.me.p} per 1,000 for all the toxic species we track.</B> Sharing the count by all mushroom records takes out the effect of busy states.</P>
        <div className="rounded-2xl p-4 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          {d.rate.map(([n, r]) => (<div key={n} className="flex items-center gap-3 py-0.5 text-xs"><span className="w-28" style={{ color: 'var(--text-primary)', fontWeight: n === state ? 700 : 400 }}>{n}</span><span className="flex-1"><span style={{ display: 'block', height: 10, width: `${Math.max(1, (r.d / maxD) * 100)}%`, background: n === state ? '#b42318' : 'var(--border-hover)' }} /></span><span className="w-10 text-right" style={{ color: 'var(--text-muted)', fontWeight: n === state ? 700 : 400 }}>{r.d}</span></div>))}
        </div>
        <Table head={['County or city', 'Toxic finds', 'Deadly finds']}>{d.ranked.slice(0, 10).map((c) => (<Row key={c.n}><td className={td} style={strong}>{c.n}</td><td className={td}>{num(c.r)}</td><td className={td}>{num(c.x)}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Finds:</B> research grade records of about 35 documented toxic species in {state} on <A href={`https://www.inaturalist.org/observations?place_id=${s.placeId}&iconic_taxa=Fungi&quality_grade=research`}>iNaturalist</A>, read on {checked}.</li>
          <li><B>Shared months:</B> a month counts when it holds at least 5% of the year&apos;s records for both kinds, from {state} data of {longDate(data.seasonFetched)}.</li>
          <li><B>Symptoms:</B> the poisoning syndromes listed by the <A href={NAMA}>North American Mycological Association</A>.</li>
          <li><B>What this cannot do:</B> it does not cover every harmful species, and it is not a way to decide what to eat.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={d.faq} /></Section>
      <Section><H2 id="next">Before You Pick Anything in {state}</H2><P>Learn the <A href="/top-10-poisonous-mushroom-identification">ten most poisonous mushrooms</A> first{guide ? <>, then work through our <A href={guide}>{state} edible mushroom guide</A></> : null}. <To slug={page}>Mushrooms in {state} by month</To> shows what else is out now. The <A href="/">free mushroom identifier</A> gives a first opinion from a photo. The last word belongs to a person who can hold the mushroom, such as a member of a local club.</P></Section>
    </ToolShell>
  )
}

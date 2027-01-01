import ToolShell from '@/components/tools/ToolShell'
import MonthPicker from '@/components/tools/MonthPicker'
import PrimeBanner from '@/components/blog/PrimeBanner'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { stateData, MONTHS, label, photo, monthSpan, type Sp } from '@/lib/state-mushrooms'
import { TOOL_TITLES, liveToolTitle } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const num = (n: number) => n.toLocaleString('en-US')
const sp = (id: string): Sp => stateData.species[id]
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`

export const pickList = (rows: [string, number][]) => rows.slice(0, 8).map(([id, n]) => ({ id, n, name: label(sp(id)), latin: sp(id).n, flag: sp(id).f, guide: sp(id).g, img: !!sp(id).p }))

function build(state: string, slug: string) {
  const s = stateData.states[state]
  const title = TOOL_TITLES[slug]
  const fetched = s.fetched ?? stateData.fetched // states added later carry their own date
  const checked = longDate(fetched)
  const best = s.months.indexOf(Math.max(...s.months))
  const second = s.months.map((n, i) => [n, i]).sort((a, b) => b[0] - a[0])[1][1]
  const quiet = s.months.indexOf(Math.min(...s.months))
  const top = s.top.slice(0, 25)
  const topShare = Math.round((s.top.slice(0, 10).reduce((n, t) => n + t.n, 0) / s.total) * 100)
  const rankAll = Object.entries(stateData.monthTotals).map(([n, m]) => ({ n, t: m.reduce((a, b) => a + b, 0) })).sort((a, b) => b.t - a.t)
  const place = rankAll.findIndex((x) => x.n === state) + 1
  const peaks = (i: number) => s.monthTop[i].slice(0, 3).map(([id]) => label(sp(id))).join(', ')
  const description = `The ${top.length} most recorded mushrooms in ${state} with photos and the months they appear, from ${num(s.total)} confirmed iNaturalist records. Month picker, local specialties and poisonous species.`
  const faq: Faq[] = [
    { q: `What are the most common mushrooms in ${state}?`, a: `By confirmed iNaturalist records, ${s.top.slice(0, 5).map((t) => `${label(sp(t.i))} (${sp(t.i).n}, ${num(t.n)})`).join(', ')}. Records follow what people notice and photograph, so large, bright and long-lasting species rank high.` },
    { q: `When is mushroom season in ${state}?`, a: `${MONTHS[best]} has the most records, ${pct(s.months[best], s.total)} of the year, followed by ${MONTHS[second]}. ${MONTHS[quiet]} is the quietest month with ${pct(s.months[quiet], s.total)}.` },
    ...(s.toxic.length ? [{ q: `Which poisonous mushrooms grow in ${state}?`, a: `The poisonous species recorded most are ${s.toxic.slice(0, 5).map((t) => `${label(sp(t.i))} (${sp(t.i).n}, ${sp(t.i).f?.toLowerCase()}, ${num(t.n)} records)`).join(', ')}. This is not a full list of the toxic species in the state.` }] : []),
    ...(s.signature.length > 2 ? [{ q: `Which mushrooms is ${state} known for?`, a: `Compared with the whole country, ${s.signature.slice(0, 3).map((x) => `${label(sp(x.i))} (${sp(x.i).n}) is recorded ${x.x} times as often`).join(', ')}.` }] : []),
    { q: `How many kinds of mushrooms grow in ${state}?`, a: `Observers have confirmed ${num(s.speciesCount)} species of mushrooms, brackets, cups and jelly fungi in ${state} on iNaturalist so far. The true number is higher, because small and hard to identify species are rarely confirmed.` },
    { q: 'Can I eat a mushroom if it is on this list?', a: 'The list says nothing about eating. It ranks species by how often they are photographed. Only an expert who has seen the actual mushroom can tell you what it is.' },
  ]
  return { s, title, fetched, checked, best, second, quiet, top, topShare, place, places: rankAll.length, peaks, description, faq }
}

export const stateMushroomsMetadata = (state: string, slug: string) => { const d = build(state, slug); return toolMetadata(slug, d.title, d.description) }

export default function StateMushroomsPage({ state, slug, guide }: { state: string; slug: string; guide?: string }) {
  const d = build(state, slug)
  const { s } = d
  const crumb = `Mushrooms in ${state}`
  const first = sp(s.top[0].i)
  const schema = toolSchema({
    slug, title: d.title, description: d.description, modified: d.fetched, crumb, faq: d.faq,
    dataset: { name: `Most recorded mushrooms in ${state}`, description: d.description, variables: ['Confirmed records per species', 'Records per month', 'Share compared with the United States'], keywords: [`mushrooms in ${state}`, `common mushrooms in ${state}`], creditTo: 'https://www.inaturalist.org/' },
  })
  const season = `/morel-season-${state.toLowerCase().replace(/ /g, '-')}`
  const credits = Array.from(new Set([...s.top.map((t) => t.i), ...s.monthTop.flat().map(([i]) => i)])).filter((i) => sp(i).p)

  return (
    <ToolShell slug={slug} h1={d.title} crumb={crumb} badges={['Field Data', `${num(s.total)} records`]} updated={shortDate(d.fetched)} schema={schema}>
      <P><B>{label(first)} (<i>{first.n}</i>) is the most recorded mushroom in {state}, with {num(s.top[0].n)} confirmed photos on iNaturalist.</B> We counted {num(s.total)} confirmed records of {num(s.speciesCount)} species and sorted them by month, so you can see what people actually find in {state}, and when. {MONTHS[d.best]} is the busiest month.</P>

      <Takeaways>
        <li><B>Most recorded:</B> {s.top.slice(0, 4).map((t) => label(sp(t.i))).join(', ')}.</li>
        <li><B>Busiest months:</B> {MONTHS[d.best]} ({pct(s.months[d.best], s.total)} of the year) and {MONTHS[d.second]}. Quietest: {MONTHS[d.quiet]}.</li>
        {s.signature.length > 1 && <li><B>Local specialties:</B> {label(sp(s.signature[0].i))} is recorded {s.signature[0].x} times as often here as in the country as a whole, {label(sp(s.signature[1].i))} {s.signature[1].x} times.</li>}
        {s.toxic.length > 0 && <li><B>Poisonous species to know:</B> {s.toxic.slice(0, 4).map((t) => label(sp(t.i))).join(', ')}.</li>}
        <li><B>Data size:</B> {state} ranks number {d.place} of {d.places} (states and DC) for confirmed mushroom records.</li>
      </Takeaways>

      <Section>
        <H2 id="month">What Mushrooms Grow in {state} This Month?</H2>
        <P><B>Pick a month to see the species recorded most in it.</B> The bars show how the whole year runs in {state}.</P>
        <MonthPicker title={`${state} mushrooms by month`} startMonth={d.best} places={[{ name: state, months: s.months, top: s.monthTop.map(pickList) }]} />
      </Section>

      <PrimeBanner sub={`top-${slug.slice(1)}`} />

      <Section>
        <H2 id="common">The {d.top.length} Most Recorded Mushrooms in {state}</H2>
        <P><B>The top ten make up {d.topShare}% of all records in the state.</B> The last column gives the months with at least half as many records as the species&apos; best month. A red label marks a species known to be poisonous.</P>
        <Table head={['Photo', 'Mushroom', 'Records', 'Main months']}>
          {d.top.map((t, i) => { const x = sp(t.i); return (
            <Row key={t.i}>
              <td className="p-2 align-top" style={{ width: 96, minWidth: 96 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {x.p ? <img src={photo(t.i)} alt={`${label(x)} (${x.n}) in the wild`} width={84} height={84} loading="lazy" style={{ width: 84, maxWidth: 'none', height: 84, objectFit: 'cover', borderRadius: 10 }} /> : null}
              </td>
              <td className={td}><span style={strong}>{i + 1}. {x.g ? <A href={x.g}>{label(x)}</A> : label(x)}</span><span className="block text-xs italic">{x.n}</span>{x.f && <span className="block text-xs font-bold" style={{ color: '#b42318' }}>{x.f}</span>}</td>
              <td className={td}>{num(t.n)}</td>
              <td className={td}>{monthSpan(t.m)}</td>
            </Row>) })}
        </Table>
        <div className="not-prose"><IdentifyBanner /></div>
      </Section>

      {s.signature.length > 2 && (
        <Section>
          <H2 id="specialties">Which Mushrooms Set {state} Apart?</H2>
          <P><B>These species turn up in {state} far more often than anywhere else.</B> &quot;Times the US rate&quot; compares a species&apos; share of all {state} records with its share of all US records. The last column shows how many of the country&apos;s confirmed records come from {state} alone.</P>
          <Table head={['Mushroom', 'Records here', 'Times the US rate', 'Share of all US records']}>
            {s.signature.map((r) => (
              <Row key={r.i}>
                <td className={td}><span style={strong}>{label(sp(r.i))}</span>{sp(r.i).c ? <span className="block text-xs italic">{sp(r.i).n}</span> : null}{sp(r.i).f && <span className="block text-xs font-bold" style={{ color: '#b42318' }}>{sp(r.i).f}</span>}</td>
                <td className={td}>{num(r.n)}</td><td className={td} style={strong}>{r.x}</td><td className={td}>{r.share}%</td>
              </Row>
            ))}
          </Table>
        </Section>
      )}

      {s.toxic.length > 0 && (
        <Section>
          <H2 id="poisonous">Poisonous Mushrooms Recorded Most in {state}</H2>
          <P><B>{label(sp(s.toxic[0].i))} leads the list with {num(s.toxic[0].n)} confirmed records.</B> These are well-documented poisonous species only. Many others are harmful or untested, so a mushroom missing from this table is not safe by default.</P>
          <Table head={['Mushroom', 'Risk', 'Records']}>
            {s.toxic.map((t) => (<Row key={t.i}><td className={td}><span style={strong}>{sp(t.i).g ? <A href={sp(t.i).g as string}>{label(sp(t.i))}</A> : label(sp(t.i))}</span><span className="block text-xs italic">{sp(t.i).n}</span></td><td className={td} style={{ color: '#b42318', fontWeight: 600 }}>{sp(t.i).f}</td><td className={td}>{num(t.n)}</td></Row>))}
          </Table>
          <P>If someone may have eaten one, call Poison Control at 1-800-222-1222 in the United States right away. Do not wait for symptoms.</P>
        </Section>
      )}

      <Section>
        <H2 id="calendar">{state} Mushroom Calendar</H2>
        <P><B>{MONTHS[d.best]} brings {num(s.months[d.best])} records and {MONTHS[d.quiet]} only {num(s.months[d.quiet])}.</B> The table names the three species recorded most in each month.</P>
        <Table head={['Month', 'Records', 'Share of year', 'Recorded most']}>
          {MONTHS.map((m, i) => (<Row key={m} mark={i === d.best}><td className={td} style={strong}>{m}</td><td className={td}>{num(s.months[i])}</td><td className={td}>{pct(s.months[i], s.total)}</td><td className={td}>{d.peaks(i)}</td></Row>))}
        </Table>
        {liveToolTitle('/mushroom-season') && <P>See how {state} compares with every other state in the <A href="/mushroom-season">mushroom season chart</A>.</P>}
        {liveToolTitle(season) && <P>For spring, the <A href={season}>morel season in {state}</A> page has dates and a map by county.</P>}
      </Section>

      <Section>
        <H2 id="method">How Were These Mushrooms Counted?</H2>
        <Bullets>
          <li><B>Source:</B> research grade observations on <A href={`https://www.inaturalist.org/observations?place_id=${s.placeId}&taxon_id=47170&quality_grade=research&view=species`}>iNaturalist</A>, read on {d.checked}. Research grade means a dated, located photo whose species name the community agrees on.</li>
          <li><B>What counts as a mushroom:</B> gilled mushrooms, boletes, brackets, puffballs, stinkhorns, jelly fungi, cups and morels. Lichens, molds and slime molds are left out. So are psychoactive species.</li>
          <li><B>What the numbers mean:</B> how often people photograph a species, not how many grow. Cities, trails and weekends add records, and the City Nature Challenge adds a bump every late April.</li>
          <li><B>Poisonous labels:</B> added by us for well-documented species. They are not complete.</li>
        </Bullets>
        <details className="text-xs" style={{ color: 'var(--text-faint)' }}>
          <summary style={{ cursor: 'pointer' }}>Photo credits (iNaturalist, open licenses)</summary>
          <p className="mt-2 leading-relaxed">{credits.map((i) => `${sp(i).n}: ${sp(i).p}`).join('; ')}.</p>
        </details>
      </Section>

      <Section>
        <H2 id="faq">Frequently Asked Questions</H2>
        <FaqList items={d.faq} />
      </Section>

      <Section>
        <H2 id="safety">Final Safety Reminder</H2>
        <P>Common does not mean harmless. Several of the most photographed mushrooms in {state} have poisonous look-alikes. Run your photos through the <A href="/">free mushroom identifier</A>{guide ? <>, compare them with our <A href={guide}>{state} identification guide</A></> : null}, and have a local expert confirm any wild mushroom before anyone eats it.</P>
      </Section>
    </ToolShell>
  )
}

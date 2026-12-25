import ToolShell from '@/components/tools/ToolShell'
import CountyMap from '@/components/tools/CountyMap'
import PrimeBanner from '@/components/blog/PrimeBanner'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { countyData, dayText, type SeasonState } from '@/lib/morel-counties'
import { TOOL_TITLES, liveToolTitle } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const num = (n: number) => n.toLocaleString('en-US')
const gap = (days: number) => (days === 0 ? 'on the average date' : `${Math.abs(days)} day${Math.abs(days) === 1 ? '' : 's'} ${days < 0 ? 'early' : 'late'}`)
export const seasonSlug = (state: string) => `/morel-season-${state.toLowerCase().replace(/ /g, '-')}`

function build(state: string, slug: string) {
  const s = countyData.states[state] as SeasonState
  const title = TOOL_TITLES[slug]
  const checked = longDate(countyData.fetched)
  const ranked = [...s.counties].filter((c) => c.r).sort((a, b) => b.r - a.r)
  const dated = s.counties.filter((c): c is typeof c & { m: number } => c.m != null).sort((a, b) => a.m - b.m)
  const top = ranked.slice(0, 15)
  const topShare = Math.round((ranked.slice(0, 5).reduce((n, c) => n + c.r, 0) / s.spring) * 100)
  const early = [...s.years].sort((a, b) => a.mid - b.mid)[0]
  const late = [...s.years].sort((a, b) => b.mid - a.mid)[0]
  const latest = s.years[s.years.length - 1]
  const peakWeek = s.weeks.indexOf(Math.max(...s.weeks))
  const peak = `${dayText(peakWeek * 7 + 1)} to ${dayText(peakWeek * 7 + 7)}`
  const states = Object.entries(countyData.states).sort((a, b) => a[1].mid - b[1].mid)
  const description = `Morel season in ${state} from ${num(s.spring)} dated records: most finds fall ${dayText(s.start, true)} to ${dayText(s.end, true)}, middle date ${dayText(s.mid, true)}. County map, top counties and early and late years.`
  const faq: Faq[] = [
    { q: `When is morel season in ${state}?`, a: `Most ${state} morels are recorded between ${dayText(s.start)} and ${dayText(s.end)}. The middle date of ${num(s.spring)} spring records on iNaturalist is ${dayText(s.mid)}, and the busiest week is ${peak}.` },
    { q: `Which county in ${state} has the most morels?`, a: `${ranked[0].n} County has the most records, ${num(ranked[0].r)}, followed by ${ranked.slice(1, 4).map((c) => `${c.n} (${num(c.r)})`).join(', ')}. Counties with more people log more finds, so a high count shows where morels are reported, not where most of them grow.` },
    ...(dated.length > 3 ? [{ q: `Where in ${state} do morels come up first?`, a: `Among counties with at least 10 records, ${dated.slice(0, 3).map((c) => `${c.n} (middle date ${dayText(c.m)})`).join(', ')} run earliest. ${dated.slice(-2).map((c) => `${c.n} (${dayText(c.m)})`).join(' and ')} run latest.` }] : []),
    { q: `Is the ${state} morel season getting earlier?`, a: `It moves from year to year more than it follows a trend. In the ${s.years.length} years with enough records, the middle date ranged from ${dayText(early.mid)} (${early.y}) to ${dayText(late.mid)} (${late.y}).` },
    ...(s.rule ? [{ q: `Can you sell morels you pick in ${state}?`, a: `${s.rule.rule} Source: ${s.rule.source}.` }] : []),
    { q: 'What do these records show and not show?', a: `Each record is a dated photo of a morel that someone posted to iNaturalist, read on ${checked}. They show when and where people find morels. They do not count how many grow, and they never give a private spot.` },
  ]
  return { s, title, checked, ranked, dated, top, topShare, early, late, latest, peak, states, description, faq }
}

export const morelSeasonMetadata = (state: string, slug: string) => { const d = build(state, slug); return toolMetadata(slug, d.title, d.description) }

export default function MorelSeasonPage({ state, slug, guide }: { state: string; slug: string; guide?: string }) {
  const d = build(state, slug)
  const { s } = d
  const crumb = `Morel Season in ${state}`
  const schema = toolSchema({
    slug, title: d.title, description: d.description, modified: countyData.fetched, crumb, faq: d.faq,
    dataset: { name: `Morel records in ${state} by county and date`, description: d.description, variables: ['Morel records per county', 'Middle date of the season', 'Season length by year'], keywords: [`${state} morel season`, `morel mushrooms in ${state}`], creditTo: 'https://www.inaturalist.org/taxa/56830-Morchella' },
  })
  const maxYear = Math.max(...s.years.map((y) => y.end)); const minYear = Math.min(...s.years.map((y) => y.start))
  const x = (n: number) => ((n - minYear) / (maxYear - minYear)) * 100
  const others = d.states.filter(([n]) => n !== state)

  return (
    <ToolShell slug={slug} h1={d.title} crumb={crumb} badges={['Season Data', `${num(s.total)} records`]} updated={shortDate(countyData.fetched)} schema={schema}>
      <P><B>Morel season in {state} runs from about {dayText(s.start)} to {dayText(s.end)}, with the middle of the season on {dayText(s.mid)}.</B> That comes from {num(s.spring)} dated morel photos posted to iNaturalist from {d.ranked.length} of the state&apos;s {s.counties.length} counties. The map shows each county&apos;s count and its own season date.</P>

      <Takeaways>
        <li><B>Season:</B> 80% of finds fall between {dayText(s.start)} and {dayText(s.end)}. Half fall between {dayText(s.q1)} and {dayText(s.q3)}.</li>
        <li><B>Busiest week:</B> {d.peak}.</li>
        <li><B>Most records:</B> {d.ranked.slice(0, 3).map((c) => `${c.n} (${num(c.r)})`).join(', ')}. The top five counties hold {d.topShare}% of all finds.</li>
        {d.dated.length > 3 && <li><B>First and last:</B> {d.dated[0].n} County reaches the middle of its season around {dayText(d.dated[0].m)}, {d.dated[d.dated.length - 1].n} County around {dayText(d.dated[d.dated.length - 1].m)}.</li>}
        <li><B>Early and late years:</B> {d.early.y} was the earliest (middle date {dayText(d.early.mid)}), {d.late.y} the latest ({dayText(d.late.mid)}).</li>
      </Takeaways>

      <Section>
        <H2 id="map">{state} Morel Map by County</H2>
        <P><B>Darker counties have more morel records.</B> Pick a county to see its count, its earliest find and the middle of its season.</P>
        <CountyMap state={state} w={s.w} h={s.h} start={d.ranked[0].n} counties={s.counties.map((c) => ({ n: c.n, d: c.d, r: c.r, m: c.m ? dayText(c.m) : null, f: c.f ? dayText(c.f) : null }))} />
      </Section>

      <PrimeBanner sub={`top-${slug.slice(1)}`} />

      <Section>
        <H2 id="counties">Which {state} Counties Have the Most Morel Records?</H2>
        <P><B>{d.ranked[0].n} County leads with {num(d.ranked[0].r)} records.</B> Big counties near cities collect more photos, so read the ranking as where morels get reported. The season date is the middle of each county&apos;s own finds, shown where there are at least 10.{d.ranked[0].r / s.spring > 0.4 ? ` One county holding ${Math.round((d.ranked[0].r / s.spring) * 100)}% of a state's records usually means a few very active observers live there, so the state dates lean toward ${d.ranked[0].n} County.` : ''}</P>
        <Table head={['County', 'Records', 'Share of state', 'Middle of season', 'Earliest find']}>
          {d.top.map((c) => (
            <Row key={c.n}>
              <td className={td} style={strong}>{c.n}</td>
              <td className={td}>{num(c.r)}</td>
              <td className={td}>{((c.r / s.spring) * 100).toFixed(1)}%</td>
              <td className={td}>{c.m ? dayText(c.m) : 'Too few records'}</td>
              <td className={td}>{c.f ? dayText(c.f) : ''}</td>
            </Row>
          ))}
        </Table>
      </Section>

      {d.dated.length >= 6 && (
        <Section>
          <H2 id="first">Where Do Morels Come Up First in {state}?</H2>
          <P><B>{d.dated[0].n} County runs {d.dated[d.dated.length - 1].m - d.dated[0].m} days ahead of {d.dated[d.dated.length - 1].n} County.</B> The table compares the earliest and latest counties among the {d.dated.length} with at least 10 records.</P>
          <Table head={['Earliest counties', 'Middle date', 'Latest counties', 'Middle date there']}>
            {d.dated.slice(0, Math.min(6, Math.floor(d.dated.length / 2))).map((c, i) => { const l = d.dated[d.dated.length - 1 - i]; return (
              <Row key={c.n}>
                <td className={td} style={strong}>{c.n}</td><td className={td}>{dayText(c.m)}</td>
                <td className={td} style={strong}>{l.n}</td><td className={td}>{dayText(l.m)}</td>
              </Row>) })}
          </Table>
          <P>Low, southern and south-facing ground warms first. High, northern and north-facing ground keeps the season going after it has ended elsewhere.</P>
        </Section>
      )}

      <Section>
        <H2 id="years">How Much Does the {state} Season Move From Year to Year?</H2>
        <P><B>The middle date moved by {d.late.mid - d.early.mid} days between the earliest year ({d.early.y}) and the latest ({d.late.y}).</B> In {d.latest.y} it fell on {dayText(d.latest.mid)}, {gap(d.latest.mid - s.mid)} against the all-years date. Each bar runs from the first 10% of finds to the last 10%, and the dark mark is the middle.</P>
        <div className="rounded-2xl p-4 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          {s.years.map((y) => (
            <div key={y.y} className="flex items-center gap-3 py-1 text-sm">
              <span className="w-12 font-semibold" style={{ color: 'var(--text-primary)' }}>{y.y}</span>
              <span className="relative flex-1" style={{ height: 16, background: 'var(--bg-secondary)', borderRadius: 4 }}>
                <span className="absolute" style={{ left: `${x(y.start)}%`, width: `${x(y.end) - x(y.start)}%`, top: 3, height: 10, background: '#e8913a', borderRadius: 4 }} />
                <span className="absolute" style={{ left: `calc(${x(y.mid)}% - 2px)`, width: 4, top: 0, height: 16, background: '#14532d', borderRadius: 2 }} />
              </span>
              <span className="w-32 text-right text-xs" style={{ color: 'var(--text-muted)' }}>{dayText(y.mid, true)} ({num(y.n)} finds)</span>
            </div>
          ))}
          <div className="flex justify-between text-xs mt-1 pl-14" style={{ color: 'var(--text-faint)', paddingRight: 140 }}><span>{dayText(minYear, true)}</span><span>{dayText(maxYear, true)}</span></div>
        </div>
      </Section>

      {s.species.length > 1 && (
        <Section>
          <H2 id="species">Which Morel Species Grow in {state}?</H2>
          <P><B>{s.species[0].c ?? s.species[0].t} (<i>{s.species[0].t}</i>) is recorded most, {num(s.species[0].n)} times.</B> Many records stop at the genus because several black and yellow morels look alike, so these counts cover only finds identified to species.</P>
          <Table head={['Species', 'Common name', 'Records']}>
            {s.species.map((p) => (<Row key={p.t}><td className={td} style={strong}><i>{p.t}</i></td><td className={td}>{p.c ?? 'None listed'}</td><td className={td}>{num(p.n)}</td></Row>))}
          </Table>
          <div className="not-prose"><IdentifyBanner /></div>
        </Section>
      )}

      <Section>
        <H2 id="compare">How Does {state} Compare With Other Morel States?</H2>
        <P><B>{others.filter(([, o]) => o.mid < s.mid).length ? `${others.filter(([, o]) => o.mid < s.mid).length} of the ${others.length} other states in this set reach the middle of their season before ${state}.` : `${state} is the earliest state in this set.`}</B> The full country is on the <A href="/morel-mushroom-map">morel mushroom map</A>.</P>
        <Table head={['State', 'First 10% of finds', 'Middle', 'Last 10% begins', 'Records']}>
          {d.states.map(([n, o]) => (
            <Row key={n} mark={n === state}>
              <td className={td} style={strong}>{n !== state && liveToolTitle(seasonSlug(n)) ? <A href={seasonSlug(n)}>{n}</A> : n}</td>
              <td className={td}>{dayText(o.start)}</td><td className={td}>{dayText(o.mid)}</td><td className={td}>{dayText(o.end)}</td><td className={td}>{num(o.spring)}</td>
            </Row>
          ))}
        </Table>
      </Section>

      {s.rule && (
        <Section>
          <H2 id="selling">Can You Sell Morels in {state}?</H2>
          <P>{s.rule.rule} Source: <A href={s.rule.url}>{s.rule.source}</A>. Current prices are in our <A href="/morel-mushroom-price">morel price check</A>.</P>
        </Section>
      )}

      <Section>
        <H2 id="method">How Were These Dates Worked Out?</H2>
        <Bullets>
          <li><B>Source:</B> all {num(s.total)} morel observations (genus Morchella) in {state} with a photo, date and place on <A href="https://www.inaturalist.org/taxa/56830-Morchella">iNaturalist</A>, read on {d.checked}. They include finds that still wait for a second identification.</li>
          <li><B>Season dates:</B> the days by which 10%, 50% and 90% of finds dated February to July had been made, all years together.</li>
          <li><B>More people, more records:</B> counts follow population, trails and weekends. A county with no records may still have morels.</li>
          <li><B>Private spots:</B> we show counties only, never coordinates.</li>
          <li><B>Permission:</B> land rules differ between state forests, parks and private land. Check with the land manager before you pick.</li>
        </Bullets>
      </Section>

      <Section>
        <H2 id="faq">Frequently Asked Questions</H2>
        <FaqList items={d.faq} />
      </Section>

      <Section>
        <H2 id="safety">Final Safety Reminder</H2>
        <P>False morels come up in the same woods in the same weeks and have caused poisonings. Slice every find from top to bottom, compare it with the <A href="/morchella-esculenta">true morel guide</A> and the <A href="/gyromitra-esculenta">false morel guide</A>{guide ? <>, see what else grows nearby in our <A href={guide}>{state} mushroom guide</A></> : null}, and have a local expert confirm it before anyone eats it. Cook morels fully; they are not a raw food.</P>
      </Section>
    </ToolShell>
  )
}

import ToolShell from '@/components/tools/ToolShell'
import FestivalList from '@/components/tools/FestivalList'
import PrimeBanner from '@/components/blog/PrimeBanner'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { festivalData, STATE_NAMES, MONTHS, monthOf, spanText, type Festival } from '@/lib/festivals'
import { morel, seasonStats, weekLabel, isoWeek, MIN_RECORDS } from '@/lib/morel-map'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const YEAR = 2027

function build(scope: string, slug: string) {
  const all = festivalData.festivals
  const list = scope === 'us' ? all : all.filter((f) => f.state === scope)
  const place = scope === 'us' ? 'the United States' : STATE_NAMES[scope]
  const title = TOOL_TITLES[slug]
  const checked = longDate(festivalData.checked)
  const announced = list.filter((f) => f.d27)
  const states = new Set(list.map((f) => f.state)).size
  const byMonth = MONTHS.map((m, i) => ({ m, n: list.filter((f) => monthOf(f) === i + 1).length })).filter((x) => x.n)
  const busiest = [...byMonth].sort((a, b) => b.n - a.n)[0]
  const next = [...announced].sort((a, b) => (a.d27 as { start: string }).start.localeCompare((b.d27 as { start: string }).start))
  const free = list.filter((f) => /^free/i.test(f.admission ?? ''))
  /** Morel festivals against the state's busiest morel week in the iNaturalist records. */
  const morelRows = list.filter((f) => f.focus === 'morel').flatMap((f) => {
    const st = morel.states.find((s) => s.abbr === f.state)
    const span = f.d27 ?? f.d26
    if (!st || !span) return []
    const stats = seasonStats(st.all, MIN_RECORDS)
    if (!stats.enough) return []
    const week = isoWeek(new Date(`${span.start}T00:00:00Z`))
    return [{ f, span, peak: stats.peak, week, diff: week - stats.peak, records: stats.inWindow }]
  })
  const onPeak = morelRows.filter((r) => Math.abs(r.diff) <= 1).length
  const description = scope === 'us'
    ? `${list.length} US mushroom festivals in ${states} states with their ${YEAR} dates where announced (${announced.length} so far), 2026 dates, usual timing and admission. Checked ${shortDate(festivalData.checked)}.`
    : `${list.length} mushroom festivals in ${place} with ${YEAR} dates where announced, 2026 dates, usual timing and admission. Each date links to its source. Checked ${shortDate(festivalData.checked)}.`
  const first = next[0]
  const faq: Faq[] = [
    {
      q: scope === 'us' ? `When are the mushroom festivals in ${YEAR}?` : `When are the mushroom festivals in ${place} in ${YEAR}?`,
      a: announced.length
        ? `${announced.length} of the ${list.length} festivals we track ${scope === 'us' ? '' : `in ${place} `}had published a ${YEAR} date by ${checked}: ${next.slice(0, 6).map((f) => `${f.name} (${spanText(f.d27 as { start: string; end: string })})`).join(', ')}${next.length > 6 ? ', and others listed on this page' : ''}.`
        : `None of the ${list.length} festivals we track in ${place} had published a ${YEAR} date by ${checked}. The page lists each one's 2026 date and usual timing.`,
    },
    ...(busiest ? [{ q: 'Which month has the most mushroom festivals?', a: `${busiest.m}, with ${busiest.n} of the ${list.length} festivals on this page. ${byMonth.map((x) => `${x.m} ${x.n}`).join(', ')}.` }] : []),
    ...(free.length ? [{ q: 'Which mushroom festivals are free?', a: `${free.length} list free general admission: ${free.map((f) => f.name).join(', ')}. Workshops, forays and dinners often cost extra, so check each festival's page.` }] : []),
    ...(morelRows.length ? [{ q: 'Are morel festivals held at the peak of morel season?', a: `Mostly close to it. Of the ${morelRows.length} morel festivals we could compare, ${onPeak} fall within one week of their state's busiest morel week in the iNaturalist records.` }] : []),
    { q: `Why do many festivals show no ${YEAR} date?`, a: `Most organizers publish dates a few months ahead. We list a ${YEAR} date only when the festival's own page shows it, and never guess one from the usual pattern.` },
    { q: 'How was this list checked?', a: `Each date was read on ${checked} from the festival's own site, its organizer, a tourism board page or a dated local news report, and each row links to that page.` },
  ]
  return { list, place, title, checked, announced, states, byMonth, busiest, next, free, morelRows, onPeak, description, faq }
}

export const festivalMetadata = (scope: string, slug: string) => {
  const d = build(scope, slug)
  return toolMetadata(slug, d.title, d.description)
}

const when = (f: Festival) => (f.d27 ? spanText(f.d27) : 'Not announced')

export default function FestivalPage({ scope, slug }: { scope: string; slug: string }) {
  const d = build(scope, slug)
  const us = scope === 'us'
  const crumb = us ? `Mushroom Festivals ${YEAR}` : `${d.place} Mushroom Festivals ${YEAR}`
  const schema = toolSchema({
    slug, title: d.title, description: d.description, modified: festivalData.checked, crumb, faq: d.faq,
    dataset: { name: `Mushroom festivals in ${d.place}, ${YEAR}`, description: d.description, variables: ['Festival', 'City', 'State', `${YEAR} dates`, '2026 dates', 'Admission'], keywords: [`mushroom festival ${YEAR}`, `${us ? '' : `${d.place} `}mushroom festivals`.trim()] },
  })

  return (
    <ToolShell slug={slug} h1={d.title} crumb={crumb} badges={['Event Calendar', `Checked ${shortDate(festivalData.checked)}`]} updated={shortDate(festivalData.checked)} schema={schema}>
      <P>
        <B>
          {d.announced.length
            ? `${d.announced.length} of the ${d.list.length} mushroom festivals we track in ${d.place} have published their ${YEAR} dates so far, starting with ${d.next[0].name} on ${spanText(d.next[0].d27 as { start: string; end: string })}.`
            : `None of the ${d.list.length} mushroom festivals we track in ${d.place} had published a ${YEAR} date when we checked.`}
        </B>{' '}
        We read every date on {d.checked} from the festival&apos;s own page or a dated local source. Where {YEAR} is not announced, the list shows the 2026 date and the usual timing, and we do not guess.
      </P>

      <Takeaways>
        <li><B>Festivals listed:</B> {d.list.length}{us ? ` in ${d.states} states` : ` in ${d.place}`}.</li>
        <li><B>{YEAR} dates published:</B> {d.announced.length}. The rest show last year&apos;s date.</li>
        {d.busiest && <li><B>Busiest month:</B> {d.busiest.m}, with {d.busiest.n} festivals.</li>}
        {d.free.length > 0 && <li><B>Free general admission:</B> {d.free.length} festivals.</li>}
        {d.morelRows.length > 0 && <li><B>Morel festivals:</B> {d.onPeak} of {d.morelRows.length} fall within one week of their state&apos;s busiest morel week.</li>}
      </Takeaways>

      <Section>
        <H2 id="finder">{us ? `Mushroom Festival Finder for ${YEAR}` : `${d.place} Mushroom Festival Finder for ${YEAR}`}</H2>
        <P>
          <B>Filter by {us ? 'state, ' : ''}month or kind of festival.</B> Each name links to the festival&apos;s own page, where tickets and schedules are posted.
        </P>
        <FestivalList festivals={d.list} lockState={!us} />
      </Section>

      <PrimeBanner sub={`top-${slug.slice(1)}`} />

      <Section>
        <H2 id="dates">{us ? `Mushroom Festival Dates ${YEAR} by State` : `${d.place} Mushroom Festival Dates ${YEAR}`}</H2>
        <P>
          <B>The table lists every festival with the date source.</B> &quot;Not announced&quot; means the festival had not posted a {YEAR} date by {d.checked}.
        </P>
        <Table head={['Festival', 'Where', `${YEAR} dates`, '2026 dates', 'Usual timing', 'Date source']}>
          {[...d.list].sort((a, b) => (us ? STATE_NAMES[a.state].localeCompare(STATE_NAMES[b.state]) : 0)).map((f) => (
            <Row key={f.name} mark={!!f.d27}>
              <td className={td} style={strong}><A href={f.url}>{f.name}</A></td>
              <td className={td}>{f.city}, {f.state}</td>
              <td className={`${td} whitespace-nowrap`} style={f.d27 ? strong : undefined}>{when(f)}</td>
              <td className={`${td} whitespace-nowrap`}>{f.d26 ? spanText(f.d26) : 'Not confirmed'}</td>
              <td className={td}>{f.timing ?? 'Not stated'}</td>
              <td className={td}><A href={f.source}>{f.sourceName}</A></td>
            </Row>
          ))}
        </Table>
      </Section>

      {d.morelRows.length > 0 && (
        <Section>
          <H2 id="morel">Do Morel Festivals Match the Morel Season?</H2>
          <P>
            <B>{d.onPeak} of the {d.morelRows.length} morel festivals fall within one week of their state&apos;s busiest morel week.</B> We compared each festival date with the week that holds the most morel records for that state on iNaturalist, the same data behind our <A href="/morel-mushroom-map">morel mushroom map</A>.
          </P>
          <Table head={['Festival', 'Festival date', 'State busiest morel week', 'Difference']}>
            {d.morelRows.map((r) => (
              <Row key={r.f.name}>
                <td className={td} style={strong}>{r.f.name}, {r.f.state}</td>
                <td className={`${td} whitespace-nowrap`}>{spanText(r.span)}</td>
                <td className={td}>{weekLabel(r.peak, YEAR)} ({r.records.toLocaleString('en-US')} spring records)</td>
                <td className={td}>{r.diff === 0 ? 'Same week' : `${Math.abs(r.diff)} week${Math.abs(r.diff) > 1 ? 's' : ''} ${r.diff < 0 ? 'earlier' : 'later'}`}</td>
              </Row>
            ))}
          </Table>
          <P>
            The busiest week is a statewide figure over all years. A festival in the north of a state sits later than one in the south, and each spring runs early or late with the weather.
          </P>
        </Section>
      )}

      <Section>
        <H2 id="months">Which Months Have Mushroom Festivals{us ? '' : ` in ${d.place}`}?</H2>
        <P>
          <B>{d.busiest ? `${d.busiest.m} is the busiest month, with ${d.busiest.n} of ${d.list.length} festivals.` : 'The table counts festivals by month.'}</B> Morel festivals cluster in April and May. Wild mushroom shows and fungus fairs follow the fall rains, and on the West Coast they run into winter.
        </P>
        <Table head={['Month', 'Festivals', 'Which ones']}>
          {d.byMonth.map((x) => (
            <Row key={x.m}>
              <td className={td} style={strong}>{x.m}</td>
              <td className={td}>{x.n}</td>
              <td className={td}>{d.list.filter((f) => monthOf(f) === MONTHS.indexOf(x.m) + 1).map((f) => f.name).join(', ')}</td>
            </Row>
          ))}
        </Table>
      </Section>

      <Section>
        <H2 id="method">How Was This Calendar Checked?</H2>
        <Bullets>
          <li><B>Sources:</B> the festival&apos;s own site first, then its organizer, a city or tourism board page, or a dated local news report. The source column names the page.</li>
          <li><B>{YEAR} dates:</B> shown only when published by the festival. Dates can still change, so confirm on the festival&apos;s page before you travel.</li>
          <li><B>Not included:</B> festivals whose dates we could not confirm from any source, one-off dinners and online events. A festival missing here may still exist.</li>
          <li><B>Checked:</B> {d.checked}. Organizers post most spring dates between January and March.</li>
        </Bullets>
      </Section>

      <Section>
        <H2 id="faq">Frequently Asked Questions</H2>
        <FaqList items={d.faq} />
      </Section>

      <Section>
        <H2 id="safety">Final Safety Reminder</H2>
        <P>
          Festivals are a good place to learn, because club experts are on hand to look at real specimens. A mushroom you pick on a festival foray still needs its own check. Run photos through the <A href="/">free mushroom identifier</A> and have an expert confirm any wild mushroom before anyone eats it.
        </P>
      </Section>
    </ToolShell>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import AuthorBlock from '@/components/blog/AuthorBlock'
import BlogSidebar from '@/components/blog/BlogSidebar'
import PrimeBanner from '@/components/blog/PrimeBanner'
import ChartLinks from '@/components/blog/ChartLinks'
import RelatedPosts from '@/components/blog/RelatedPosts'
import BlogComments from '@/components/blog/BlogComments'
import LiveViewCount from '@/components/blog/LiveViewCount'
import ViewTracker from '@/components/blog/ViewTracker'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import MorelMapClient from './MorelMapClient'
import { morel, seasonStats, weekLabel, latitudeTrend, sum, FIRST_WEEK, LAST_WEEK, MIN_RECORDS } from '@/lib/morel-map'

// Re-render every 10 minutes so new chart links appear once their pages go live.
export const revalidate = 600

const SLUG = '/morel-mushroom-map'
const PAGE_URL = `https://mushroomidentifiers.com${SLUG}`
const ORG_ID = 'https://mushroomidentifiers.com/#organization'
const SEASON = morel.year + 1
const TITLE = `Morel Mushroom Map ${SEASON}: Sightings and Season by State`
const fmt = (n: number) => n.toLocaleString('en-US')
const pulled = new Date(`${morel.fetched}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

/* ── Numbers every sentence on this page is built from ── */
const total = sum(morel.usAll)
const rows = morel.states.map((s) => ({ s, st: seasonStats(s.all), last: seasonStats(s.y, 15) }))
const withSeason = rows.filter((r) => r.st.enough).sort((a, b) => a.st.median - b.st.median)
const tooFew = rows.filter((r) => !r.st.enough)
const trend = latitudeTrend()
const usStats = seasonStats(morel.usAll)
const usLast = seasonStats(morel.usY)
// Named examples need a solid sample, so one odd year in a small state cannot lead the page.
const solid = withSeason.filter((r) => r.st.inWindow >= 100)
const earliest = solid.slice(0, 3)
const latest = solid.filter((r) => r.s.abbr !== 'AK').slice(-3).reverse()
const topStates = [...rows].sort((a, b) => b.st.total - a.st.total).slice(0, 5)
const gyroTotal = sum(morel.gyromitra)
const verpaTotal = sum(morel.verpa)
const gyroPeak = 1 + morel.gyromitra.indexOf(Math.max(...morel.gyromitra))
const verpaPeak = 1 + morel.verpa.indexOf(Math.max(...morel.verpa))
const speciesNamed = sum(morel.species.map((x) => x.count))
const firstYear = Object.keys(morel.byYear)[0]
const find = (abbr: string) => rows.find((r) => r.s.abbr === abbr)!
const list = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0] ?? '')
const DESCRIPTION = `Morel mushroom map built from ${fmt(total)} photo records: see which states are active each week, when your state peaks, and the newest sightings.`

const FAQ = [
  {
    q: `When is morel mushroom season in ${SEASON}?`,
    a: `In the records, morels start in ${list(earliest.map((r) => r.s.name))} in mid-March and reach ${list(latest.map((r) => r.s.name))} by late May or June. Across the United States the busiest week is ${weekLabel(usStats.peak, SEASON)}. The weather of the year can move a state by a week or two in either direction.`,
  },
  {
    q: 'Where are morels being found right now?',
    a: 'The live feed on this page lists the newest morel records from iNaturalist, with the date and the place as the observer wrote it. Set the slider to the current week to see which states are usually active now.',
  },
  {
    q: 'How fast do morels move north?',
    a: `In ${trend.n} states east of the Rockies, the middle of the season arrives about ${trend.daysPerDegree.toFixed(1)} days later for each degree of latitude. That works out to roughly ${Math.round(trend.milesPerDay)} miles a day.`,
  },
  {
    q: 'Does the map show exact morel spots?',
    a: 'No. The map works at state level. Many observers hide the exact location of a morel record, and a past record does not mean morels will be there again. The map tells you when to look, not where to dig.',
  },
  {
    q: 'Which state has the most morel records?',
    a: `${topStates[0].s.name} has the most with ${fmt(topStates[0].st.total)}, followed by ${list(topStates.slice(1).map((r) => `${r.s.name} (${fmt(r.st.total)})`))}. Record counts follow where people upload photos, so they do not measure how many morels grow in a state.`,
  },
  {
    q: 'Are there morels in Florida, Louisiana or Hawaii?',
    a: `Records are rare there. The data holds ${find('FL').st.total} morel ${find('FL').st.total === 1 ? 'record' : 'records'} from Florida, ${find('LA').st.total} from Louisiana and ${find('HI').st.total} from Hawaii, too few to read a season from.`,
  },
  {
    q: 'How often is the morel map updated?',
    a: `The season table and the map use a data pull dated ${pulled}. The live feed and the current-year count are fetched from iNaturalist each time the page is opened.`,
  },
]

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { type: 'article', title: TITLE, description: DESCRIPTION, url: PAGE_URL },
}

const schemaData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${PAGE_URL}#article`,
      url: PAGE_URL,
      headline: TITLE,
      description: DESCRIPTION,
      datePublished: '2026-12-23',
      dateModified: morel.fetched,
      inLanguage: 'en-US',
      author: { '@type': 'Organization', '@id': ORG_ID, name: 'Mushroom Identifiers', url: 'https://mushroomidentifiers.com/' },
      publisher: { '@type': 'Organization', '@id': ORG_ID, name: 'Mushroom Identifiers', url: 'https://mushroomidentifiers.com/' },
      mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
    },
    {
      '@type': 'Dataset',
      '@id': `${PAGE_URL}#dataset`,
      name: 'Morel mushroom records in the United States by state and week',
      description: `Weekly counts of ${fmt(total)} verifiable iNaturalist observations identified as Morchella in the United States, by state, ${firstYear} to ${morel.year}.`,
      url: PAGE_URL,
      creator: { '@type': 'Organization', '@id': ORG_ID, name: 'Mushroom Identifiers' },
      isBasedOn: 'https://www.inaturalist.org/taxa/56830-Morchella',
      dateModified: morel.fetched,
      temporalCoverage: `${firstYear}/${morel.year}`,
      spatialCoverage: { '@type': 'Place', name: 'United States' },
      variableMeasured: ['Observation count per ISO week', 'Week of first 10% of records', 'Busiest week', 'Week of 90% of records'],
      keywords: ['morel mushroom map', 'morel season by state', 'Morchella', 'morel sightings'],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mushroomidentifiers.com/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://mushroomidentifiers.com/blog' },
        { '@type': 'ListItem', position: 3, name: `Morel Mushroom Map ${SEASON}`, item: PAGE_URL },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}

/* ── Layout primitives ── */
const Section = ({ children }: { children: React.ReactNode }) => <section className="mb-10">{children}</section>
const H2 = ({ id, children }: { id?: string; children: React.ReactNode }) => (
  <h2 id={id} className="font-playfair text-2xl md:text-3xl font-bold mb-4 mt-2" style={{ color: 'var(--text-primary)' }}>{children}</h2>
)
const P = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>{children}</p>
)
const B = ({ children }: { children: React.ReactNode }) => <strong style={{ color: 'var(--text-primary)' }}>{children}</strong>
const A = ({ href, children }: { href: string; children: React.ReactNode }) =>
  href.startsWith('/') ? (
    <Link href={href} className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{children}</Link>
  ) : (
    <a href={href} target="_blank" rel="noopener" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{children}</a>
  )
const th = 'text-left p-3 font-semibold whitespace-nowrap'
const td = 'p-3 align-top'

export default function MorelMushroomMapPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />

      <div className="min-h-screen pt-24 pb-20" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-10 items-start">
            <article className="min-w-0 flex-1 max-w-4xl">
              <nav className="flex items-center gap-2 text-xs mb-8 flex-wrap" style={{ color: 'var(--text-faint)' }}>
                <Link href="/" className="hover:underline" style={{ color: 'var(--accent)' }}>Home</Link>
                <span>/</span>
                <Link href="/blog" className="hover:underline" style={{ color: 'var(--accent)' }}>Blog</Link>
                <span>/</span>
                <span>Morel Mushroom Map</span>
              </nav>

              <div className="mb-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold" style={{ background: 'var(--accent-bg)', color: 'var(--accent)' }}>Interactive Map</span>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold" style={{ background: 'var(--accent-bg)', color: 'var(--accent)' }}>{fmt(total)} records</span>
                </div>
                <h1 className="font-playfair text-3xl md:text-5xl font-bold leading-tight mb-4" style={{ color: 'var(--text-primary)' }}>
                  Morel Mushroom Map {SEASON}: Sightings and Season by State
                </h1>
                <AuthorBlock updatedAt="Dec 23, 2026" />
                <LiveViewCount slug={SLUG} className="mb-2" />
                <P>
                  <B>Morels show up first in {list(earliest.map((r) => r.s.name))} in mid-March and reach the northern states by late May.</B>{' '}
                  This morel mushroom map plots {fmt(total)} photo records from iNaturalist by state and by week. Across {trend.n} states east of the Rockies, the middle of the season arrives about {trend.daysPerDegree.toFixed(1)} days later for each degree of latitude, which is roughly {Math.round(trend.milesPerDay)} miles a day. Drag the slider, tap your state, then check the newest records in the live feed.
                </P>
              </div>

              <div className="rounded-2xl p-5 mb-2" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }}>
                <h3 className="font-playfair text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Key Takeaways</h3>
                <ul className="space-y-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <li>The busiest week for morel records in the United States is <B>{weekLabel(usStats.peak, SEASON)}</B>. In {morel.year} it was {weekLabel(usLast.peak, morel.year)}.</li>
                  <li>{((100 * usStats.inWindow) / total).toFixed(0)}% of all records fall between early February and early July.</li>
                  <li>East of the Rockies the season moves north about <B>{Math.round(trend.milesPerDay)} miles a day</B>.</li>
                  <li>Western mountain states peak last: {list(latest.map((r) => `${r.s.name} (${weekLabel(r.st.peak, SEASON)})`))}.</li>
                  <li>False morels are recorded in the same weeks. Check every find before it goes in a basket.</li>
                  <li>The map shows timing by state. It does not show exact spots, and it does not measure how many morels grow in a state.</li>
                </ul>
              </div>

              <Section>
                <H2 id="map">Morel Mushroom Map by Week</H2>
                <P>
                  <B>Each state is colored by how busy that week is compared with the state&apos;s own best week.</B> Dark means peak weeks. Pale yellow means the first or last few records. States with fewer than {MIN_RECORDS} spring records stay blank.
                </P>
                <MorelMapClient />
              </Section>

              <PrimeBanner sub="top-morel-mushroom-map" />

              <Section>
                <H2 id="season-by-state">When Is Morel Season in Each State?</H2>
                <P>
                  <B>The table lists {withSeason.length} states with enough records to read a season, sorted from earliest to latest.</B> The dates are {SEASON} calendar weeks. The middle column is the single busiest week in the records. Most finds fall between the first and last columns.
                </P>
                <div className="rounded-2xl overflow-x-auto" style={{ border: '1px solid var(--border)' }}>
                  <table className="w-full text-sm">
                    <thead>
                      <tr style={{ background: 'var(--bg-card)' }}>
                        <th className={th} style={{ color: 'var(--accent)' }}>State</th>
                        <th className={th} style={{ color: 'var(--accent)' }}>Records</th>
                        <th className={th} style={{ color: 'var(--accent)' }}>First 10% in by</th>
                        <th className={th} style={{ color: 'var(--accent)' }}>Busiest week</th>
                        <th className={th} style={{ color: 'var(--accent)' }}>90% in by</th>
                        <th className={th} style={{ color: 'var(--accent)' }}>Busiest week in {morel.year}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {withSeason.map(({ s, st, last }) => (
                        <tr key={s.abbr} style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                          <td className={td} style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                            {s.guide ? <Link href={s.guide} className="underline underline-offset-2" style={{ color: 'var(--accent)' }}>{s.name}</Link> : s.name}
                          </td>
                          <td className={td}>{fmt(st.total)}</td>
                          <td className={td}>{weekLabel(st.start, SEASON)}</td>
                          <td className={td}>{weekLabel(st.peak, SEASON)}</td>
                          <td className={td}>{weekLabel(st.end, SEASON)}</td>
                          <td className={td}>{last.enough ? weekLabel(last.peak, morel.year) : 'Too few records'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-sm mt-3" style={{ color: 'var(--text-faint)' }}>
                  Too few spring records to read a season: {list(tooFew.map((r) => `${r.s.name} (${r.st.inWindow})`))}. State names with a link open our identification chart for that state.
                </p>
              </Section>

              <Section>
                <H2 id="moving-north">How Fast Does Morel Season Move North?</H2>
                <P>
                  <B>About {Math.round(trend.milesPerDay)} miles a day.</B> We took the week by which half of each state&apos;s spring records are in and compared it with the latitude of the middle of the state. Across {trend.n} states east of the Rockies, that midpoint falls {trend.daysPerDegree.toFixed(1)} days later for each degree of latitude. One degree is about 69 miles. Latitude alone explains {Math.round(trend.r2 * 100)}% of the difference between those states.
                </P>
                <P>
                  The practical reading: if morels are at their peak 150 miles south of you, expect your own peak in roughly {Math.round(150 / trend.milesPerDay)} days. A warm or cold spring shifts every state together, so the gap between states holds better than any fixed date.
                </P>
              </Section>

              <Section>
                <H2 id="the-west">Why Do Western States Run Later?</H2>
                <P>
                  <B>In the West the records start early on the coast and run into June in the mountains.</B> California has the most records of any state ({fmt(find('CA').st.total)}). Its first 10% are in by {weekLabel(find('CA').st.start, SEASON)}, but its busiest week is {weekLabel(find('CA').st.peak, SEASON)}. Utah, Idaho and Montana also peak in the week of {weekLabel(find('UT').st.peak, SEASON)}, and Colorado and Wyoming peak in the week of {weekLabel(find('CO').st.peak, SEASON)}.
                </P>
                <P>
                  Elevation is the likely reason. A mountain slope at the same latitude as a Midwest river bottom can hold snow into May. Latitude predicts the season well in the East and poorly in the West, which is why the miles-a-day figure above leaves the western states out.
                </P>
              </Section>

              <PrimeBanner sub="mid-morel-mushroom-map" />

              <Section>
                <H2 id="species">Which Morel Species Are in the Records?</H2>
                <P>
                  <B>The yellow morel, Morchella americana, makes up {Math.round((100 * morel.species[0].count) / speciesNamed)}% of the records that carry a species name.</B> {fmt(speciesNamed)} of the {fmt(total)} records are named to species. The rest are identified as morels without a species. {fmt(morel.research)} records are research grade, which means a second person confirmed the identification.
                </P>
                <ul className="space-y-1 text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
                  {morel.species.slice(0, 8).map((sp) => (
                    <li key={sp.name}>
                      <em>{sp.name}</em>{sp.common ? ` (${sp.common})` : ''}: {fmt(sp.count)} records
                    </li>
                  ))}
                </ul>
                <P>
                  For the features that separate a true morel from everything else, see the <A href="/morchella-esculenta">true morel identification guide</A>.
                </P>
              </Section>

              <Section>
                <H2 id="false-morels">Are False Morels Out in the Same Weeks?</H2>
                <P>
                  <B>Yes. False morels are recorded in the same weeks as true morels.</B> The same data source holds {fmt(gyroTotal)} United States records of Gyromitra, with the busiest week {weekLabel(gyroPeak, SEASON)}, and {fmt(verpaTotal)} records of Verpa, with the busiest week {weekLabel(verpaPeak, SEASON)}. A date on a map is never proof of what a mushroom is.
                </P>
                <P>
                  Slice every find from top to bottom. A true morel is one hollow chamber with the cap joined to the stem. Read the <A href="/gyromitra-esculenta">false morel guide</A> before the season, and have a local expert confirm anything you plan to eat.
                </P>
                <div className="not-prose"><IdentifyBanner /></div>
              </Section>

              <Section>
                <H2 id="method">How Was This Morel Map Made?</H2>
                <P>
                  <B>We counted every verifiable iNaturalist observation identified as a morel (genus Morchella) in the United States, by state and by week.</B> A verifiable observation has a photo, a date and a place. The pull is dated {pulled} and covers {firstYear} to {morel.year}. Weeks are ISO calendar weeks, so the same week can start up to three days earlier or later from one year to the next.
                </P>
                <ul className="space-y-2 text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
                  <li><B>Season window:</B> weeks {FIRST_WEEK} to {LAST_WEEK} (early February to early July). Winter records, mostly landscaping morels on the West Coast, are counted in the totals but not in the season dates.</li>
                  <li><B>Start, peak and end:</B> the week by which 10% of a state&apos;s spring records are in, the single busiest week, and the week by which 90% are in.</li>
                  <li><B>Map colors:</B> a three-week average compared with the state&apos;s own best week. Below 6% is quiet, below 30% is a few records, below 70% is active, the rest is peak.</li>
                  <li><B>Live feed:</B> fetched from iNaturalist by your browser when the page opens. It is not stored or edited by us.</li>
                </ul>
                <P>
                  <B>What the map cannot tell you.</B> Records follow people. A state with many observers has many records, whatever its morel crop. Records grew from {fmt(morel.byYear[firstYear])} in {firstYear} to {fmt(morel.byYear[String(morel.year)])} in {morel.year} because more people upload photos, not because there are more morels. Exact locations are often hidden. Small states swing on a handful of records.
                </P>
                <P>
                  Data source: <A href="https://www.inaturalist.org/taxa/56830-Morchella">iNaturalist, genus Morchella</A>, through the <A href="https://api.inaturalist.org/v1/docs/">iNaturalist API</A>. For state-run maps, Michigan publishes a burn-site map on its <A href="https://www.michigan.gov/dnr/things-to-do/morels">morel hunting page</A>, and the Missouri Department of Conservation keeps a <A href="https://mdc.mo.gov/discover-nature/field-guide/morels">morel field guide</A>.
                </P>
              </Section>

              <Section>
                <H2 id="faq">Frequently Asked Questions</H2>
                <div className="space-y-4">
                  {FAQ.map((f) => (
                    <div key={f.q} className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                      <h3 className="font-playfair font-bold text-base mb-2" style={{ color: 'var(--text-primary)' }}>{f.q}</h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{f.a}</p>
                    </div>
                  ))}
                </div>
              </Section>

              <Section>
                <H2 id="safety">Final Safety Reminder</H2>
                <P>
                  A map tells you when morels are being recorded. It does not identify the mushroom in your hand. False morels and other spring look-alikes grow in the same woods in the same weeks. Photograph the cap, the stem and a slice from top to bottom, run the photos through the <A href="/">free mushroom identifier</A>, then have a local mycological society or extension office confirm the find in person. If someone may have eaten a poisonous mushroom, call Poison Help at 1-800-222-1222.
                </P>
              </Section>

              <ChartLinks slug={SLUG} />
              <PrimeBanner sub="end-morel-mushroom-map" />
              <RelatedPosts currentSlug={SLUG} />
              <ViewTracker slug={SLUG} />
              <BlogComments slug={SLUG} />
            </article>
            <BlogSidebar />
          </div>
        </div>
      </div>
    </>
  )
}

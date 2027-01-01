import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import MfSeasonNow, { type SeasonRow } from '@/components/tools/g7/MfSeasonNow'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { morel, seasonStats, weekLabel, FIRST_WEEK, LAST_WEEK, MIN_RECORDS } from '@/lib/morel-map'
import { prices, retailRange, usd, type Form } from '@/lib/morel-price'
import { TOOL_TITLES, liveToolTitle } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import raw from '@/lib/data/g7-morel-hub.json'

type Region = 'Northeast' | 'Midwest' | 'South' | 'West'
type Sp = { id: number; name: string; common: string | null; us: number; states: number; regions: Record<Region, number>; top: { s: string; n: number }[] }
type Hub = { fetched: string; researchTotal: number; verifiableTotal: number; namedTotal: number; species: Sp[]; renamed: { old: string; now: string; us: number }[] }
const hub = raw as unknown as Hub

const num = (n: number) => n.toLocaleString('en-US')
const pct = (a: number, b: number) => Math.round((a / b) * 100)
const list = (x: string[]) => (x.length > 1 ? `${x.slice(0, -1).join(', ')} and ${x[x.length - 1]}` : x[0] ?? '')
const REGIONS: Region[] = ['Northeast', 'Midwest', 'South', 'West']
const INAT = 'https://api.inaturalist.org/v1/observations/species_counts?taxon_id=56830&place_id=1&quality_grade=research&hrank=species', API = 'https://api.inaturalist.org/v1/docs/'
const KUO = 'https://doi.org/10.3852/11-375', RICHARD = 'https://doi.org/10.3852/14-166'
const MDC = 'https://mdc.mo.gov/discover-nature/field-guide/morels', BIGRED = 'https://mdc.mo.gov/discover-nature/field-guide/big-red-false-morel'
const FDA = 'https://www.fda.gov/food/outbreaks-foodborne-illness/investigation-illnesses-morel-mushrooms-may-2023'

/* ── Species: research grade records per species, from the hub pull ── */
const SHOWN = hub.species.filter((s) => s.us >= 20)
const yellow = hub.species[0]
const regionsOf = (s: Sp) => REGIONS.map((r) => ({ r, n: s.regions[r] })).filter((x) => x.n / s.us >= 0.05).sort((a, b) => b.n - a.n)
const westOnly = SHOWN.filter((s) => s.regions.West / s.us >= 0.95)
const eastOnly = SHOWN.filter((s) => s.regions.West / s.us <= 0.05)
const single = hub.species.filter((s) => s.us < 20)
const provisional = hub.species.filter((s) => s.name.includes(' sp. '))
const lower = (s: Sp) => (s.common ? `the ${s.common[0].toLowerCase()}${s.common.slice(1)}` : s.name)

const esculenta = hub.species.find((s) => s.name === 'Morchella esculenta')

/* ── Season: weeks from the weekly state records behind the morel map ── */
const seasonSlug = (state: string) => `/morel-season-${state.toLowerCase().replace(/ /g, '-')}`
const stats = morel.states.filter((s) => s.abbr !== 'DC').map((s) => ({ s, st: seasonStats(s.all) })).sort((a, b) => a.s.name.localeCompare(b.s.name))
const withSeason = stats.filter((x) => x.st.enough)
const us = seasonStats(morel.usAll)
const outside = ((1 - us.inWindow / us.total) * 100).toFixed(1)
const peaks = Array.from(new Set(withSeason.map((x) => x.st.peak))).sort((a, b) => a - b).map((wk) => ({ wk, states: withSeason.filter((x) => x.st.peak === wk).map((x) => x.s.name) }))
const busiest = [...peaks].sort((a, b) => b.states.length - a.states.length)[0]
const statePages = Object.keys(TOOL_TITLES).filter((k) => k.startsWith('/morel-season-')).length
const mapDate = longDate(morel.fetched)

/* ── Prices: the listings behind the morel price check ── */
const FORMS: { f: Form; label: string }[] = [{ f: 'fresh', label: 'Fresh' }, { f: 'frozen', label: 'Frozen' }, { f: 'dried', label: 'Dried' }]
const priceRows = FORMS.map((x) => ({ ...x, r: retailRange(x.f), sellers: new Set(prices.retail.filter((p) => p.form === x.f).map((p) => p.seller)).size }))
const sellers = new Set(prices.retail.map((p) => p.seller)).size
const ratio = prices.dryRatio
const freshR = retailRange('fresh'), driedR = retailRange('dried')
const times = freshR && driedR ? Math.round(driedR.median / freshR.median) : 0

const CHECK: { what: string; morel: string; not: string }[] = [
  { what: '1. The cap surface', morel: 'Definite pits and ridges, like a sponge, a pinecone or a honeycomb', not: 'Lobes, folds, flaps or wrinkles that bulge outward' },
  { what: '2. Where cap meets stem', morel: 'The bottom of the cap is attached directly to the stem. In half-free morels the lower half hangs free', not: 'A brainlike or saddle-shaped cap on a stalk' },
  { what: '3. A slice from top to bottom', morel: 'Completely hollow, cap and stem', not: 'Cap and stalk are chambered, not hollow' },
  { what: '4. Season and place', morel: 'Spring, growing from the ground', not: 'Some false morels also come up at other times of year' },
]

const DESC = `Morel mushrooms in data: ${hub.species.length} species names in ${num(hub.researchTotal)} confirmed US records, a season checker for ${withSeason.length} states, a dated price table and the true morel check.`
export const morelHubMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

const faqFor = (year: number): Faq[] => [
  { q: 'What is a morel mushroom?', a: `A morel is a wild spring mushroom of the genus Morchella. It has a cap covered in pits and ridges, like a honeycomb, and the whole mushroom is hollow inside. iNaturalist holds ${num(hub.researchTotal)} confirmed records of morels in the United States under ${hub.species.length} species names.` },
  { q: 'How many types of morels are there in the United States?', a: `A 2012 revision described 19 species in North America, and a 2015 study counted 22. On iNaturalist, ${SHOWN.length} species have 20 or more confirmed US records. The American yellow morel, ${yellow.name}, makes up ${pct(yellow.us, hub.namedTotal)}% of the records named to species.` },
  { q: 'When is morel season?', a: `Across the United States the busiest week in the records is ${weekLabel(us.peak, year)}. The first states peak in the week of ${weekLabel(peaks[0].wk, year)} (${list(peaks[0].states)}) and the last in the week of ${weekLabel(peaks[peaks.length - 1].wk, year)} (${list(peaks[peaks.length - 1].states)}). Use the checker on this page for your state.` },
  { q: 'Can you eat morels raw?', a: 'No. The FDA says raw or undercooked morels have caused stomach and nerve symptoms. In a 2023 outbreak at one Montana restaurant, 51 people fell ill and 2 died after morels were served raw or lightly cooked. The FDA adds that cooking lowers the risk but is no guarantee.' },
  { q: 'How do I tell a morel from a false morel?', a: 'Slice it from top to bottom. A true morel is completely hollow and its cap has pits and ridges. The Missouri Department of Conservation says false morels have lobes, folds or wrinkles instead of pits, and a chambered inside. Have a local expert confirm any find before it is eaten.' },
  { q: 'Why are dried morels so expensive?', a: ratio ? `Morels are mostly water. Sellers in our price check say it takes about ${ratio.low} to ${ratio.high} pounds of fresh morels to make one pound dried. The FDA describes morels as commonly foraged from the wild and only sometimes cultivated. The price table on this page has the dated figures.` : 'The FDA describes morels as commonly foraged from the wild and only sometimes cultivated. The price table on this page has the dated figures.' },
  { q: 'Is Morchella esculenta the American yellow morel?', a: `Not on current lists. iNaturalist files the American yellow morel as ${yellow.name}, with ${num(yellow.us)} confirmed US records, against ${esculenta ? num(esculenta.us) : 0} for Morchella esculenta. A 2015 study found only 7 morel species on both sides of the Atlantic.` },
]

export default function MorelHubPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const year = new Date().getUTCFullYear()
  const faq = faqFor(year)
  const crumb = 'Morel Mushrooms'
  const schema = toolSchema({
    slug, title, description: DESC, modified: hub.fetched, crumb, faq,
    dataset: { name: 'Morel species records in the United States by region', description: `Research grade iNaturalist records of ${hub.species.length} Morchella species names in the United States, by Census region and state, read on ${longDate(hub.fetched)}.`, variables: ['Records per species', 'States with records', 'Records per Census region', 'Peak week per state'], keywords: ['morel mushrooms', 'types of morels', 'morel season by state', 'Morchella'], creditTo: API },
  })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Morel season checker by state', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  const rows: SeasonRow[] = stats.map(({ s, st }) => ({ n: s.name, ok: st.enough, start: st.start, peak: st.peak, end: st.end, spring: st.inWindow, w: s.all.slice(FIRST_WEEK - 1, LAST_WEEK), href: liveToolTitle(seasonSlug(s.name)) ? seasonSlug(s.name) : null }))
  const pick = rows.some((r) => r.n === 'Michigan') ? 'Michigan' : rows[0].n

  return (
    <ToolShell slug={slug} h1={title} crumb={crumb} badges={['Morel Guide', `${num(hub.researchTotal)} confirmed records`]} updated={shortDate(hub.fetched)} schema={schema}>
      <P><B>A morel is a wild spring mushroom of the genus Morchella, with a honeycomb cap of pits and ridges and a body that is hollow from tip to base.</B> iNaturalist holds {num(hub.researchTotal)} confirmed records of morels in the United States under {hub.species.length} species names. This page counts them by species and region, checks the season in your state, and shows dated prices and the checks that separate a true morel from a false one.</P>

      <MfSeasonNow rows={rows} first={FIRST_WEEK} last={LAST_WEEK} min={MIN_RECORDS} pick={pick} />

      <Takeaways>
        <li><B>Most common:</B> the American yellow morel (<i>{yellow.name}</i>) is {num(yellow.us)} of {num(hub.namedTotal)} records named to species, or {pct(yellow.us, hub.namedTotal)}%.</li>
        <li><B>East and West differ:</B> {westOnly.length} of the {SHOWN.length} species with 20 or more records have at least 95% of their records in the West, and {eastOnly.length} have at least 95% in the other three regions.</li>
        <li><B>Season:</B> the busiest week in the United States is {weekLabel(us.peak, year)}. State peaks run from {weekLabel(peaks[0].wk, year)} to {weekLabel(peaks[peaks.length - 1].wk, year)}.</li>
        {ratio && <li><B>Fresh against dried:</B> sellers say about {ratio.low} to {ratio.high} pounds of fresh morels make one pound dried.</li>}
        <li><B>Never raw:</B> the FDA counted 51 illnesses and 2 deaths in 2023 where morels were served raw or lightly cooked.</li>
      </Takeaways>

      <PrimeBanner sub={`top-${slug.slice(1)}`} />

      <Section>
        <H2 id="types">What Types of Morels Grow in the United States?</H2>
        <P><B>{SHOWN.length} morel species have 20 or more confirmed records in the United States, and one of them, the American yellow morel, holds {pct(yellow.us, hub.namedTotal)}% of the total.</B> The table counts research grade records on iNaturalist, which means at least two people agreed on the name. Regions are the four Census regions. A region is listed when it holds at least 5% of a species&apos; records.</P>
        <Table head={['Species', 'Common name', 'Confirmed records', 'States and DC', 'Recorded in', 'Top states']}>
          {SHOWN.map((s) => (
            <Row key={s.id}>
              <td className={td} style={{ ...strong, minWidth: 150 }}><i>{s.name}</i></td>
              <td className={td} style={{ minWidth: 120 }}>{s.common ?? 'None listed'}</td>
              <td className={td}>{num(s.us)}</td>
              <td className={td}>{s.states}</td>
              <td className={td} style={{ minWidth: 150 }}>{regionsOf(s).map((x) => `${x.r} ${pct(x.n, s.us)}%`).join(', ')}</td>
              <td className={td} style={{ minWidth: 170 }}>{s.top.map((t) => `${t.s} (${num(t.n)})`).join(', ')}</td>
            </Row>
          ))}
        </Table>
        <P>Another {single.length} names have fewer than 20 confirmed records each, {num(single.reduce((a, s) => a + s.us, 0))} records in all. {provisional.length} of the {hub.species.length} names are provisional ones, written like <i>{provisional[0].name}</i>, that still wait for a formal description. Counts follow where people upload photos, so they show where each species is reported, not how many grow there.</P>
        <P>Morels that fruit after a wildfire get their own page: the <To slug="/burn-morels">burn morel map</To>. For photos and the features of the yellow morel, see the <A href="/morchella-esculenta">true morel identification guide</A>.</P>
      </Section>

      <Section>
        <H2 id="names">Why Do Morel Names Keep Changing?</H2>
        <P><B>Because DNA studies showed that a few old names covered many species that look alike.</B> A <A href={KUO}>2012 revision in Mycologia</A> described 19 species from North America, 14 of them new to science. A <A href={RICHARD}>2015 study in the same journal</A> compared type collections from both continents. It counted 22 species in North America and 21 in Europe, with only 7 found on both, and it gave the accepted name and the later duplicates for 11 species.</P>
        <P>That is why one morel can carry two names in two books. iNaturalist now files {list(hub.renamed.map((r) => `${r.old} under ${r.now}`))}. It holds {esculenta ? num(esculenta.us) : 0} confirmed US {esculenta && esculenta.us === 1 ? 'record' : 'records'} of <i>Morchella esculenta</i>, the name in the address of our own yellow morel guide, against {num(yellow.us)} of <i>{yellow.name}</i>.</P>
        <P>For a picker the practical point is smaller than it sounds. Every name in the table above is a true morel, and the four checks further down apply to all of them.</P>
      </Section>

      <Section>
        <H2 id="season">When Does Each State Peak?</H2>
        <P><B>State peaks run from the week of {weekLabel(peaks[0].wk, year)} to the week of {weekLabel(peaks[peaks.length - 1].wk, year)}, and {busiest.states.length} states share the busiest week, {weekLabel(busiest.wk, year)}.</B> The calendar groups the {withSeason.length} states with at least {MIN_RECORDS} spring records by their single busiest week. It is built from the weekly records behind our <To slug="/morel-mushroom-map">morel mushroom map</To>, read on {mapDate}. States with a link have their own page with a county map.</P>
        <Table head={[`Busiest week (${year} dates)`, 'States']}>
          {peaks.map((p) => (
            <Row key={p.wk} mark={p.wk === us.peak}>
              <td className={td} style={{ ...strong, whiteSpace: 'nowrap' }}>{weekLabel(p.wk, year)}</td>
              <td className={td}>{p.states.map((n, i) => (<span key={n}>{i > 0 ? ', ' : ''}{TOOL_TITLES[seasonSlug(n)] ? <To slug={seasonSlug(n)}>{n}</To> : n}</span>))}</td>
            </Row>
          ))}
        </Table>
        <P>The marked row is the busiest week for the country as a whole. In the West the peak says less, because records start early on the coast and run into June in the mountains. The <A href="/morel-mushroom-season">month-by-month season chart</A> and the <A href="/michigan-morel-mushrooms">Michigan morel guide</A> go deeper.</P>
      </Section>

      <Section>
        <H2 id="price">How Much Do Morels Cost?</H2>
        <P><B>Dried morels cost {times ? `about ${times} times` : 'several times'} more per pound than fresh ones, because most of a fresh morel is water.</B> The table is a snapshot of {prices.retail.length} listings at {sellers} US sellers, each read from the seller&apos;s own page on {longDate(prices.checked)}. {ratio ? `Sellers in that check say about ${ratio.low} to ${ratio.high} pounds of fresh morels make one pound dried.` : ''}</P>
        <Table head={['Form', 'Listings', 'Sellers', 'Lowest per pound', 'Middle per pound', 'Highest per pound', 'Checked']}>
          {priceRows.map((x) => x.r && (
            <Row key={x.f}>
              <td className={td} style={strong}>{x.label}</td><td className={td}>{x.r.n}</td><td className={td}>{x.sellers}</td>
              <td className={td}>{usd(x.r.low)}</td><td className={td}>{usd(x.r.median)}</td><td className={td}>{usd(x.r.high)}</td>
              <td className={td} style={{ whiteSpace: 'nowrap' }}>{shortDate(prices.checked)}</td>
            </Row>
          ))}
        </Table>
        <P>Every listing, a value calculator and the state rules on selling wild morels are in the <To slug="/morel-mushroom-price">morel price check</To>. Calories and nutrients are in <To slug="/morel-mushroom-nutrition-facts">morel nutrition facts</To>.</P>
      </Section>

      <Section>
        <H2 id="true-morel">How Do You Tell a True Morel From a False Morel?</H2>
        <P><B>Check four things, and let the slice decide: a true morel is completely hollow from the tip of the cap to the base of the stem.</B> The four points below follow the <A href={MDC}>Missouri Department of Conservation field guide</A>.</P>
        <Table head={['Check', 'True morel', 'False morel and other lookalikes']}>
          {CHECK.map((c) => (<Row key={c.what}><td className={td} style={{ ...strong, minWidth: 130 }}>{c.what}</td><td className={td} style={{ minWidth: 180 }}>{c.morel}</td><td className={td} style={{ minWidth: 180 }}>{c.not}</td></Row>))}
        </Table>
        <P>Season is the weakest of the four checks: {outside}% of US morel records fall outside early February to early July, and false morels are recorded in the same spring weeks. The data behind our map holds {num(morel.gyromitra.reduce((a, b) => a + b, 0))} US records of Gyromitra and {num(morel.verpa.reduce((a, b) => a + b, 0))} of Verpa. The same agency calls it safest to treat all false morels as toxic, and <A href={BIGRED}>its page on the big red false morel</A> explains why: the amount of the toxin gyromitrin differs by species and strain and cannot be seen. The <A href={FDA}>FDA</A> says gyromitrin can be fatal in small amounts and that cooking breaks it down only in part.</P>
        <P>Side-by-side photos are in <A href="/morel-vs-false-morel">morel vs false morel</A> and the <A href="/gyromitra-esculenta">false morel guide</A>.</P>
        <div className="not-prose"><IdentifyBanner /></div>
      </Section>

      <Section>
        <H2 id="cooking">Do Morels Have to Be Cooked?</H2>
        <P><B>Yes. Raw and undercooked true morels have made people ill, and in 2023 two people died.</B> The <A href={FDA}>FDA investigation</A> of one Montana restaurant counted 51 illnesses, 3 hospital stays and 2 deaths as of July 19, 2023. The morels were imported and cultivated, and they were served raw or lightly cooked. Other restaurants received morels from the same importer, cooked them and reported no illnesses. Samples from the restaurant were screened for pesticides, heavy metals, toxins and pathogens, with no significant findings.</P>
        <P>The FDA&apos;s wording is careful: cooking can reduce the risk, but there is &quot;no guarantee of safety even if cooking steps are taken.&quot; It also says the toxins in morels are not fully understood. What the CDC found about each dish, and cleaning, soaking and storage times by source, are in <To slug="/how-to-clean-morels">how to clean and store morels</To>.</P>
      </Section>

      <Section>
        <H2 id="where">Where Do Morels Grow?</H2>
        <P><B>On the ground in moist woods and river bottoms, often near ash, dying elm and apple trees, under both hardwoods and conifers.</B> That is how the <A href={MDC}>Missouri Department of Conservation</A> describes it, and it adds that morels are common but hard to see against the forest floor. Our records add the regional split: {list(westOnly.slice(0, 3).map(lower))} are western, while {list(eastOnly.slice(0, 3).map(lower))} are recorded in the Midwest, Northeast and South.</P>
        <Bullets>
          <li><B>By tree and habitat:</B> <A href="/where-to-find-morel-mushrooms">where to find morel mushrooms</A>.</li>
          <li><B>By week and state:</B> the <To slug="/morel-mushroom-map">morel mushroom map</To> and {statePages} state pages, linked in the calendar above.</li>
          <li><B>After wildfire:</B> the <To slug="/burn-morels">map of last year&apos;s burns</To>.</li>
          <li><B>Recent finds near you and your own spots:</B> the <To slug="/mushroom-tracker">mushroom tracker</To>. Land rules are in <To slug="/mushroom-foraging">mushroom foraging rules by state</To>.</li>
          <li><B>At home:</B> what field trials say about <To slug="/how-to-grow-morels">growing morels</To>.</li>
        </Bullets>
      </Section>

      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Species counts:</B> iNaturalist, genus Morchella, through the <A href={API}>iNaturalist API</A> (<A href={INAT}>the query for the United States</A>): research grade observations in the United States and in each state, read on {longDate(hub.fetched)}. {num(hub.researchTotal)} of {num(hub.verifiableTotal)} dated photo records are research grade, and {num(hub.namedTotal)} of those carry a species name.</li>
          <li><B>Season weeks:</B> weekly counts of all dated photo records per state, read on {mapDate}. A state needs {MIN_RECORDS} spring records. Start and end are the weeks by which 10% and 90% of spring records are in.</li>
          <li><B>Names:</B> Kuo and others, <A href={KUO}>Mycologia 2012</A>, and Richard and others, <A href={RICHARD}>Mycologia 2015</A>. We read the abstracts. Old names were looked up in the iNaturalist taxonomy on {longDate(hub.fetched)}.</li>
          <li><B>Identification and habitat:</B> <A href={MDC}>Missouri Department of Conservation, morels</A> and <A href={BIGRED}>big red false morel</A>. It describes Missouri, so western species may differ in color and timing.</li>
          <li><B>Cooking and false morel toxin:</B> <A href={FDA}>FDA outbreak investigation</A>, with case counts as of July 19, 2023.</li>
          <li><B>Prices:</B> seller pages read on {longDate(prices.checked)}. They are a snapshot, not a quote.</li>
          <li><B>Limits:</B> photo records follow people, trails and weekends. The 2015 study says morel species look much alike and vary in color and shape, so a species name on a photo record is less certain than the genus.</li>
        </Bullets>
      </Section>

      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>

      <P><B>A date, a map or a photo match does not identify the mushroom in your hand.</B> Slice every find, run your photos through the <A href="/">free mushroom identifier</A> as a first step, and have a local expert confirm it before anyone eats it. Cook morels fully. If someone may have eaten a poisonous mushroom, call Poison Help at 1-800-222-1222.</P>
    </ToolShell>
  )
}

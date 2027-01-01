import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GhDayCountdown from './GhDayCountdown'
import GhDayChart from './GhDayChart'
import To from '@/components/tools/g5/To'
import { DAY, mil, usdMil, pct } from './GhDayData'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = DAY.read
const S = DAY.seasons
const first = S[0]; const last = S[S.length - 1]; const prev = S[S.length - 2]
const L = DAY.latest
const peakValue = S.reduce((a, b) => (b.value > a.value ? b : a))
const lowShare = S.reduce((a, b) => (b.paShare < a.paShare ? b : a))
const volDrop = Math.abs(pct(last.vol, first.vol))
const paPct = Math.round(last.paShare)
const spShareValue = Math.round((last.spValue / last.value) * 100)
const spShareVol = ((last.spVol / last.vol) * 100).toFixed(1)
const perDay = (L.perDay / 1_000_000).toFixed(2)
const freshPct = Math.round((L.fresh / last.agVol) * 100)
const brownPct = Math.round((L.brown / last.agVol) * 100)
const rep = (k: string) => DAY.reports[k]
const newest = rep(last.rep)
const aussie = DAY.calendars.filter((c) => /Australia/.test(c.origin)).length
/** A source name, linked unless the page is one we read but do not link. */
const Ref = ({ u, children }: { u: string; children: React.ReactNode }) => (u ? <A href={u}>{children}</A> : <>{children}</>)
const DESC = `National Mushroom Day is October 15 every year. Live countdown, who started it, and USDA numbers: ${mil(last.vol)} million pounds of US mushrooms sold in ${last.s}.`

const faq: Faq[] = [
  { q: 'When is National Mushroom Day?', a: `National Mushroom Day is October 15 every year in the United States. The date is fixed, so the weekday changes: Friday in 2027, Sunday in 2028 and Monday in 2029. All ${DAY.calendars.length} holiday calendars we checked list the same date.` },
  { q: 'Who started National Mushroom Day?', a: `No founder is on record. ${aussie} of the ${DAY.calendars.length} calendars say the day began in Australia as a growers' campaign, one says it could not find who created it, and the rest name nobody. The Australian growers' association itself promotes October 15 as World Mushroom Day and does not claim to have founded the American day.` },
  { q: 'Is National Mushroom Day an official holiday?', a: 'No. It is an unofficial food day kept alive by holiday calendars, growers and social media. Nobody gets the day off, and none of the sources we read points to a law or proclamation behind it.' },
  { q: 'When is National Mushroom Month?', a: 'September. The Mushroom Council, the promotion board of US mushroom growers, says so in its own press material. National Day Calendar dates the month to 1993, after the Mushroom Promotion, Research and Consumer Information Act was signed on November 28, 1990.' },
  { q: 'How many mushrooms does the United States grow?', a: `Growers sold ${mil(last.vol)} million pounds in the ${last.s} season, worth ${usdMil(last.value)}, according to the USDA report of August 2026. That is about ${perDay} million pounds a day, and ${volDrop}% fewer pounds than in ${first.s}.` },
  { q: 'Which state grows the most mushrooms?', a: `Pennsylvania, by a wide margin. It sold ${mil(last.paVol)} million pounds of Agaricus mushrooms (white button, cremini and portobello) in ${last.s}, which is ${paPct}% of the national total for that group.` },
  { q: 'Is there a World Mushroom Day?', a: 'The Australian Mushroom Growers Association markets October 15 as World Mushroom Day. Japan also marks October 15 as Mushroom Day, a date set by the Japan Special Forest Products Promotion Association.' },
]

export const mushroomDayMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function MushroomDayPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'National Mushroom Day', faq, dataset: { name: `US mushroom sales by season, ${first.s} to ${last.s}`, description: `Pounds sold, value of sales, average grower price, Pennsylvania share and specialty mushroom sales for ${S.length} seasons, taken from three USDA NASS Mushrooms reports.`, variables: ['Season', 'Volume of sales', 'Value of sales', 'Price per pound', 'Pennsylvania share of Agaricus volume', 'Specialty mushroom value'], keywords: ['national mushroom day', 'national mushroom month', 'US mushroom production', 'mushroom statistics'], creditTo: 'USDA National Agricultural Statistics Service, Mushrooms' } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'National Mushroom Day countdown', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="National Mushroom Day" badges={['Countdown', `${S.length} seasons of USDA data`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>National Mushroom Day is October 15 every year in the United States, and September is National Mushroom Month, according to the Mushroom Council.</B> The day has no founder on record and is not an official holiday. Behind it stands a real crop: US growers sold {mil(last.vol)} million pounds of mushrooms in the {last.s} season.</P>
      <GhDayCountdown />
      <Takeaways>
        <li><B>Date:</B> October 15, every year. All {DAY.calendars.length} holiday calendars we checked agree.</li>
        <li><B>Month:</B> September is National Mushroom Month, run by the Mushroom Council.</li>
        <li><B>Founder:</B> none on record. {aussie} calendars point to Australian growers, and Japan keeps its own Mushroom Day on October 15.</li>
        <li><B>US crop:</B> {mil(last.vol)} million pounds sold in {last.s}, worth {usdMil(last.value)}. That is {volDrop}% fewer pounds than in {first.s}.</li>
        <li><B>Pennsylvania:</B> {paPct}% of all Agaricus pounds, the highest share in the {S.length} seasons we charted.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="numbers">How Many Mushrooms Does the US Grow?</H2>
        <P><B>US growers sold {mil(last.vol)} million pounds in {last.s}, about {perDay} million pounds a day, for {usdMil(last.value)}.</B> The average price paid to growers was ${last.price.toFixed(2)} a pound. Across the {S.length} seasons below, value was highest in {peakValue.s}, at {usdMil(peakValue.value)}. Pick a measure to see them all.</P>
        <GhDayChart />
        <Table head={['Season', 'Pounds sold', 'Value of sales', 'Price a pound', 'Specialty sales', 'USDA report']}>{S.map((s) => (
          <Row key={s.s} mark={s === last}><td className={td} style={strong}>{s.s}</td><td className={td}>{mil(s.vol)} million</td><td className={td}>{usdMil(s.value)}</td><td className={td}>${s.price.toFixed(2)}</td><td className={td}>{usdMil(s.spValue)}</td><td className={td}><A href={rep(s.rep).u}>{rep(s.rep).title.replace('Mushrooms (', '').replace(')', '')}</A></td></Row>))}</Table>
        <P>From {prev.s} to {last.s}, pounds fell {Math.abs(pct(last.vol, prev.vol))}% and value fell {Math.abs(pct(last.value, prev.value))}%, because the price dropped from ${prev.price.toFixed(2)} to ${last.price.toFixed(2)} a pound. Prices here are what growers receive at the first sale, not store prices. For those, see <To slug="/mushroom-price-per-pound">mushroom price per pound</To>.</P>
      </Section>
      <Section>
        <H2 id="states">Which States Grow the Most Mushrooms?</H2>
        <P><B>Pennsylvania grew {paPct}% of the country&apos;s Agaricus mushrooms in {last.s}: {mil(last.paVol)} million of {mil(last.agVol)} million pounds.</B> Agaricus is the group that holds white button, cremini and portobello. Its share was lowest in {lowShare.s}, at {lowShare.paShare.toFixed(1)}%. The center is Chester County, home of the <A href="/mushroom-farms-in-kennett-square-pa">Kennett Square mushroom farms</A>: a <A href={DAY.chester.u}>USDA release for {DAY.chester.s}</A> put that one county at {DAY.chester.mil} million pounds, {DAY.chester.share}% of the state&apos;s Agaricus crop that season.</P>
        <Table head={['Season', 'Pennsylvania', 'California', 'Other states', 'US Agaricus', 'Pennsylvania share']}>{S.map((s) => (
          <Row key={s.s} mark={s === last}><td className={td} style={strong}>{s.s}</td><td className={td}>{mil(s.paVol)}</td><td className={td}>{s.caVol === null ? 'Withheld' : mil(s.caVol)}</td><td className={td}>{mil(s.otherVol)}</td><td className={td}>{mil(s.agVol)}</td><td className={td} style={strong}>{s.paShare.toFixed(1)}%</td></Row>))}</Table>
        <P>Figures are millions of pounds sold. USDA names only two states. California stood at {mil(S[5].caVol ?? 0)} million pounds in {S[5].s}, then its number was withheld to protect single farms and folded into &quot;other states&quot;, which is why that column jumps. The other states are Maryland, Oklahoma, Tennessee and Texas, plus Florida and Illinois through {S[4].s}. The share is our division of the two USDA columns. USDA prints it rounded, as {paPct} percent.</P>
      </Section>
      <Section>
        <H2 id="kinds">What Kinds of Mushrooms Does the US Grow?</H2>
        <P><B>Almost all of it is Agaricus: {mil(last.agVol)} million of the {mil(last.vol)} million pounds sold in {last.s}.</B> Brown mushrooms, meaning cremini and portobello, made up {mil(L.brown)} million pounds, or {brownPct}% of the Agaricus crop. About {freshPct}% of Agaricus went to the fresh market and the rest to processing.</P>
        <Table head={['Specialty kind', 'Pounds sold', 'Value of sales', 'Grower price a pound']}>
          {L.kinds.map((k) => (<Row key={k.n}><td className={td} style={strong}>{k.n}</td><td className={td}>{mil(k.vol)} million</td><td className={td}>${(k.value / 1000).toFixed(1)} million</td><td className={td}>${k.price.toFixed(2)}</td></Row>))}
          <Row mark><td className={td} style={strong}>All specialty</td><td className={td}>{mil(last.spVol)} million</td><td className={td}>${(last.spValue / 1000).toFixed(1)} million</td><td className={td}>${L.spPrice.toFixed(2)}</td></Row>
        </Table>
        <P>Specialty mushrooms were {spShareVol}% of the pounds but {spShareValue}% of the money in {last.s}. Growers also raised {L.organicGrown} million pounds under organic certification and sold {L.organicSold} million pounds of it as organic. Nutrition for the big three is on our pages for <A href="/portobello-mushroom-nutrition-facts">portobello</A>, <To slug="/shiitake-mushroom-nutrition-facts">shiitake</To> and <To slug="/oyster-mushroom-nutrition-facts">oyster mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="founder">Who Started National Mushroom Day?</H2>
        <P><B>Nobody can say for sure.</B> We read {DAY.calendars.length} holiday calendars. All give October 15, but they do not agree on where the day came from.</P>
        <Table head={['Calendar', 'Date given', 'What it says about the origin']}>{DAY.calendars.map((c) => (
          <Row key={c.n}><td className={td} style={{ ...strong, minWidth: 140 }}><Ref u={c.u}>{c.n}</Ref></td><td className={td}>{c.date}</td><td className={td}>{c.origin}</td></Row>))}</Table>
        <P>The Australian claim is hard to confirm. The Australian Mushroom Growers Association does promote October 15 on its own site, but as World Mushroom Day, and that page does not say it founded the American day. Japan has a firmer record: the <A href={DAY.links.japan}>Forestry Agency of Japan</A> writes that October 15 is Mushroom Day, set by the Japan Special Forest Products Promotion Association to promote eating and growing mushrooms. A <A href={DAY.links.japanYear}>Japanese calendar reference</A> gives the year as 1995. None of these sources links the Japanese day to the American one, so we do not either.</P>
      </Section>
      <Section>
        <H2 id="month">Is National Mushroom Day the Same as National Mushroom Month?</H2>
        <P><B>No. The day is October 15 and the month is September.</B> The month has a clear owner. The <A href={DAY.links.councilMonth}>Mushroom Council</A> opens its own press release with &quot;September is National Mushroom Month&quot;, and <A href={DAY.links.ndcMonth}>National Day Calendar</A> traces the month to the Mushroom Promotion, Research and Consumer Information Act of 1990, with the first month held in 1993.</P>
        <Table head={['When', 'Name', 'Where', 'Who is behind it', 'Source']}>{DAY.dates.map((d) => (
          <Row key={d.what + d.where}><td className={td} style={{ ...strong, minWidth: 110 }}>{d.when}</td><td className={td} style={{ minWidth: 150 }}>{d.what}</td><td className={td}>{d.where}</td><td className={td} style={{ minWidth: 200 }}>{d.by}</td><td className={td}><Ref u={d.u}>{d.n}</Ref></td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="celebrate">How Do People Mark National Mushroom Day?</H2>
        <Bullets>
          <li><B>Visit a grower.</B> Many small farms sell at the door or give tours. Start with <To slug="/mushroom-farms-near-me">mushroom farms near me</To>.</li>
          <li><B>Go to a festival.</B> The <To slug="/mushroom-festivals">mushroom festival calendar</To> lists dates by state.</li>
          <li><B>Cook a kind you have never bought.</B> Shiitake and oyster are the two specialty kinds USDA counts by name.</li>
          <li><B>Learn one wild mushroom.</B> Take a photo on a walk and get a first name from the <A href="/">free mushroom identifier</A>, then make a <A href="/spore-print">spore print</A> to check it.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Crop numbers:</B> USDA National Agricultural Statistics Service, Mushrooms, the reports released {longDate(rep('2021').released)}, {longDate(rep('2024').released)} and {longDate(newest.released)}. USDA&apos;s own servers refused our reader, so we used the copies the <A href={DAY.reportsPage}>Mushroom Council posts on its NASS report page</A>: <A href={rep('2021').u}>2021</A>, <A href={rep('2024').u}>2024</A>, <A href={newest.u}>2026</A>.</li>
          <li><B>Revisions:</B> USDA revises each season one year later, so every row uses the newest report that covers it. The {DAY.revised.s} season moved the most: the <A href={rep(DAY.revised.rep).u}>2023 report</A> first gave {DAY.revised.firstMil} million pounds and the 2024 report raised it to {mil(S[4].vol)} million.</li>
          <li><B>Coverage:</B> the totals include {L.states.length} states from {S[5].s} on ({L.states.join(', ')}) and {L.statesBefore.length} before that. A specialty grower counts with at least 200 logs or some indoor growing area and $200 in sales. Hobby growers and wild pickers are not in these numbers.</li>
          <li><B>Our arithmetic:</B> pounds a day is the season total divided by 365. Shares and percent changes are computed from the USDA columns.</li>
          <li><B>Second copy:</B> the growers&apos; association repeated the {last.s} headline figures in a <A href={DAY.links.press}>press release</A>.</li>
          <li><B>The date:</B> {DAY.calendars.map((c, i) => (<span key={c.n}>{i ? ', ' : ''}<Ref u={c.u}>{c.n}</Ref></span>))}. Read {longDate(CHECKED)}. Calendar sites copy from each other, so five listings are weaker proof than they look.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>One caution for the day itself: store mushrooms and wild mushrooms are different risks.</B> Never eat a wild mushroom on the strength of a photo or an app. Use the <A href="/">free mushroom identifier</A> for a first name, then have a local expert confirm it in hand.</P>
    </ToolShell>
  )
}

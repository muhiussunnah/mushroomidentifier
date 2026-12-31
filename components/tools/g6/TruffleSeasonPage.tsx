import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import SeasonNow from './SeasonNow'
import To from '@/components/tools/g5/To'
import { MONTHS, TRUFFLES, T_SRC, share } from './truffles'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2027-01-01'
const NS = new Set(TRUFFLES.flatMap((t) => t.s.map((s) => s.n))).size
const DESC = `Truffle season by month for ${TRUFFLES.length} truffles, from ${NS} named sources. White Alba runs October to December, Périgord black December to March. See what is fresh today.`
const REGION = { eu: 'Europe', us: 'United States', south: 'Southern Hemisphere' }
const names = (i: number, f: (v: number) => boolean) => TRUFFLES.filter((t) => f(share(t, i))).map((t) => t.n.replace(/ truffle$/, '').replace(' (autumn black)', '').replace(' (white spring)', '')).join(', ') || 'None'
const faq: Faq[] = [
  { q: 'When is truffle season?', a: 'Some truffle is in season every month. In Europe, white Alba truffles come from October to December or January, Périgord black truffles from December to March, and summer truffles from about June to August. Australia and New Zealand fill June to August with winter black truffles.' },
  { q: 'When is white truffle season in Italy?', a: 'October 1 to January 31 in Piedmont, the home of the Alba truffle, by the region\u2019s own calendar. The three sellers we read all stop in December.' },
  { q: 'When is black truffle season?', a: 'December to mid March for the Périgord black truffle in Europe. The same species is fresh from June to August in Australia and New Zealand, because their winter is our summer.' },
  { q: 'When is truffle season in Oregon?', a: 'Oregon State University lists winter white truffles from October to February, black truffles from September to February and spring white truffles from January to June.' },
  { q: 'Are truffles in season in summer?', a: 'Yes. The black summer truffle is fresh in June and July by every source we read, and Australian and New Zealand black truffles peak at the same time. Pecan truffles in the US South are best in August and September.' },
  { q: 'What happens to truffles out of season?', a: 'Fresh ones are gone, so shops sell them frozen, in jars or as oil. A fresh truffle offered far outside every window in our table is worth a question to the seller.' },
]
export const truffleSeasonMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function TruffleSeasonPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Truffle Season', faq, dataset: { name: 'Truffle seasons by species and source', description: `Season windows for ${TRUFFLES.length} truffles in Europe, the United States, Australia and New Zealand, as printed by ${NS} sources.`, variables: ['Truffle', 'Species', 'Region', 'Source', 'Season start', 'Season end'], keywords: ['truffle season', 'white truffle season', 'black truffle season'] } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Truffle Season" badges={['Live Calendar', `${TRUFFLES.length} truffles`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Truffle season depends on the truffle: white Alba from October to December, Périgord black from December to mid March, and black summer truffles from June to August.</B> Oregon and the southern states add their own native seasons, so something is fresh in every month. The panel below checks today&apos;s date for you.</P>
      <SeasonNow />
      <Takeaways>
        <li><B>White Alba:</B> October to December. Piedmont allows gathering until January 31.</li>
        <li><B>Périgord black:</B> mid December to early March by all four sources.</li>
        <li><B>Oregon:</B> winter whites October to February, spring whites January to June.</li>
        <li><B>Pecan truffle:</B> best in August and September, from Georgia and Florida orchards.</li>
        <li><B>Fresh black truffles in July</B> come from Australia and New Zealand.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="months">Truffles by Month</H2>
        <P><B>December and January are the busiest months, with white, black and Oregon truffles in season at once.</B> The middle column lists truffles every source agrees on for the middle of that month.</P>
        <Table head={['Month', 'All sources agree', 'Only some say so']}>{MONTHS.map((m, i) => (<Row key={m}><td className={td} style={strong}>{m}</td><td className={td}>{names(i, (v) => v === 1)}</td><td className={td}>{names(i, (v) => v > 0 && v < 1)}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="sources">What Each Source Says</H2>
        <P><B>We put {NS} sources side by side, from an official Italian calendar to US universities and truffle sellers.</B></P>
        <Table head={['Truffle', 'Region', 'Season', 'Source']}>{TRUFFLES.flatMap((t) => t.s.map((s) => (<Row key={t.k + s.n}><td className={td} style={strong}>{t.n}<br /><i style={{ fontWeight: 400 }}>{t.l}</i></td><td className={td}>{REGION[t.r]}</td><td className={td}>{s.says}</td><td className={td}><A href={s.u}>{s.n}</A></td></Row>)))}</Table>
      </Section>
      <Section>
        <H2 id="disagree">Where the Sources Disagree</H2>
        <P><B>Sellers and the official Piedmont calendar do not match at the edges of the season.</B></P>
        <Bullets>
          <li><B>White truffle in September:</B> Melissa&apos;s starts then. Piedmont bans all truffle gathering in September and opens on October 1.</li>
          <li><B>White truffle in January:</B> still legal to gather in Piedmont, yet the three sellers stop in December.</li>
          <li><B>Summer truffle in May and September:</B> one or two sellers list them. Piedmont closes both months to all gathering.</li>
          <li><B>Périgord black in November:</B> one seller lists it. Piedmont opens on December 15.</li>
        </Bullets>
        <P>Other regions and countries set their own dates, so a truffle sold in Piedmont&apos;s closed months may be legal from elsewhere. If you plan to hunt, check with the region itself.</P>
      </Section>
      <Section>
        <H2 id="us">When Is Truffle Season in the US?</H2>
        <P><B>All year, if you count every native and farmed kind.</B> Oregon runs from September to June. <A href={T_SRC.opb}>Oregon festival organizers</A> found with dogs that winter whites can last into March and that black truffles have a second season in April and May. For spring whites, <A href={T_SRC.myk}>one truffle writer</A> reports that good ones are not ready until May, though the season opens in January.</P>
        <P>In the South, the <A href={T_SRC.uf}>pecan truffle</A> starts forming in late July and can go on to December. The <A href={T_SRC.noble}>Noble Research Institute</A> gives the same end and says moist soil is what keeps it going. In a <A href={T_SRC.nc}>North Carolina research orchard</A>, planted summer truffles start in May and black truffles finish in February. See the <To slug="/where-do-truffles-grow">US truffle map</To> for where each one grows.</P>
      </Section>
      <Section>
        <H2 id="buy">When Should You Buy Fresh Truffles?</H2>
        <P><B>Buy in a month that every source agrees on.</B> At the edges of a season, ask the seller where and when the truffle was dug. For current figures, see <To slug="/truffle-price">truffle prices by type</To>. For other wild mushrooms, use the <To slug="/mushroom-season">mushroom season calendar</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <P>Read {longDate(CHECKED)}. The Piedmont dates are the region&apos;s legal gathering calendar, valid from September 1, 2024. The rest are seller, grower, university and news pages, linked above. We turned loose words into dates to run the calendar: early means the 1st, mid the 15th and late the 21st. Weather moves every season by a week or more. The brumale, Oregon and pecan rows rest on one source each for their dates.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}

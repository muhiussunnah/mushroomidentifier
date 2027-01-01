import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import MfFireMap from '@/components/tools/g7/MfFireMap'
import { burn, FIRES, STATES, YEAR, FUEL, dayText, isTimber, landText, num, onForest, type Fire } from '@/components/tools/g7/MfFires'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

/* Sources, all opened on the day in burn.read. */
const NIFC = 'https://data-nifc.opendata.arcgis.com/datasets/nifc::wfigs-interagency-fire-perimeters/about'
const PADUS = 'https://doi.org/10.5066/P96WBCHS'
/* USDA Forest Service, PNW-GTR-710 (2007), Ecology and Management of Morels Harvested From the Forests of Western North America.
   fs.usda.gov refuses scripts, so the full text was read from the Internet Archive copy of the Forest Service PDF. */
const GTR = 'https://www.fs.usda.gov/pnw/pubs/pnw_gtr710.pdf'
const GTR_COPY = 'https://web.archive.org/web/20260517002253/https://www.fs.usda.gov/pnw/pubs/pnw_gtr710.pdf' // the copy we read: the Forest Service site did not answer from our network
const GREENE = 'https://pubmed.ncbi.nlm.nih.gov/20648745/'
const LARSON = 'https://doi.org/10.1016/j.foreco.2016.06.038'
const INCIWEB = 'https://inciweb.wildfire.gov/node/302618'
const NWS = 'https://www.weather.gov/otx/Postfireburnscars'
const BLM = 'https://www.blm.gov/Learn/Can-I-Keep-This'
const KTVB = 'https://www.yahoo.com/lifestyle/articles/morel-mushroom-foraging-season-begins-203703342.html'

/* Permit rules that a dated report or agency page states. One row per source; nothing filled in from memory. */
const PERMITS: { where: string; season: string; own: string; sale: string; src: string; url: string }[] = [
  { where: 'Okanogan-Wenatchee National Forest, Washington', season: '2022', own: 'Free up to 5 gallons a person a day, carrying the forest\'s free information sheet', sale: 'Permit needed to sell or to take more than 5 gallons a day: $30 for 2 days, $80 for 30 days, $100 for the season. Sold for three named fire areas (Cedar Creek, Cub Creek 2, Schneider Springs), May 2 to July 31', src: 'Lake Chelan Now, April 29, 2022', url: 'https://lakechelannow.com/morel-mushroom-harvesting-permits-go-on-sale-may-2-2/' },
  { where: 'Wallowa-Whitman, Umatilla and Malheur National Forests, Oregon', season: '2026', own: 'No permit. Up to 1 gallon in Oregon, 5 gallons on the Washington part of the Umatilla', sale: '$2 a day with a 10-day minimum, or $100 a year. Not allowed in wilderness', src: 'Baker City Herald in the Hermiston Herald, April 9, 2026', url: 'https://hermistonherald.com/2026/04/09/free-permits-available-for-mushroom-picking-on-national-forest-land/' },
  { where: 'Boise and Payette National Forests, Idaho', season: '2026', own: 'Free, no permit, up to 5 gallons a day', sale: 'Prohibited', src: 'KTVB report on Yahoo, April 9, 2026', url: KTVB },
  { where: 'National forests of the Forest Service Northern Region', season: '2026', own: '"Incidental use" levels without a permit, a Personal Use permit above that', sale: 'No commercial permit areas were set for 2026', src: 'Forest Service Northern Region, commercial mushroom harvest map, updated February 23, 2026', url: 'https://usfs.hub.arcgis.com/datasets/4ff74d39fe8547999ab5b975779d2dcb_0/about' },
  { where: 'National forests in Montana and northern Idaho', season: '2018, after the 2017 fires', own: 'Free personal use permit for more than 5 gallons a day, at most 20 gallons a season', sale: 'Not issued on the Bitterroot. Proposed on the Lolo and Kootenai', src: 'Montana Public Radio, April 25, 2018', url: 'https://www.ypradio.org/2018-04-25/how-to-legally-harvest-morels-on-montanas-national-forests' },
  { where: 'Bureau of Land Management land', season: 'Standing guidance', own: '"Small amounts for personal use in most areas"', sale: 'Not covered. Ask the field office', src: 'BLM, Can I Keep This?', url: BLM },
]

/* ── Numbers every sentence on this page is built from ── */
const total = FIRES.length
const acres = FIRES.reduce((a, f) => a + f.a, 0)
const timber = FIRES.filter(isTimber)
const grass = FIRES.filter((f) => f.f === 'g' || f.f === 'b')
const noFuel = FIRES.filter((f) => f.f === '')
const forest = FIRES.filter(onForest)
const both = FIRES.filter((f) => isTimber(f) && onForest(f))
const share = Math.round((acres / burn.size.acres100) * 100)
const stateCount = Object.keys(STATES).length
const byState = Object.entries(STATES).map(([k, name]) => {
  const rows = FIRES.filter((f) => f.s === k)
  return { k, name, rows, acres: rows.reduce((a, f) => a + f.a, 0), timber: rows.filter(isTimber).length, forest: rows.filter(onForest).length, both: rows.filter((f) => isTimber(f) && onForest(f)).length }
}).filter((s) => s.rows.length).sort((a, b) => b.acres - a.acres)
const topState = byState[0]
const bothState = [...byState].sort((a, b) => b.both - a.both)[0]
const SEASON: Record<string, string> = { CA: '/morel-season-california', OR: '/morel-season-oregon', WA: '/morel-season-washington', UT: '/morel-season-utah' }
const short = both.slice(0, 20)
const first = both[0] as Fire
const tribal = FIRES.filter((f) => (f.tr ?? 0) >= 50).length
const park = FIRES.filter((f) => (f.nps ?? 0) >= 50).length
const checked = longDate(burn.read)
const MORELS_PER_ACRE = Math.round(1693 / 2.47105) // Larson and others 2016 give 1,693 morels per hectare

const DESC = `Free burn morel map: ${total} western wildfires of 1,000+ acres from ${YEAR}, filtered by timber fuel and national forest, with permit examples and burn safety.`

const faq: Faq[] = [
  { q: 'What are burn morels?', a: 'Burn morels are morels that fruit in conifer forest after a wildfire. A USDA Forest Service review says the gray burn morel is found abundantly the first spring or summer after a wildfire and in reduced numbers the second year. Pickers also call them fire morels.' },
  { q: 'How long after a fire do morels grow?', a: 'Mostly the first spring and summer. A study that followed a 2003 wildfire in Kootenay National Park for four years found that the great majority of morels appeared in the first summer. In northeastern Oregon stands that burned in 1994, burn morels fruited in 1995 and not in 1996.' },
  { q: 'Is there a free burn morel map?', a: `Yes, this page. It maps the ${total} wildfires of 1,000 acres or more that started in ${stateCount} western states in ${YEAR}, from the public fire perimeters of the National Interagency Fire Center. It is rebuilt each winter, after the fire year ends.` },
  { q: 'Do morels grow after grass or sagebrush fires?', a: `The studies cited on this page were all done in conifer forest, and we found none on grass or sagebrush fires. ${grass.length} of the ${total} fires on the map have grass, shrub or brush recorded as the main fuel. The default filter hides them.` },
  { q: 'Do I need a permit to pick morels in a burn?', a: 'It depends on the forest and the year. In 2026 the national forests of northeastern Oregon asked for no permit for personal picking, while the Boise and Payette National Forests in Idaho allowed no commercial picking at all. Call the ranger district that manages the burn before you go.' },
  { q: 'How many morels does a burn produce?', a: `The Forest Service review says it appears common to find 1,000 or more morels per acre the first year after a forest fire. A count in burned Yosemite forest found 1,693 per hectare, about ${MORELS_PER_ACRE} per acre, with morels in only 17.8% of the small plots. Expect patches, not carpets.` },
  { q: 'Is it dangerous to pick in a burned forest?', a: 'It carries extra risks. Forest Service guidance on InciWeb says dead trees can fall without warning, burned-out root holes can collapse under your weight, and burned slopes can flood. Some burns also stay closed by order while hazards are cleared.' },
]

export const burnMorelsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function BurnMorelsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({
    slug, title, description: DESC, modified: burn.read, crumb: 'Burn Morels', faq,
    dataset: { name: `Wildfires of 1,000 acres and more in ${stateCount} western states, ${YEAR}`, description: `${total} wildfire perimeters from ${YEAR} with acres, start date, recorded fuel and the share of each perimeter on national forest, BLM, park and tribal land.`, variables: ['Fire name', 'State and county', 'Acres inside the mapped perimeter', 'Discovery date', 'Recorded fuel', 'Percent on national forest land', 'Percent on BLM land'], keywords: ['burn morels', 'burn morel map', 'morels after fire', `${YEAR} wildfires`], creditTo: NIFC },
  })
  const app = { '@type': 'WebApplication', name: `Burn morel map of the ${YEAR} wildfires`, url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } }
  ;(schema['@graph'] as object[]).push(app)
  return (
    <ToolShell slug={slug} h1={title} crumb="Burn Morels" badges={['Free Map', `${YEAR} fires`, `${num(total)} burns`]} updated={shortDate(burn.read)} schema={schema}>
      <P><B>Burn morels fruit in conifer forest the first spring after a wildfire, and this free map shows the {num(total)} wildfires of 1,000 acres or more that started in {stateCount} western states in {YEAR}.</B> Each fire carries its acres, start date, the fuel its managers recorded, and how much of it lies on national forest land. The map opens on the {both.length} fires whose recorded fuel is timber and that sit mostly on national forest land. It covers the {YEAR} fire year and is rebuilt each winter, after the fire year ends.</P>
      <MfFireMap />
      <P>Alaska is outside the first view: choose it in the state list. For dated morel finds near a burn, open the <To slug="/mushroom-tracker">mushroom tracker map</To>.</P>
      <Takeaways>
        <li><B>{num(total)} fires, {num(acres)} acres.</B> They are {total} of the {num(burn.size.from100)} perimeters of 100 acres or more, but hold {share}% of the acres.</li>
        <li><B>{timber.length} have timber as the recorded fuel.</B> {grass.length} have grass, shrub or brush, and {noFuel.length} have no fuel record.</li>
        <li><B>{forest.length} lie at least half on national forest.</B> {both.length} pass both tests. {bothState.name} has the most, {bothState.both}.</li>
        <li><B>The first year is the year.</B> A Forest Service review calls 1,000 or more morels per acre common the first year after a forest fire, with fewer the second.</li>
        <li><B>Rules change by forest and by year.</B> In 2026 the Boise and Payette National Forests allowed no commercial picking, while forests in northeastern Oregon sold commercial permits.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="states">How Many Acres Burned in Each Western State in {YEAR}?</H2>
        <P><B>{topState.name} had the most, {num(topState.acres)} acres in {topState.rows.length} fires of 1,000 acres or more, but only {topState.timber} of them have timber as the recorded fuel.</B> Acres alone say little about morels. The two right-hand columns count the fires a picker would look at first.</P>
        <Table head={['State', 'Fires', 'Acres', 'Timber fuel', 'Half or more on national forest', 'Largest fire, acres']}>
          {byState.map((s) => (
            <Row key={s.k}>
              <td className={td} style={strong}>{SEASON[s.k] ? <To slug={SEASON[s.k]}>{s.name}</To> : s.name}</td>
              <td className={td}>{s.rows.length}</td><td className={td}>{num(s.acres)}</td><td className={td}>{s.timber}</td><td className={td}>{s.forest}</td>
              <td className={td} style={{ minWidth: 150 }}>{s.rows[0].n}, {num(s.rows[0].a)}</td>
            </Row>
          ))}
        </Table>
        <P>State names with a link open our season page for that state, with the weeks morels are recorded there. The <To slug="/morel-mushroom-map">morel mushroom map</To> shows the same timing for every state.</P>
      </Section>
      <Section>
        <H2 id="shortlist">Which {YEAR} Burns Are Timber Fires on National Forest Land?</H2>
        <P><B>{both.length} fires pass both tests, led by the {first.n} Fire in {STATES[first.s]} at {num(first.a)} acres.</B> The table lists the {short.length} largest. The forest named is the one to call about closures and permits.</P>
        <Table head={['Fire', 'State, county', 'Acres', 'Started', 'Land under the fire']}>
          {short.map((f) => (
            <Row key={`${f.n}${f.s}${f.a}`}>
              <td className={td} style={strong}>{f.n}</td><td className={td}>{f.s}{f.c ? `, ${f.c}` : ''}</td><td className={td}>{num(f.a)}</td><td className={td} style={{ whiteSpace: 'nowrap' }}>{dayText(f.d)}</td>
              <td className={td} style={{ minWidth: 200 }}>{landText(f)}</td>
            </Row>
          ))}
        </Table>
        <P>Fuel is what the fire&apos;s managers wrote down: {FUEL.t.toLowerCase()}, {FUEL.g.toLowerCase()}, or {FUEL.b.toLowerCase()}. Land shares are our own count from the federal land layer of the U.S. Geological Survey. {tribal} fires lie mostly on tribal land and {park} mostly in national park units, where other rules apply. Our <To slug="/mushroom-foraging">foraging rules by state</To> page covers parks, refuges and state land.</P>
      </Section>
      <Section>
        <H2 id="why">Why Do Morels Fruit After a Fire, and for How Many Years?</H2>
        <P><B>Burn morels fruit mostly in the first spring and summer after a fire, and much less in the second year.</B> The <A href={GTR}>Forest Service review of western morels</A> says the gray burn morel is found abundantly the first spring or summer after a wildfire and in reduced numbers the second year. In three Oregon stands that burned in 1994, it reports 127 to 1,761 morels per acre in 1995, all of them burn morels. In 1996 no burn morels fruited there. Other kinds of morel did, at 117 to 182 per acre.</P>
        <P>Two field studies agree. After an August 2003 fire in Kootenay National Park, <A href={GREENE}>Greene and others</A> followed the ground for four years and found the great majority of morels in the first summer, mostly where the fire had burned the forest floor thin and close to standing burned trunks. In burned Yosemite forest, <A href={LARSON}>Larson and others</A> counted 595 morels in 1,119 plots, which works out to 1,693 per hectare, with morels in 17.8% of the plots.</P>
        <P>Why fire does this is not settled. The Forest Service review lists the ideas as hypotheses: the morel loses its food when the trees die and fruits as a last effort to reproduce, the heat removes competing soil life, and the fire changes soil chemistry and frees nutrients.</P>
      </Section>
      <Section>
        <H2 id="where">Where in a Burn Should You Look?</H2>
        <P><B>Look where the fire killed the trees but left the needles on them.</B> The Forest Service review calls this the red needle zone: the fire was hot enough to kill the trees, but not so hot that the canopy was consumed, and the dead red needles fall the next spring. It cites a British Columbia study in which fire morels fruited where 20 to 100 percent of the forest floor layer had burned away, and most abundantly at 60 to 80 percent.</P>
        <P>Morels in a burn come in patches. In the Yosemite count, plots with morels clustered within 7 meters of each other, about 23 feet, and most strongly within 3 meters. When you find one, search the ground around it before you walk on. How to handle what you pick is on our <To slug="/how-to-clean-morels">morel cleaning and storing page</To>, and the hub for everything else is <To slug="/morel-mushrooms">morel mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="permits">Do You Need a Permit to Pick Morels in a Burn?</H2>
        <P><B>Often not for a small personal amount, but each forest sets its own rule each spring, and burns get special ones.</B> These are rules that dated reports and agency pages state. They show how much forests differ. They are not the rule for the coming season.</P>
        <Table head={['Land', 'Season', 'Picking for yourself', 'Picking to sell', 'Source']}>
          {PERMITS.map((p) => (
            <Row key={p.where + p.season}>
              <td className={td} style={{ ...strong, minWidth: 160 }}>{p.where}</td><td className={td} style={{ minWidth: 110 }}>{p.season}</td><td className={td} style={{ minWidth: 170 }}>{p.own}</td><td className={td} style={{ minWidth: 190 }}>{p.sale}</td><td className={td} style={{ minWidth: 130 }}><A href={p.url}>{p.src}</A></td>
            </Row>
          ))}
        </Table>
        <P>A burn can also be closed outright. Forest officials told <A href={KTVB}>KTVB</A> in April 2026 that some closures stay in place while unsafe conditions are dealt with. Before you drive, check the forest&apos;s alerts page and call the ranger district.</P>
      </Section>
      <Section>
        <H2 id="safety">How Do You Stay Safe in a Burned Forest?</H2>
        <P><B>Watch the trees above you and the ground under you, and leave when heavy rain starts.</B> The points below come from <A href={INCIWEB}>Forest Service guidance posted on InciWeb</A> by the Lolo, Nez Perce-Clearwater and Payette National Forests, and from the <A href={NWS}>National Weather Service in Spokane</A>.</P>
        <Bullets>
          <li><B>Dead trees.</B> Snags are prone to fall without warning in burned areas, and wind raises the danger. Assume a dead tree can hit an area up to twice its height, and choose your route with that fall zone in mind.</li>
          <li><B>Holes.</B> Burned-out stumps and root chambers can collapse under a person or a vehicle, more easily after rain.</li>
          <li><B>Water.</B> Half an inch of rain in less than an hour can be enough for a flash flood in a burn, and the risk is greatest in the first two years. Stay out of channels when rain is likely and climb to high ground if you are caught.</li>
          <li><B>Roads.</B> Carry a small saw or axe on forest roads through a burn, to clear downed trees.</li>
          <li><B>Heat.</B> When a closure has just been lifted, the interior of a burn may still be smoking and smoldering.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Fires:</B> <A href={NIFC}>WFIGS Interagency Fire Perimeters</A>, National Interagency Fire Center, read on {checked}. Wildfires discovered in {YEAR} in {stateCount} states, 1,000 acres or more inside the mapped perimeter. Prescribed fires are left out.</li>
          <li><B>Why 1,000 acres:</B> it keeps {total} of {num(burn.size.from100)} perimeters and {share}% of the acres, and keeps the page fast. Smaller timber burns can also produce morels and are not on this map.</li>
          <li><B>Land shares:</B> about 400 points inside each perimeter, tested by us against the federal land layer of <A href={PADUS}>USGS PAD-US 4.1</A>. Shares are estimates to a few percent.</li>
          <li><B>Fuel:</B> {total - noFuel.length} of {total} fires have a fuel record. It describes the main fuel of the whole fire, so a grass fire can still hold burned timber stands, and a timber fire is not all conifer forest.</li>
          <li><B>Outlines:</B> {FIRES.filter((f) => f.fin).length} are final perimeters. The rest are the last daily perimeter on file. All are simplified for the page.</li>
          <li><B>Research:</B> Pilz and others, Ecology and Management of Morels Harvested From the Forests of Western North America, <A href={GTR}>USDA Forest Service PNW-GTR-710</A> (2007), read in the <A href={GTR_COPY}>Internet Archive copy</A> because the Forest Service site did not answer us. <A href={GREENE}>Greene and others</A>, Mycologia (2010). <A href={LARSON}>Larson and others</A>, Forest Ecology and Management (2016), abstract.</li>
          <li><B>Limits:</B> a burn on the map is a lead. No one has counted morels in these fires. Permit rows are past seasons from news reports and agency pages, and Forest Service web pages could not be read directly.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>A burn does not tell you what a mushroom is.</B> Slice every find from top to bottom, compare it with our <A href="/morel-vs-false-morel">morel and false morel chart</A>, run a photo through the <A href="/">free mushroom identifier</A>, and have a local expert confirm it before anyone eats it. Cook morels fully. In the United States, Poison Control answers at 1-800-222-1222.</P>
    </ToolShell>
  )
}

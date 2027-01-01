import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GlMarthaCalc from './GlMarthaCalc'
import To from '@/components/tools/g5/To'
import { GROW } from '@/components/tools/g5/grow'
import { EXAMPLE, MT, tent } from './GlMarthaMath'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = MT.read
const S = MT.src
const one = (v: number) => (Math.round(v * 10) / 10).toLocaleString('en-US')
const ex = tent(EXAMPLE)
const shii = tent({ ...EXAMPLE, rate: 26.7 })
const king = MT.rates.filter((r) => r.k.startsWith('king'))
const KINDS = ['Pearl oyster', 'Blue oyster', 'King oyster (king trumpet)', 'Shiitake', "Lion's mane", 'Chestnut', 'Pioppino (black poplar)', 'Reishi']
const SIGNS: [string, string][] = [
  ['Thin stems, or growth that looks like coral', 'CO2 too high: more fan time'],
  ['Fuzzy stems', 'Too much CO2 or too much moisture'],
  ['Brown or cracked caps', 'Humidity too low, or picked late'],
  ['Growth stops after pins form', 'Humidity dropped, even for a short time'],
]
const DESC = `Martha tent calculator: 12 five-pound king oyster blocks need about ${one(ex.cfm)} CFM of fresh air to stay under 1,000 ppm CO2 and ${Math.round(ex.water)} ml of water an hour at 90% humidity.`
const faq: Faq[] = [
  { q: 'What is a Martha tent?', a: 'A Martha tent is a small greenhouse rack with a clear plastic cover, fitted with a humidifier and an exhaust fan so mushrooms can fruit indoors. According to the handbook DIY Mushroom Cultivation, the name comes from the Martha Stewart storage closets from Kmart that growers first converted.' },
  { q: 'What size fan do I need for a Martha tent?', a: `A small one. In our example, 12 five-pound king oyster blocks need about ${one(ex.cfm)} CFM on average to stay under 1,000 ppm of CO2. A fan rated at 100 CFM covers that by running about ${one(ex.fanMin)} minutes in each hour. Shiitake blocks need roughly a fifth of that air.` },
  { q: 'How often should the fan run in a Martha tent?', a: 'GroCycle suggests starting with 2 minutes every hour and adjusting from there, or 15 minutes every 4 hours on an older timer. A CO2 controller does the same job by itself and holds a set level.' },
  { q: 'What humidity should a Martha tent be?', a: 'Between 80 and 90% for most mushrooms. North Spore sets its controller to switch on at 70% and off at 90%, which averages about 85%. GroCycle uses 80% and 90%. The right range for each mushroom is in the table on this page.' },
  { q: 'How many blocks fit in a Martha tent?', a: `Weight, not space, sets the limit on light racks. One maker rates each shelf of its 4-tier greenhouse at ${MT.shelfLb} lb, which is ${ex.perShelf} five-pound blocks a shelf and ${ex.fits} on four shelves. Check the rating of your own rack, and leave room for the fan and humidifier.` },
  { q: 'Do I need a CO2 meter?', a: 'No, but it helps. North Spore says a meter is not necessary if you watch for thin stems and coral-like growth. A farm guide from Mercy For Animals calls a controller set at 700 to 800 ppm more efficient than a timer.' },
  { q: 'Where does the humidifier go?', a: 'At the bottom, with the fan at the top pulling the mist up through the shelves. North Spore puts the humidity sensor on the top shelf, a little to the side of the fog, and keeps all electrical parts out of the drip tray.' },
]
export const marthaTentMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function MarthaTentPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Martha Tent', faq, dataset: { name: 'CO2 given off by mushroom blocks and Martha tent settings', description: 'Published CO2 output per kg of substrate for king oyster, shiitake and pearl oyster, with fan, humidity and CO2 settings from four grower guides.', variables: ['Mushroom and stage', 'CO2 in micrograms per second per kg', 'CO2 target in ppm', 'Humidity', 'Fan time', 'Source'], keywords: ['martha tent', 'martha tent mushrooms', 'mushroom fruiting chamber', 'fresh air exchange'] } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Martha tent calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Martha Tent" badges={['Tent Calculator', 'Measured CO2 rates']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>A Martha tent is a small greenhouse rack with a humidifier and an exhaust fan. A tent of 27 by 19 by 63 inches holding 12 five-pound king oyster blocks needs about {one(ex.cfm)} CFM of fresh air to stay under 1,000 ppm of CO2, and about {Math.round(ex.water)} ml of water an hour to hold 90% humidity.</B> Enter your own tent, blocks and room to size the fan and the humidifier.</P>
      <GlMarthaCalc />
      <Takeaways>
        <li><B>Fresh air:</B> the example needs {one(ex.ach)} air changes an hour. A farm guide asks for all the air to be replaced every 2 to 3 minutes.</li>
        <li><B>Fan:</B> a 100 CFM fan does it in about {one(ex.fanMin)} minutes of each hour.</li>
        <li><B>Humidifier:</B> about {Math.round(ex.water)} ml an hour, or {one((ex.water * 24) / 1000)} liters a day.</li>
        <li><B>Shiitake is easier:</B> about {one(shii.cfm)} CFM for the same load, a fifth of the king oyster figure.</li>
        <li><B>Shelves:</B> at {MT.shelfLb} lb a shelf, {ex.perShelf} five-pound blocks each.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="air">How Much Fresh Air Does a Martha Tent Need?</H2>
        <P><B>Enough to carry away the CO2 the blocks give off, and that has been measured.</B> A <A href={S.co2[1]}>2023 study in Sustainability</A> lists CO2 output per kg of substrate. The calculator uses it like this:</P>
        <Bullets>
          <li><B>CO2 made</B> = rate x kg of blocks.</li>
          <li><B>Air needed</B> = CO2 made / (target ppm - room ppm), with 1 ppm counted as {MT.ppmToUg.toLocaleString('en-US')} micrograms of CO2 in a cubic meter of air.</li>
          <li><B>Fan minutes an hour</B> = 60 x air needed / fan rating.</li>
        </Bullets>
        <Table head={['Mushroom and stage', 'CO2, micrograms a second per kg', 'Air for 12 five-pound blocks at 1,000 ppm']}>{[...king.map((r) => [r.n, r.r] as [string, number]), ['Shiitake, fruiting at 24°C (75°F)', 26.7] as [string, number], ...MT.other].map(([name, r]) => (<Row key={name}><td className={td} style={strong}>{name}</td><td className={td}>{r}</td><td className={td}>{one(tent({ ...EXAMPLE, rate: r }).cfm)} CFM</td></Row>))}</Table>
        <P>The king oyster figures come from a published model and the others from measurements. We found no fruiting-stage figure for pearl oyster, lion&apos;s mane or reishi, so the calculator offers a high and a low case for them. Room air is set at {MT.roomPpm} ppm, the level <A href={S.sare[1]}>a University of Arizona project</A> measured indoors.</P>
      </Section>
      <Section>
        <H2 id="water">How Big Should the Humidifier Be?</H2>
        <P><B>Big enough to wet the fresh air the fan brings in: about {Math.round(ex.water)} ml an hour in the example.</B> Every cubic meter of room air at 65°F and 40% humidity holds about 6 g of water. At 90% it holds about 14 g. The humidifier has to add the difference. Compare the result with the output printed on your humidifier&apos;s box, and leave a margin for leaks and for water that condenses on the walls.</P>
        <P>The formulas are the <A href={S.vp[1]}>vapor pressure</A> and <A href={S.mr[1]}>mixing ratio</A> equations of the National Weather Service. For the controller, <A href={S.ns[1]}>North Spore</A> switches its humidifier on at 70% and off at 90%, and <A href={S.gro[1]}>GroCycle</A> uses 80% and 90%.</P>
      </Section>
      <Section>
        <H2 id="shelf">How Many Blocks Can the Shelves Hold?</H2>
        <P><B>Fewer than will fit. On a light greenhouse rack the weight rating runs out before the space does.</B> The <A href={S.shelf[1]}>manual of one 4-tier greenhouse</A> gives a shelf capacity of {MT.shelfLb} lb. That is {ex.perShelf} blocks of 5 lb, or {ex.fits} on four shelves. Ratings differ between makers, so read yours.</P>
        <P>Two shelves also do other work. North Spore stands the exhaust fan on the top shelf and the humidifier on the floor of the tent, and advises keeping mushrooms out of the direct line of the fog.</P>
      </Section>
      <Section>
        <H2 id="targets">What Humidity and CO2 Does Each Mushroom Want?</H2>
        <Table head={['Mushroom', 'Fruiting temperature', 'Humidity', 'CO2']}>{GROW.filter((g) => KINDS.includes(g.n)).map((g) => (<Row key={g.n}><td className={td} style={strong}>{g.n}</td><td className={td}>{g.t[0]} to {g.t[1]}°F</td><td className={td}>{g.h ? `${g.h[0]} to ${g.h[1]}%` : 'High'}</td><td className={td}>{g.air}</td></Row>))}</Table>
        <P>These ranges come from our <To slug="/mushroom-growing-temperature-chart">mushroom growing temperature chart</To>, which lists all {GROW.length} kinds with their sources. GroCycle adds a warning from the other side: below 800 ppm, mushrooms can come out small and numerous.</P>
      </Section>
      <Section>
        <H2 id="signs">How Do You Know the Settings Are Off?</H2>
        <Table head={['What you see', 'What North Spore says it means']}>{SIGNS.map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td></Row>))}</Table>
        <P>Wisps, green patches or slime are not a settings problem. Check them with the <To slug="/mycelium-or-mold">mycelium or mold checker</To> or the <To slug="/cobweb-mold">cobweb mold checker</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>CO2 output:</B> <A href={S.co2[1]}>{S.co2[0]}</A>, Table 5, which also draws on <A href={S.sare[1]}>{S.sare[0]}</A>. The study used 3 kg sawdust bags on a farm, not home blocks.</li>
          <li><B>Humidity math:</B> <A href={S.vp[1]}>{S.vp[0]}</A> and <A href={S.mr[1]}>{S.mr[0]}</A>, at sea-level pressure. Air density is from the ideal gas law.</li>
          <li><B>Settings:</B> <A href={S.ns[1]}>{S.ns[0]}</A>, <A href={S.gro[1]}>{S.gro[0]}</A>, <A href={S.mfa[1]}>{S.mfa[0]}</A>, <A href={S.men[1]}>{S.men[0]}</A>.</li>
          <li><B>Shelf rating:</B> <A href={S.shelf[1]}>{S.shelf[0]}</A>. Other racks are rated differently.</li>
          <li><B>Limits:</B> the result is an average. Blocks give off more CO2 as mushrooms grow, so watch the mushrooms and adjust. The tent size in the example is only an example. Read {longDate(CHECKED)}.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Water and electricity share this tent.</B> Keep plugs and controllers outside it and off the drip tray. Mushrooms also release spores, so vent the fan out of a window or through a filter, above all if someone in the house is sensitive to them. Need blocks to fill it? See our <A href="/mushroom-grow-kits">grow kit list</A>. If something other than the mushroom you planted comes up, check it with the <A href="/">free mushroom identifier</A> before anyone touches a plate.</P>
    </ToolShell>
  )
}

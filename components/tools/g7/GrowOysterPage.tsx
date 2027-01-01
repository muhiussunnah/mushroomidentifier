import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GhOysterCalc from './GhOysterCalc'
import To from '@/components/tools/g5/To'
import { OY, group, one, freshLb, spawnLb } from './GhOysterData'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = OY.read
const F = OY.facts; const S = OY.spawn; const W = F.wisc
const src = (k: string) => OY.src[k]
const straw = group('straw'); const csh = group('csh'); const saw = group('saw'); const sawbran = group('sawbran'); const coffee = group('coffee'); const paper = group('paper'); const paperplus = group('paperplus'); const card = group('card')
const order = OY.groups.map((g) => g.k)
const rows = [...OY.trials].sort((a, b) => (order.indexOf(a.g) === -1 ? 99 : order.indexOf(a.g)) - (order.indexOf(b.g) === -1 ? 99 : order.indexOf(b.g)) || b.be - a.be)
const gir = (s: string) => OY.trials.find((t) => t.src === 'gir' && t.s === s)?.be ?? 0
const best = OY.treat[0]; const mid = OY.treat[1]; const low = OY.treat[2]
const ten = freshLb(10, straw); const tenSpawn = spawnLb(10)
const papers = new Set(OY.trials.map((t) => t.src)).size
const DESC = `How to grow oyster mushrooms: ${OY.trials.length} published yields by substrate, from ${Math.round(straw.hi)} lb per 100 lb of dry wheat straw down to ${Math.round(saw.lo)} lb on plain sawdust. Yield tool.`
const BUCKET: [string, string][] = [
  ['Drill the bucket', `Wisconsin Extension drills 1/4 inch holes about 3 inches apart around a 5-gallon bucket, ${W.holesLo} to ${W.holesHi} in all, plus about 10 small drain holes in the bottom. Cornell uses fewer and larger holes: 5/8 inch, every 6 to 8 inches.`],
  ['Heat the substrate', `For ${W.chipsLo} to ${W.chipsHi} lb of hardwood chips, cover them with hot tap water, add 2 gallons of boiling water and leave covered for 12 to 24 hours. For straw, hold it at 160°F for an hour.`],
  ['Drain and cool', 'Squeeze out the water and let the chips drain for about 5 minutes. Straw must cool to 100°F before the spawn goes in.'],
  ['Layer and pack', `A double handful of substrate, then a handful of spawn, pressed down, and so on to the top. Wisconsin uses ${W.spawn} lb of grain spawn per bucket.`],
  ['Wait', `Keep the closed bucket at 65 to 75°F, out of the sun, under a loose plastic bag. Leave it alone for about ${W.days} days.`],
  ['Mist', 'When pins show at the holes, spray the outside of the bucket at least twice a day and put the bag back.'],
  ['Pick', `Cut each cluster off at the bucket wall when it reaches full size. Keep misting and picking for the next ${W.weeks} weeks.`],
]
const faq: Faq[] = [
  { q: 'How long do oyster mushrooms take to grow?', a: `About ${F.strawCycleWeeks} weeks from inoculation to harvest on straw, according to Cornell Small Farms. In the trials on this page the first harvest came ${Math.round(straw.dLo ?? 0)} to ${Math.round(straw.dHi ?? 0)} days after spawning on wheat straw. The mycelium needs ${F.strawRun[0]} to ${F.strawRun[1]} days to fill straw and ${F.sawRun[0]} to ${F.sawRun[1]} days to fill sawdust.` },
  { q: 'What is the best substrate for oyster mushrooms?', a: `Wheat straw and cottonseed hulls. Published trials got ${one(straw.lo)} to ${one(straw.hi)} lb of fresh mushrooms per 100 lb of dry wheat straw and ${one(csh.lo)} to ${one(csh.hi)} lb on cottonseed hulls. Plain sawdust gave only ${one(saw.lo)} to ${one(saw.hi)} lb.` },
  { q: 'Can you grow oyster mushrooms on coffee grounds?', a: `Yes, as a small part of the mix. Straw blends with 10 to 33% spent coffee grounds gave ${one(coffee.lo)} to ${one(coffee.hi)}% in two trials. A blend with ${F.failedCoffee}% coffee grounds was only half colonized and gave no mushrooms.` },
  { q: 'Can you grow oyster mushrooms on cardboard?', a: `Yes. In one Indonesian trial, used cardboard soaked for 48 hours, mixed with 20% rice bran and sterilized gave ${one(card.lo)}% biological efficiency, against ${one(F.cardControl)}% for the sawdust control. Plain waste paper gave ${one(paper.lo)} to ${one(paper.hi)}% in two other trials.` },
  { q: 'How much spawn do I need for a 5-gallon bucket?', a: `University of Wisconsin Extension uses ${W.spawn} lb of grain spawn for ${W.chipsLo} to ${W.chipsHi} lb of hardwood chips. The University of Florida guide gives the general rate: ${S.lo} to ${S.hi}% of the substrate by weight or volume.` },
  { q: 'Do I have to pasteurize straw for oyster mushrooms?', a: `You have to knock back the molds somehow. Hot water at 140 to 160°F for 2 hours and a 16 to 18 hour soak in hydrated lime are the two methods Cornell recommends. A plain cold-water soak of 5 to 10 days also works, but Cornell says contamination rates are high.` },
  { q: 'How many flushes do oyster mushrooms give?', a: `Most trials here counted two to four. The first is the big one: in a Chinese trial on cottonseed hulls, ${F.firstShare}% of the whole crop came in the first of three harvests.` },
]
export const growOysterMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function GrowOysterPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'How to Grow Oyster Mushrooms', faq, dataset: { name: 'Published biological efficiency of oyster mushrooms by substrate', description: `Biological efficiency of Pleurotus ostreatus on ${OY.groups.length} kinds of substrate in ${OY.trials.length} results from ${papers} papers, with flushes counted, substrate treatment and days to the first harvest.`, variables: ['Substrate', 'Species', 'Biological efficiency', 'Flushes counted', 'Treatment', 'Days to first harvest', 'Source'], keywords: ['how to grow oyster mushrooms', 'oyster mushroom substrate yield', 'biological efficiency', 'growing oyster mushrooms at home'] } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Oyster mushroom yield by substrate calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="How to Grow Oyster Mushrooms" badges={['Yield Tool', `${OY.trials.length} published results`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>To grow oyster mushrooms, pasteurize chopped wheat straw, mix in spawn at {S.lo} to {S.hi}% of the wet weight, pack it into a bag or a drilled bucket, and expect the first harvest about {F.strawCycleWeeks} weeks later.</B> In published trials, 100 lb of dry wheat straw gave {one(straw.lo)} to {one(straw.hi)} lb of fresh mushrooms. Pick your substrate to see what it has yielded.</P>
      <GhOysterCalc />
      <Takeaways>
        <li><B>Top substrates:</B> wheat straw at {one(straw.lo)} to {one(straw.hi)}% and cottonseed hulls at {one(csh.lo)} to {one(csh.hi)}% of the dry weight.</li>
        <li><B>Plain sawdust is poor:</B> {one(saw.lo)} to {one(saw.hi)}%. With 20% wheat bran it reached {one(sawbran.hi)}%.</li>
        <li><B>Coffee grounds:</B> fine at 10 to 33% of a straw mix. At {F.failedCoffee}% the bags never filled with mycelium.</li>
        <li><B>Spawn:</B> {S.lo} to {S.hi}% of the wet weight. For 10 lb of dry straw that is {one(tenSpawn[0])} to {one(tenSpawn[1])} lb.</li>
        <li><B>Timing:</B> about {F.strawCycleWeeks} weeks from inoculation to harvest on straw (Cornell).</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">Oyster Mushroom Yield by Substrate: {OY.trials.length} Published Results</H2>
        <P><B>The percentage is biological efficiency: pounds of fresh mushrooms per 100 lb of dry substrate.</B> Every paper in the table defines it that way. They differ in how many flushes they counted, so that column matters as much as the first.</P>
        <Table head={['Substrate', 'Efficiency', 'Flushes counted', 'Treatment', 'Days to first harvest', 'Source']}>{rows.map((t) => (
          <Row key={t.s + t.be + t.src}><td className={td} style={{ minWidth: 170 }}><span style={strong}>{t.s}</span><br /><i className="text-xs">Pleurotus ostreatus</i>{t.n ? <span className="block text-xs">{t.n}</span> : null}</td><td className={td} style={strong}>{t.be}%</td><td className={td}>{t.fl}</td><td className={td} style={{ minWidth: 140 }}>{t.t}</td><td className={td}>{t.d ? Math.round(t.d) : 'Not given'}</td><td className={td} style={{ minWidth: 150 }}><A href={src(t.src).u}>{src(t.src).n}</A><span className="block text-xs">{src(t.src).w}</span></td></Row>))}</Table>
        <P>Water for each material is worked out on the <To slug="/mushroom-substrate">mushroom substrate finder</To>, which also covers other species.</P>
      </Section>
      <Section>
        <H2 id="best">Which Substrate Gives the Most Oyster Mushrooms?</H2>
        <P><B>Wheat straw and cottonseed hulls. Cotton waste beat sawdust or paper in all three trials that ran them side by side.</B> The cleanest comparison is one Ethiopian trial that ran four substrates side by side: cotton seed waste {gir('Cotton seed waste')}%, wheat straw {gir('Wheat straw')}%, waste paper {gir('Waste paper alone')}% and sawdust {gir('Sawdust alone')}%.</P>
        <P>Poor substrates improve with added food. Waste paper alone gave {one(paper.lo)} to {one(paper.hi)}%, and {one(paperplus.lo)} to {one(paperplus.hi)}% once corn stalk or wheat bran was mixed in. At Penn State, the best yields on chopped switch grass were {F.switchgrass}% or less of those on a cottonseed hull and wheat straw mix.</P>
        <P>Compare inside one trial before you compare across trials. Wheat straw alone spans {one(straw.lo)} to {one(straw.hi)}% here, because strains, rooms and the number of flushes differ. Prices for the harvest are on the <To slug="/oyster-mushroom-price">oyster mushroom price check</To>.</P>
      </Section>
      <Section>
        <H2 id="pasteurize">How Do You Pasteurize Straw for Oyster Mushrooms?</H2>
        <P><B>Keep it at 140 to 160°F for at least 2 hours, or soak it 16 to 18 hours in hydrated lime water.</B> Those are the two methods Cornell recommends for growers who sell. Chop the straw first: Cornell says shredding can raise yields substantially.</P>
        <Table head={['Method', 'Time and temperature', 'Source']}>{OY.pasteur.map((r) => (<Row key={r.m + r.src}><td className={td} style={strong}>{r.m}</td><td className={td}>{r.how}</td><td className={td}><A href={src(r.src).u}>{src(r.src).n}</A></td></Row>))}</Table>
        <P><B>Does less heat cost yield? In one 2026 trial, yes.</B> The same mix of grass, coffee parchment and wheat bran was treated three ways and fruited for three flushes.</P>
        <Table head={['Treatment', 'How', 'Efficiency']}>{OY.treat.map((r) => (<Row key={r.m}><td className={td} style={strong}>{r.m}</td><td className={td}>{r.how}</td><td className={td} style={strong}>{r.be}%</td></Row>))}</Table>
        <P>The lime soak reached {Math.round((low.be / best.be) * 100)}% of the fully sterilized yield with no heat at all, and the 15-minute treatment {Math.round((mid.be / best.be) * 100)}%. That mix held 20% bran. Cornell notes that plain straw, which is low in nutrients, gets by with gentler treatment. If a bag turns green anyway, see <To slug="/trichoderma">trichoderma</To>.</P>
      </Section>
      <Section>
        <H2 id="bucket">How Do You Grow Oyster Mushrooms in a Bucket?</H2>
        <P><B>Drill a 5-gallon bucket, fill it with layers of heat-treated wood chips or straw and {W.spawn} lb of grain spawn, and wait about {W.days} days for the first pins.</B> The steps follow the <A href={src('wisc').u}>University of Wisconsin Extension</A> method, with straw details from a <A href={src('sare').u}>SARE fact sheet</A> and <A href={src('cornell4').u}>Cornell Small Farms</A>.</P>
        <Bullets>{BUCKET.map((r, i) => (<li key={r[0]}><B>{i + 1}. {r[0]}:</B> {r[1]}</li>))}</Bullets>
        <P>Where to fruit it: Cornell keeps straw containers inside, because insects lay larvae in them outdoors, while Wisconsin allows a shaded spot in the yard in spring or fall. Cornell adds that buckets must be cleaned thoroughly before they are used again. Want to skip the heat and the drilling? An <A href="/oyster-mushroom-grow-kit">oyster mushroom grow kit</A> is a block that is already colonized.</P>
      </Section>
      <Section>
        <H2 id="spawn">How Much Spawn Do Oyster Mushrooms Need?</H2>
        <P><B>{S.lo} to {S.hi}% of the substrate, by weight or by volume, in the <A href={src('ifas').u}>University of Florida guide</A>.</B> The calculator applies that to the soaked weight. For 10 lb of dry straw it gives {one(tenSpawn[0])} to {one(tenSpawn[1])} lb of spawn and a crop of {one(ten[0])} to {one(ten[1])} lb.</P>
        <P>More spawn mostly buys speed. In a <A href={src('roy02').u}>Penn State study</A> of a yellow oyster on a cottonseed hull and straw mix, yield peaked at {S.royseLo} to {S.royseHi}% of the wet weight, and going from 1.25% to {S.royseLo}% brought the crop in {S.royseDays} days sooner. Cornell makes the same point: a higher rate speeds up the spawn run but is unlikely to add mushrooms. The trials in the table that state a rate used 5 to 8%.</P>
        <P>To make your own, use the <To slug="/grain-spawn">grain spawn calculator</To>. How fast the white threads move at each temperature is measured on the <To slug="/mycelium">mycelium</To> page.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Yield papers:</B> {['leb', 'mex', 'gir', 'pap', 'per', 'soz', 'hus', 'jof', 'car', 'cob'].map((k, i) => (<span key={k}>{i ? ', ' : ''}<A href={src(k).u}>{src(k).n}</A></span>))}.</li>
          <li><B>Methods:</B> {['cornell4', 'cornell7', 'ifas', 'wisc', 'sare', 'roy02', 'roy04', 'hoa'].map((k, i) => (<span key={k}>{i ? ', ' : ''}<A href={src(k).u}>{src(k).n}</A></span>))}.</li>
          <li><B>Read:</B> {longDate(CHECKED)}.</li>
          <li><B>Species:</B> every yield row is Pleurotus ostreatus. The two Penn State studies grew a yellow oyster, Pleurotus cornucopiae, and we read only their summaries.</li>
          <li><B>Corn cobs:</B> the one figure we could open is from a preprint whose table prints {F.cobPrinted}% next to a fresh weight that works out to {F.cobCalc}%. The tool shows both ends. A Taiwanese paper says corn cobs gave its best yields but took 46 days to the first harvest. Its summary has no percentage.</li>
          <li><B>Coffee husk rows:</B> the substrate held 18% cow dung and 2% gypsum.</li>
          <li><B>Left out:</B> a 2024 paper that reports 150 to 239%, because its own summary and table disagree.</li>
          <li><B>Our arithmetic:</B> the calculator, the soaked weight at {S.moistLo} to {S.moistHi}% water (the range two trials used), Fahrenheit conversions and the shares in the treatment comparison.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Eat only what matches the oyster you planted.</B> A bucket or bag can pick up stray fungi, and wild mushrooms that resemble oysters are covered under <To slug="/oyster-mushroom-look-alikes">oyster mushroom look-alikes</To>. For anything you cannot name, start with the <A href="/">free mushroom identifier</A> and have an expert confirm it. Next crops: <To slug="/how-to-grow-shiitake">how to grow shiitake</To> and <A href="/how-to-grow-king-oyster-mushrooms">how to grow king oyster mushrooms</A>.</P>
    </ToolShell>
  )
}

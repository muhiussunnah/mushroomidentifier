import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GlLiquidCalc from './GlLiquidCalc'
import To from '@/components/tools/g5/To'
import { LC, atFour, sterMax, sterMin } from './GlLiquidData'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = LC.read
const nRec = LC.recipes.length
const range = (m: [number, number]) => (m[0] === m[1] ? `${m[0]}` : `${m[0]} to ${m[1]}`)
const guides = Array.from(new Set([...LC.recipes, ...LC.sterilize, ...LC.store].map((r) => r.u)))
const names = (u: string) => ([...LC.recipes, ...LC.sterilize, ...LC.store].find((r) => r.u === u) as { who: string }).who
const DESC = `Liquid culture recipe calculator: ${atFour} of ${nRec} published recipes use 4 g of sugar per 100 ml of water, or 16 g for a pint jar. Sterilizing times run from ${sterMin} to ${sterMax} minutes.`
const faq: Faq[] = [
  { q: 'What is liquid culture?', a: 'Liquid culture is living mushroom mycelium growing in sterilized sugar water. Growers draw it into a syringe and inject it into sterilized grain, where the living mycelium starts to grow at once.' },
  { q: 'What is the ratio for liquid culture?', a: `About 4 g of sugar for every 100 ml of water, which is 4%. ${atFour} of the ${nRec} recipes we compared sit at that strength. One cultivation handbook says not to go above 4%, and one supplier prefers 2% for culture that will be used within 3 months.` },
  { q: 'How much honey do I need for 500 ml of liquid culture?', a: 'At 4%, 20 g of honey for 500 ml of water. That is about 1 tablespoon, since the handbook we used counts 2 tablespoons of honey as 40 g. One supplier notes that honey can leave the liquid slightly cloudy.' },
  { q: 'How long do you pressure cook liquid culture?', a: `The five guides we compared give ${sterMin} to ${sterMax} minutes at 15 PSI. Two say 15 to 20 minutes, one 20 to 25, one 30 and one 45. The handbook warns that longer cooking caramelizes the sugar, so more is not always better.` },
  { q: 'How long does liquid culture take to grow?', a: `One grower guide reports the first visible growth after ${LC.grow.first[0]} to ${LC.grow.first[1]} days and full growth within ${LC.grow.fullWeeks} weeks when the jar is started from living culture. Speed depends on the mushroom and the room temperature.` },
  { q: 'How long does liquid culture last in the fridge?', a: 'The sources say 6 months or more. Two give 6 to 12 months and add that it is strongest in the first weeks or months. Do not freeze it. Pink oyster is the exception: two suppliers say to keep it out of the fridge.' },
  { q: 'How do I know if my liquid culture is contaminated?', a: 'A jar where the whole liquid turns cloudy and nothing grows points to bacteria. So does a foul smell with pressure in the jar. A green scum floating on top is mold. Healthy culture shows white clumps or strands in clear liquid.' },
]
export const liquidCultureMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function LiquidCulturePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Liquid Culture', faq, dataset: { name: 'Liquid culture recipes, sterilizing times and shelf life compared', description: `${nRec} published liquid culture recipes turned into grams of sugar per 100 ml of water, with sterilizing times from five guides and shelf life from three.`, variables: ['Source', 'Sugar', 'Grams', 'Water in ml', 'Strength in percent', 'Minutes at 15 PSI', 'Shelf life'], keywords: ['liquid culture', 'liquid culture recipe', 'liquid culture mushrooms', 'honey liquid culture'] } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Liquid culture recipe calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Liquid Culture" badges={['Recipe Calculator', `${nRec} recipes compared`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Liquid culture is mushroom mycelium grown in sterilized sugar water, and the usual recipe is 4 g of sugar for every 100 ml of water: 16 g in the 400 ml that fits a pint jar.</B> {atFour} of the {nRec} published recipes we compared use that strength. Set your jars and sugar below.</P>
      <GlLiquidCalc />
      <Takeaways>
        <li><B>Strength:</B> 4%, or 4 g per 100 ml. One supplier prefers 2% for short storage.</li>
        <li><B>Upper limit:</B> one handbook says more than 4% harms the mycelium.</li>
        <li><B>Sterilize:</B> {sterMin} to {sterMax} minutes at 15 PSI, depending on the guide.</li>
        <li><B>Use:</B> {LC.dose.perLb[0]} to {LC.dose.perLb[1]} ml for each pound of grain.</li>
        <li><B>Keep:</B> in the fridge, 6 months or more. Never freeze it.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="recipes">Liquid Culture Recipes Compared</H2>
        <P><B>Different sugars, same strength.</B> We turned each recipe into grams of sugar per 100 ml of water.</P>
        <Table head={['Source', 'Sugar', 'Recipe', 'Strength', 'Note']}>{LC.recipes.map((r, i) => (<Row key={i}><td className={td} style={{ minWidth: 130 }}><A href={r.u}>{r.who}</A></td><td className={td} style={{ ...strong, minWidth: 150 }}>{r.what}</td><td className={td} style={{ whiteSpace: 'nowrap' }}>{r.g} g in {Math.round(r.ml)} ml</td><td className={td} style={strong}>{r.pct.toFixed(1)}%</td><td className={td} style={{ minWidth: 150 }}>{r.note}</td></Row>))}</Table>
        <P>The handbook adds two rules: avoid table sugar (cane or beet), and weigh your ingredients, because spoons are less accurate. Extras such as yeast extract feed the mycelium but can cloud the liquid, and a cloudy jar hides contamination. One guide also uses maple syrup, 1 teaspoon to a cup of water, without giving a weight.</P>
      </Section>
      <Section>
        <H2 id="sterilize">How Long Do You Sterilize Liquid Culture?</H2>
        <P><B>{sterMin} to {sterMax} minutes at 15 PSI. The guides do not agree.</B> The handbook, which gives the shortest time, warns that longer cooking caramelizes the sugar.</P>
        <Table head={['Source', 'Minutes at 15 PSI', 'Its note']}>{LC.sterilize.map((r) => (<Row key={r.who}><td className={td} style={strong}><A href={r.u}>{r.who}</A></td><td className={td}>{range(r.min)}</td><td className={td}>{r.note}</td></Row>))}</Table>
        <P>Cover the lids with foil so the filters stay dry, start timing when the gauge reaches pressure, and let the cooker cool on its own. Grain needs much longer: see the <To slug="/grain-spawn">grain spawn calculator</To>.</P>
      </Section>
      <Section>
        <H2 id="store">How Long Does Liquid Culture Last?</H2>
        <P><B>Six months or more in the fridge, but it is at its best in the first weeks.</B></P>
        <Table head={['Source', 'Shelf life', 'Advice']}>{LC.store.map((r) => (<Row key={r.who}><td className={td} style={strong}><A href={r.u}>{r.who}</A></td><td className={td} style={{ minWidth: 170 }}>{r.life}</td><td className={td} style={{ minWidth: 150 }}>{r.best}</td></Row>))}</Table>
        <P>Pink oyster is the exception. One supplier says to keep it out of the fridge, and another says pink oyster and almond mushroom cultures should not be stored below 10°C (50°F).</P>
      </Section>
      <Section>
        <H2 id="use">How Much Liquid Culture Do You Use?</H2>
        <P><B>{LC.dose.perLb[0]} to {LC.dose.perLb[1]} ml for each pound of grain.</B> That is {LC.dose.perLb[0]} to {LC.dose.perLb[1]} ml for a quart jar and about {LC.dose.bag5lb} ml for a 5 lb bag, according to GroCycle. Rootlab uses {LC.dose.kgBag[0]} to {LC.dose.kgBag[1]} ml for a 1 kg bag. Shake the jar or syringe first to break up the clumps.</P>
        <P>From there the grain becomes spawn, and the spawn goes into a fruiting substrate. The <To slug="/mushroom-substrate">substrate finder</To> and the <To slug="/masters-mix">masters mix calculator</To> cover that step.</P>
      </Section>
      <Section>
        <H2 id="bad">What Does Contaminated Liquid Culture Look Like?</H2>
        <Bullets>
          <li><B>Cloudy all through, and nothing grows:</B> bacteria.</li>
          <li><B>Foul smell and pressure in the jar:</B> bacteria.</li>
          <li><B>Green scum floating on top:</B> mold.</li>
        </Bullets>
        <P>These signs come from GroCycle, which also warns that contamination in liquid is hard to spot, so you may only find out after you have used it. Trying a new batch on a single jar of grain first limits the damage. Once the culture is in grain or sawdust, the <To slug="/mycelium-or-mold">mycelium or mold checker</To> helps you read what you see.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Guides compared:</B> {guides.map((u, i) => (<span key={u}>{i ? ', ' : ''}<A href={u}>{names(u)}</A></span>))}. Read {longDate(CHECKED)}.</li>
          <li><B>The handbook</B> is DIY Mushroom Cultivation by Willoughby Arevalo (New Society Publishers, 2019), in the excerpt published by Mother Earth News.</li>
          <li><B>The SARE handout</B> comes from a farmer grant project funded by USDA. Its recipe is in spoons, so its strength is our estimate.</li>
          <li><B>Limits:</B> these are growers&apos; and suppliers&apos; guides. We found no university trial that compares sugar strengths or sterilizing times for home liquid culture, so the table shows who says what and does not pick a winner.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>A pressure cooker is the risky part of this job.</B> Follow its manual, never open it under pressure, and let hot jars cool before you move them. New to growing? A ready block from our <A href="/mushroom-grow-kits">grow kit list</A> skips the lab work.</P>
    </ToolShell>
  )
}

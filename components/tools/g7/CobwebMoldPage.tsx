import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GlCobwebCheck from './GlCobwebCheck'
import To from '@/components/tools/g5/To'
import { C_READ, C_SRC, FACTS } from './GlCobwebData'
import { MY } from './GlMyceliumData'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const oy = (MY.species.find((s) => s.k === 'oyster') ?? MY.species[0]).points.map((p) => p.hi)
const oyLo = Math.min(...oy); const oyHi = Math.max(...oy)
const DESC = 'Cobweb mold or mycelium? Cobweb mold spreads 1 to 2 cm a day and turns mushrooms soft and brown. Check yours in six steps: color, build, speed, place, rot and air.'
const COMPARE: [string, string, string][] = [
  ['Color', 'White', 'Cottony white at first, sometimes gray or pink. One grower guide calls it light gray'],
  ['Build', 'Dense threads or cords in the food', 'A fine web lying over the surface and the mushrooms'],
  ['Growth in a day', `${oyLo} to ${oyHi} mm, measured for oyster mycelium in bags`, 'At least 10 to 20 mm'],
  ['Where', 'All through the substrate', 'On the casing or surface only'],
  ['Mushrooms', 'Grow out of it', 'Go soft, wet and brown where it covers them'],
  ['A few days later', 'Pins and mushrooms', 'A powdery, grainy layer of spores, sometimes with a pink tinge'],
]
const faq: Faq[] = [
  { q: 'What is cobweb mold?', a: 'Cobweb mold is a disease of cultivated mushrooms caused by several Cladobotryum fungi. Older texts call it Dactylium. It lives on other fungi, so it grows over the surface of a bed or block and rots the mushrooms it reaches.' },
  { q: 'What does cobweb mold look like?', a: 'Patches of fine, cottony, cobweb-like growth on the surface and over the mushrooms. Farm factsheets describe it as white, and Penn State notes it may be gray or pink. Within a few days it turns powdery as it makes masses of dry spores.' },
  { q: 'How fast does cobweb mold grow?', a: `At least 1 to 2 cm a day, according to the UK farm board AHDB. That is well above the ${oyLo} to ${oyHi} mm a day measured for oyster mycelium in bags. One grower guide says it can cover a jar or tub in 24 to 48 hours.` },
  { q: 'Does hydrogen peroxide kill cobweb mold?', a: 'We found no extension bulletin or journal paper that tests it. One grower guide, GroCycle, says a 3% hydrogen peroxide spray on an early patch removes the mold without harming the mushroom mycelium. Treat that as grower experience, not as a tested result.' },
  { q: 'What causes cobweb mold?', a: 'Spores that arrive on air currents, dust, water splash or tools. A UK factsheet notes the fungus also grows on wild mushrooms in autumn. Warm, very humid air helps it: spore production is strongest at 18 to 25°C and 85 to 95% humidity.' },
  { q: 'Can I eat mushrooms from a block with cobweb mold?', a: 'None of the sources we read answers that, so we cannot tell you it is fine. Mushrooms the mold has reached rot quickly. Do not eat soft, wet, spotted or fuzzy mushrooms, and when you are unsure, discard the flush.' },
]
export const cobwebMoldMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CobwebMoldPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: C_READ, crumb: 'Cobweb Mold', faq, dataset: { name: 'Cobweb mold: signs and published growth figures', description: 'Growth speed, timing of spore production, favorable temperature and humidity and reported crop losses for cobweb disease of mushrooms (Cladobotryum), with sources.', variables: ['Sign', 'Mushroom mycelium', 'Cobweb mold', 'Figure', 'Source'], keywords: ['cobweb mold', 'cobweb mold vs mycelium', 'Cladobotryum', 'Dactylium'] } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Cobweb mold or mycelium checker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Cobweb Mold" badges={['Step-by-Step Checker', 'Farm factsheets']} updated={shortDate(C_READ)} schema={schema}>
      <P><B>Cobweb mold is a fine, fast web that lies over the surface and rots the mushrooms it touches, while mushroom mycelium is dense, slower and grows all through the food.</B> The mold spreads at least 1 to 2 cm a day. Oyster mycelium in bags was measured at {oyLo} to {oyHi} mm a day. Answer six questions to see which one you have.</P>
      <GlCobwebCheck />
      <Takeaways>
        <li><B>Speed is the best home test:</B> more than 10 mm of new growth in 24 hours points to the mold.</li>
        <li><B>Wet, brown, soft mushrooms</B> under the fuzz are the clearest sign.</li>
        <li><B>Color is weak evidence:</B> sources describe cobweb mold as white, gray or pink.</li>
        <li><B>Spores in 6 days:</B> a new patch can make its own spores that fast.</li>
        <li><B>Cover before you touch:</B> a damp paper towel, 5 cm past the edge.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="compare">How Do You Tell Cobweb Mold From Mycelium?</H2>
        <P><B>Look at speed, place and what happens to the mushrooms, not at color.</B> The right-hand column is drawn from farm factsheets on cobweb disease.</P>
        <Table head={['Sign', 'Mushroom mycelium', 'Cobweb mold']}>{COMPARE.map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td} style={{ minWidth: 150 }}>{r[1]}</td><td className={td} style={{ minWidth: 170 }}>{r[2]}</td></Row>))}</Table>
        <P>White fuzz on the stems alone is usually not mold. The spawn maker <A href={C_SRC.ns}>North Spore</A> lists fuzzy stems as a sign of too much moisture or carbon dioxide. If what you see is green, black, pink or orange, use the <To slug="/mycelium-or-mold">mycelium or mold checker</To>.</P>
      </Section>
      <Section>
        <H2 id="speed">How Fast Does Cobweb Mold Spread?</H2>
        <P><B>A small patch grows over the mushrooms in its path within a few days, and one missed patch can end a crop.</B> A UK factsheet warns that a single untreated patch in the first flush can mean total loss by the second.</P>
        <Table head={['What', 'Figure', 'Source']}>{FACTS.map((r) => (<Row key={r.what}><td className={td} style={{ ...strong, minWidth: 170 }}>{r.what}</td><td className={td} style={{ minWidth: 130 }}>{r.value}</td><td className={td}><A href={r.u}>{r.who}</A></td></Row>))}</Table>
        <P>The spores are dry and light. Watering, misting or a fan lifts them off the patch and carries them through the room. Cobweb mold has been recorded on button, oyster, shiitake, beech and enoki mushrooms and on reishi, according to a <A href={C_SRC.gea}>2021 review</A>.</P>
      </Section>
      <Section>
        <H2 id="peroxide">Does the Hydrogen Peroxide Test Work?</H2>
        <P><B>We could not find a tested answer, so the checker does not use it.</B> None of the farm factsheets or journal papers we read mentions hydrogen peroxide. One grower guide, <A href={C_SRC.gro}>GroCycle</A>, says that a 3% spray on an early patch removes the mold and does not harm the mushroom mycelium. That is a grower&apos;s report, not a trial.</P>
        <P>We also found no source for using a drop of peroxide as a way to tell the two apart. If you try the spray, it does not replace the steps below: spores that have already left the patch are not touched by it.</P>
      </Section>
      <Section>
        <H2 id="treat">How Do You Get Rid of Cobweb Mold?</H2>
        <P><B>Stop the spores first, then deal with the patch.</B> This is the method UK and Irish mushroom farms are told to use:</P>
        <Bullets>
          <li><B>1. Turn off fans</B> and do not water or mist. Both spread the dry spores.</li>
          <li><B>2. Cover the patch</B> gently with damp, double paper tissue that reaches at least 5 cm past the edge, and press the edges down.</li>
          <li><B>3. Salt, the older method:</B> farms then cover the tissue with fine salt, working from the edge inward.</li>
          <li><B>4. Break off mushrooms</B> under the cover, so they stop feeding the mold.</li>
          <li><B>5. Check the spot every day</B> for regrowth nearby.</li>
          <li><B>6. Dry the air a little.</B> <A href={C_SRC.pv}>Penn State&apos;s PlantVillage</A> notes that lower humidity holds the mold back.</li>
        </Bullets>
        <P>A home block is small. If the mold returns after one try, take the block outside and discard it. Set the humidity and fresh air for your next block with the <To slug="/martha-tent">Martha tent calculator</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Signs, speed and treatment:</B> <A href={C_SRC.ahdb}>AHDB, cobweb disease</A>, <A href={C_SRC.hdc}>HDC factsheet 10/08 by Grogan and Gaze</A>, and <A href={C_SRC.teagasc}>Teagasc and Inagro, MushTV factsheet 04/15</A>.</li>
          <li><B>Hosts and losses:</B> <A href={C_SRC.gea}>Gea and others, Microorganisms, 2021</A>. <B>Short description:</B> <A href={C_SRC.pv}>PlantVillage</A>.</li>
          <li><B>Home growing notes:</B> <A href={C_SRC.gro}>GroCycle</A> and <A href={C_SRC.ns}>North Spore</A>. Oyster mycelium speed: the study cited under <To slug="/mycelium">mycelium</To>.</li>
          <li><B>Limits:</B> the figures come from commercial button mushroom farms. Nobody we read has measured cobweb mold in home tubs or bags. The point scores in the checker are our own weighting. Read {longDate(C_READ)}.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Work outdoors and wash up after handling any mold.</B> If green turns up instead of gray, go to <To slug="/trichoderma">trichoderma</To>. Starting over? See <A href="/mushroom-grow-kits">mushroom grow kits</A>.</P>
    </ToolShell>
  )
}

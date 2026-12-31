import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import MixCalc from './MixCalc'
import To from '@/components/tools/g5/To'
import { MIX_SRC, RECIPES, wetness } from './mix'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2027-01-01'
const pct = (n: number) => `${(n * 100).toFixed(0)}%`
const span = (a: number, b: number) => (pct(a) === pct(b) ? pct(a) : `${pct(a).slice(0, -1)} to ${pct(b)}`)
const DESC = 'Masters mix calculator: pounds of hardwood pellets, soy hulls, water and spawn for any number of bags. A 5 lb bag at 60% needs 1.1 lb of each and 1.3 L of water.'
const EVIDENCE: [string, string, string, string][] = [
  ['Mushroom Media Online (sells the mix)', '50:50 oak and soy hulls', 'Around 100%, or 3 to 5 lb per 10 lb block in 2 to 3 flushes', MIX_SRC.mmo.u],
  ['Cornell Small Farms', '10 lb damp straw + 0.5 lb dry soy hulls, oyster', 'About twice the yield of plain straw', 'https://smallfarms.cornell.edu/2025/04/the-science-of-diy-mushroom-substrates/'],
  ['North Dakota State University', 'Soy hulls with corn gluten or soybean meal, oyster', '4.5 times the yield of wheat straw', 'https://ideas.repec.org/p/ags/nddaae/7634.html'],
  ['Sözbir and others, BioResources', 'Oak sawdust 50 : cottonseed hulls 50, oyster, first flush', '12%, against 37% at 25:75', 'https://bioresources.cnr.ncsu.edu/wp-content/uploads/2016/06/BioRes_10_3_4686_Sozbir_BZ_Prod_LC_Waste_Cultiv_P_ostreatus_Mushrooms_7128.pdf'],
  ["Horticulturae, lion's mane", 'Rubberwood sawdust + 4% soybean meal', '36%, against 16% without it', 'https://www.mdpi.com/2311-7524/9/6/693'],
]
const faq: Faq[] = [
  { q: 'What is masters mix?', a: 'It is a mushroom growing block made of half hardwood sawdust and half soy hulls by dry weight, wetted to about 60% and sterilized. GroCycle credits the ratio to T.R. Davis of Earth Angel Mushrooms, who compared blends from 10% to 70% soy hulls.' },
  { q: 'How much water goes in a 5 lb bag of masters mix?', a: 'About 1.3 liters, or 1.4 quarts, for a true 60%. Published recipes use 1.4 liters with 1 pound of each pellet, which comes to about 64% once you count the water already in the pellets.' },
  { q: 'Can I pasteurize masters mix instead of sterilizing it?', a: 'The 50:50 recipes we read all call for 15 PSI for 2.5 hours, because soy hulls feed mold as well as mushrooms. Purdue Extension describes a no-heat hydrated lime method, but for a leaner mix with 20% hulls.' },
  { q: 'Which mushrooms grow on masters mix?', a: "Oyster, king oyster, lion's mane, chestnut, pioppino and maitake. GroCycle and Rootlab both say shiitake does better on hardwood sawdust with bran. They split on enoki: GroCycle lists it as a good match, Rootlab does not." },
  { q: 'Can I use raw sawdust instead of pellets?', a: 'Yes, if it is hardwood, but cut the water. UC measured oak sawdust at 14.7% moisture, and fresh sawdust can be far wetter. Add water slowly and stop when a hard squeeze gives a drop or two.' },
  { q: 'How much spawn does masters mix need?', a: 'Sellers suggest 10 to 20% of the wet weight, so half a pound to 1 pound for a 5 lb bag. Purdue uses about 7.5%. More spawn is faster and safer from mold, but it does not raise the yield much.' },
]
export const mastersMixMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function MastersMixPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Masters Mix', faq, dataset: { name: 'Published masters mix recipes with real moisture worked out', description: 'Five published soy hull and hardwood recipes with batch weights, stated moisture, moisture recalculated with the water already in the pellets, and sterilizing times.', variables: ['Source', 'Batch', 'Wood to hull ratio', 'Stated moisture', 'Calculated moisture', 'Sterilizing'], keywords: ['masters mix', 'masters mix recipe', 'soy hull mushroom substrate'] } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Masters Mix" badges={['Mix Calculator', `${RECIPES.length} recipes compared`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Masters mix is 50% hardwood sawdust and 50% soy hulls by dry weight, wetted to about 60%. A finished 5 lb bag takes 1.1 lb of hardwood pellets, 1.1 lb of soy hull pellets and 1.3 liters of water.</B> Enter your bags to get the full shopping list.</P>
      <MixCalc />
      <Takeaways>
        <li><B>Ratio:</B> 1:1 by weight, not by scoop. GroCycle gives 2.5 cups of each pellet for one block.</li>
        <li><B>Heat:</B> 15 PSI for 2.5 hours. The makers say pasteurizing is not enough for so rich a mix.</li>
        <li><B>Best for:</B> oyster, lion&apos;s mane, chestnut and maitake. Not the first choice for shiitake.</li>
        <li><B>Hidden water:</B> pellets already hold 8 to 9% water, so most recipes end up wetter than they say.</li>
        <li><B>Yield:</B> the famous 100% figure comes from a seller. We found no published trial of the exact 50:50 mix.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="recipes">Masters Mix Recipe: {RECIPES.length} Published Versions Compared</H2>
        <P><B>On paper these recipes run from 57 to 66% water. With the water already inside the pellets, they run from 60 to 69%.</B> We worked out both from the weights each page prints.</P>
        <Table head={['Source', 'Batch', 'Wood : hulls', 'It says', 'Water added', 'Real moisture', 'Treatment']}>
          {RECIPES.map((r) => { const a = wetness(r.dry, r.water[0]); const b = wetness(r.dry, r.water[1]); return (
            <Row key={r.k}><td className={td} style={strong}><A href={MIX_SRC[r.k].u}>{MIX_SRC[r.k].n}</A></td><td className={td}>{r.batch}</td><td className={td}>{r.wood}</td><td className={td}>{r.says}</td><td className={td}>{span(a.plain, b.plain)}</td><td className={td} style={strong}>{span(a.real, b.real)}</td><td className={td}>{r.heat}</td></Row>
          ) })}
        </Table>
        <P>Our real moisture assumes 8% water in wood pellets, the limit for <A href="https://pellet.memberclicks.net/assets/docs/2017/Standard%20Specification%20-%202017-11-3.pdf">Premium grade pellets</A>, and 9% in hulls, from <A href="https://extension.wvu.edu/agriculture/livestock/beef-cattle/nutrition/soy-hulls-feeding-supplement">West Virginia University</A>. Drier pellets bring the figure down.</P>
      </Section>
      <Section>
        <H2 id="how">How Do You Make Masters Mix?</H2>
        <P><B>Wet the pellets, mix, bag, pressure cook for 2.5 hours, cool, then add spawn in clean air.</B></P>
        <Bullets>
          <li><B>1. Soak apart.</B> GroCycle wets the soy hulls overnight in half the water, because they break up slowly. The wood pellets take 30 minutes in the other half.</li>
          <li><B>2. Mix and squeeze.</B> A hard squeeze should give a drop or two. A stream means too wet, so add dry pellets.</li>
          <li><B>3. Bag it</B> in filter patch bags, half full, with the air pressed out.</li>
          <li><B>4. Pressure cook</B> at 15 PSI for 2.5 hours. Keep bags off the bottom of the pot, and never let them block the vent.</li>
          <li><B>5. Cool fully,</B> up to 8 hours, then add <To slug="/grain-spawn">grain spawn</To> and shake.</li>
          <li><B>6. Wait 2 to 3 weeks</B> at 70 to 75°F until the bag is white all through.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="yield">Does Masters Mix Really Give More Mushrooms?</H2>
        <P><B>Soy hulls clearly help oyster mushrooms, but the exact 50:50 mix has only growers&apos; and sellers&apos; figures behind it.</B> Yield is given as biological efficiency: pounds of fresh mushrooms per 100 lb of dry mix.</P>
        <Table head={['Who measured', 'What they grew on', 'Result']}>{EVIDENCE.map((r) => (<Row key={r[0]}><td className={td} style={strong}><A href={r[3]}>{r[0]}</A></td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td></Row>))}</Table>
        <P>That is why the calculator shows two harvest ranges. Plan on the low one for your first bags. To compare other blends, use the <To slug="/mushroom-substrate">mushroom substrate finder</To>.</P>
      </Section>
      <Section>
        <H2 id="fail">Why Did My Masters Mix Turn Green?</H2>
        <P><B>Green mold means something survived the cook or got in with the spawn.</B> Rich mixes forgive less than plain sawdust. Check four things: the pot held 15 PSI for the full time, the bags were not packed tight, the mix was not dripping wet, and the bag was cold before you opened it. Bin a green bag outdoors, still closed.</P>
        <P>If you have no pressure cooker, start with <To slug="/mushroom-substrate">pasteurized straw</To> for oysters, or pick a ready block from our <A href="/mushroom-grow-kits">mushroom grow kits</A> guide. For room conditions, see the <To slug="/mushroom-growing-temperature-chart">growing temperature chart</To>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          {Object.entries(MIX_SRC).map(([k, s]) => (<li key={k}><A href={s.u}>{s.n}</A></li>))}
          <li><A href="https://ucanr.edu/sites/default/files/2011-06/111961.pdf">University of California, mushroom substrate formulas and sterilizing</A> (raw oak sawdust moisture)</li>
        </Bullets>
        <P>Read {longDate(CHECKED)}. Several of these pages belong to shops that sell pellets or blocks. Growers often add gypsum too, but the amounts printed are loose, so the calculator leaves it out. Your harvest depends on strain, room and care more than on one decimal of moisture.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}

import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import SoakTool from '@/components/tools/g6/SoakTool'
import { SOAK, UMD, ATK, SMALL, MEL, FFTY } from '@/components/tools/g6/soak'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, primary, fmt } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2027-01-01'
const dried = nutrition.foods.find((f) => f.form === 'dried')?.n.water as number
const ratio = (type: string) => (100 - dried) / (100 - primary(type).n.water)
const ratios: Record<string, number> = Object.fromEntries(SOAK.filter((s) => s.type).map((s) => [s.k, ratio(s.type as string)]))
const shi = ratios.shiitake
const calc = SOAK.filter((s) => s.type).sort((a, b) => ratios[b.k] - ratios[a.k])
const STUDY = 'https://foodprotection.org/files/food-protection-trends/may-jun-24-Acuff.pdf', HK = 'https://www.cfs.gov.hk/english/multimedia/multimedia_pub/multimedia_pub_fsf_200_04.html'
const DESC = `Use 2 cups of water per ounce and simmer 15 to 30 minutes, or soak 20 to 30 in warm water. Tool for ${SOAK.length} kinds: 1 oz of dried shiitake replaces ${fmt(shi)} oz fresh.`
const faq: Faq[] = [
  { q: 'How long do you soak dried mushrooms?', a: 'In warm water, 20 to 30 minutes for most kinds. Thin ones such as black trumpet need about 10 minutes and chanterelles up to an hour. In the fridge, allow 5 to 24 hours.' },
  { q: 'Is hot or cold water better for dried mushrooms?', a: 'Both work. Smallhold, a mushroom grower, prefers cold water in the fridge for the fullest flavor. America\'s Test Kitchen simmers them for 15 to 30 minutes when they must be fully soft. Hot is faster, cold needs planning.' },
  { q: 'How much dried mushroom equals 8 oz of fresh?', a: `For shiitake, about ${fmt(8 / shi)} oz of dried. We worked it out from USDA water content. For a delicate dish use a little less, because dried mushrooms taste stronger.` },
  { q: 'Can you use the soaking water?', a: 'Yes, as stock in soups, sauces, rice and gravy. Strain it through a coffee filter first, because it holds grit. The exception is black trumpet water, which the University of Maryland calls unpleasantly bitter. Farm Fresh To You says the liquid keeps about a week in the fridge or 3 months in the freezer.' },
  { q: 'Can you put dried mushrooms straight into soup?', a: 'Yes, if the soup simmers long enough to soften them. Test kitchens allow 15 to 30 minutes. Rinse them first. For dirt-prone wild kinds such as morels, soak and strain instead, so the grit stays out of the pot.' },
  { q: 'Do you need to cook dried mushrooms after soaking?', a: 'Yes. Drying does not kill all bacteria, and dried wood ear was linked to a Salmonella outbreak in 2020. Boil, saute or simmer them after the soak.' },
]
export const rehydrateMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function RehydratePage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Rehydrating Mushrooms', faq, dataset: { name: 'Soak times and water amounts for dried mushrooms', description: DESC, variables: ['Water per ounce', 'Soak time', 'Water temperature', 'Fresh equivalent'], keywords: ['how to rehydrate dried mushrooms', 'how long to soak dried mushrooms', 'dried mushroom to fresh ratio'], creditTo: UMD } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Rehydrating Mushrooms" badges={['Kitchen Tool', `${SOAK.length} kinds`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Soak dried mushrooms in warm water for 20 to 30 minutes, or simmer them for 15 to 30 minutes when you want them fully soft.</B> Use 1 cup of water for every 1/2 ounce. Then lift them out, strain the water and cook them. One ounce of dried shiitake replaces about {fmt(shi, 0)} ounces of fresh.</P>
      <Takeaways>
        <li><B>Water:</B> 2 cups per ounce covers most kinds. Sellers ask for as little as 1 cup and as much as 4.</li>
        <li><B>Fast:</B> warm water, 10 to 60 minutes depending on the mushroom.</li>
        <li><B>Slow:</B> cold water in the fridge, 5 to 24 hours.</li>
        <li><B>Keep the liquid,</B> strained, except from black trumpets.</li>
        <li><B>Cook them after.</B> Soaking softens them. It does not make them a cooked food.</li>
      </Takeaways>
      <Section><H2 id="calculator">How Much Water and How Long?</H2><SoakTool ratios={ratios} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="chart">Dried Mushroom Soaking Chart</H2>
        <P><B>These are the instructions as each source prints them.</B> Where the water column is empty, the source gives no amount, and the calculator uses 2 cups per ounce.</P>
        <Table head={['Mushroom', 'Water per ounce', 'Method', 'Time', 'Source']}>{SOAK.map((s) => (<Row key={s.k}><td className={td} style={strong}>{s.name}</td><td className={td}>{s.water === null ? 'not stated' : s.water === 1.125 ? '8 to 10 oz' : `${s.water} ${s.water === 1 ? 'cup' : 'cups'}`}</td><td className={td}>{s.how}</td><td className={td} style={strong}>{s.time}{s.cold ? `, or ${s.cold}` : ''}</td><td className={td}><A href={s.src}>{s.by}</A></td></Row>))}</Table>
        <P>Lion&apos;s mane is missing for a reason. Oregon Mushrooms, which sells it dried, says it does not rehydrate well for cooking.</P>
      </Section>
      <Section>
        <H2 id="ratio">How Much Fresh Mushroom Does an Ounce of Dried Replace?</H2>
        <P><B>Between {fmt(ratios[calc[calc.length - 1].k], 0)} and {fmt(ratios[calc[0].k], 0)} ounces, depending on how wet the fresh mushroom was.</B> Drying takes out water and leaves the rest, so the ratio follows from USDA water content.</P>
        <Table head={['Mushroom', 'Water when fresh', '1 oz dried replaces', 'Dried for 8 oz fresh', 'Seller says']}>{calc.map((s) => (<Row key={s.k}><td className={td} style={strong}>{s.name}</td><td className={td}>{fmt(primary(s.type as string).n.water)}%</td><td className={td} style={strong}>{fmt(ratios[s.k])} oz fresh</td><td className={td}>{fmt(8 / ratios[s.k])} oz</td><td className={td}>{s.k === 'morel' ? '6 to 7 oz' : 'not stated'}</td></Row>))}</Table>
        <P>For kinds USDA has not measured, one seller states 12 to 1 for black trumpet and 15 to 1 for candy cap. For cups and pieces, use the <To slug="/mushroom-conversion-calculator">mushroom conversion calculator</To>.</P>
      </Section>
      <Section>
        <H2 id="weight">Why Do Soaked Mushrooms Weigh Less Than Fresh?</H2>
        <P><B>They do not take back all the water they lost.</B> An ounce of dried shiitake came from about {fmt(shi, 0)} ounces of fresh, but it weighs far less than that after a soak. Smallhold prints 2 ounces from a half-ounce pack of freeze-dried oyster mushrooms. Melissa&apos;s, a produce seller, counts 1 ounce, reconstituted, as 4 ounces of fresh. So plan on about 4 to 1 when you need to fill a pan, and use the higher ratio when you need the flavor of a certain amount of fresh.</P>
      </Section>
      <Section>
        <H2 id="cook">Are Soaked Mushrooms Ready to Eat?</H2>
        <P><B>No, heat them first.</B> University of Arkansas researchers put Salmonella on sliced dried wood ear and tried common kitchen methods. A 30-minute soak followed by boiling water cut it by more than 5 logs in 2 minutes. Water at 176 F needed 10 minutes. Powder steeped in water that hot reached only about 4 logs.</P>
        <P>Hong Kong&apos;s Centre for Food Safety says to soak for no more than 2 hours at room temperature, and to move longer soaks to the fridge. Throw them out if they turn slimy or smell off.</P>
        <P>Dried morels need full cooking too. FDA says cooking lowers the risk but does not guarantee safety.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Method and water:</B> <A href={UMD}>University of Maryland Extension</A> and <A href={ATK}>America&apos;s Test Kitchen</A>, which print the same instructions. <B>Seller instructions:</B> linked row by row above, plus <A href={SMALL}>Smallhold</A>, <A href={MEL}>Melissa&apos;s</A> and <A href={FFTY}>Farm Fresh To You</A>. All read on {longDate(CHECKED)}.</li>
          <li><B>Fresh weight:</B> <A href="https://fdc.nal.usda.gov/">USDA FoodData Central</A>. (100 minus {fmt(dried)}) divided by (100 minus the water when fresh). USDA has a dried value only for shiitake, so we use {fmt(dried)}% for every kind.</li>
          <li><B>Food safety:</B> <A href={STUDY}>Food Protection Trends, 2024</A>, <A href={HK}>Centre for Food Safety, Hong Kong</A>, and <A href="https://www.fda.gov/food/outbreaks-foodborne-illness/investigation-illnesses-morel-mushrooms-may-2023">FDA on morels</A>.</li>
          <li><B>Limits:</B> soak times depend on thickness. Whole caps take longer than slices. Go by feel: done means no hard core.</li>
        </Bullets>
        <P>Drying your own? See <A href="/how-to-dry-mushrooms">how to dry mushrooms</A>. For storage times, see <To slug="/how-long-do-mushrooms-last">how long mushrooms last</To>.</P>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}

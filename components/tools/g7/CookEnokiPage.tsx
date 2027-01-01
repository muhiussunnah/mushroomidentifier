import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KcEnokiTool from '@/components/tools/g7/KcEnokiTool'
import { E, OUTBREAKS, RULES, TIMES } from '@/components/tools/g7/kcEnoki'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, fmt, type Food } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import recalls from '@/lib/data/g5-recalls.json'

const CHECKED = '2027-01-01'
const enoki = (recalls.rows as unknown as { d: string; c: string; w: string; k: string; f: string }[]).filter((r) => r.k === 'Enoki')
const listeria = enoki.filter((r) => r.w === 'Listeria').length
const classOne = enoki.filter((r) => r.c === 'Class I').length
const firms = new Set(enoki.map((r) => r.f)).size
const years = Array.from(new Set(enoki.map((r) => r.d.slice(0, 4)))).sort()
const perYear = years.map((y) => ({ y, n: enoki.filter((r) => r.d.startsWith(y)).length }))
const peak = [...perYear].sort((a, b) => b.n - a.n)[0]
const ill = OUTBREAKS.reduce((a, o) => a + o.ill, 0), hosp = OUTBREAKS.reduce((a, o) => a + o.hosp, 0), deaths = OUTBREAKS.reduce((a, o) => a + o.deaths, 0)
const food = nutrition.foods.find((f) => f.fdcId === 169382) as Food
const DESC = `Boil enoki at least 2 minutes or fry until steaming hot. Two US Listeria outbreaks: ${ill} ill, ${deaths} deaths, ${enoki.length} FDA recalls. When to add enoki to ramen and hot pot.`
const faq: Faq[] = [
  { q: 'How long do enoki mushrooms take to cook?', a: 'About 2 to 4 minutes. Food agencies in Australia and New Zealand say to boil enoki for at least 2 minutes or fry it until steaming hot, and Canada gives 70 C (158 F) for at least 2 minutes. A stir-fry takes 3 to 4 minutes and steaming about 6.' },
  { q: 'Can you eat enoki mushrooms raw?', a: 'Food agencies advise against it. CDC and FDA tell people who are pregnant, 65 or older or have a weak immune system not to eat raw enoki, and to cook it thoroughly. Australia and New Zealand tell everyone not to eat enoki raw, in salads or as a garnish.' },
  { q: 'When do you add enoki to ramen?', a: 'Into the pot of boiling broth for at least 2 minutes, before the soup goes into the bowl. Maryland health officials warn that raw enoki placed on top of soup right before serving will not get hot enough to kill Listeria, and an FDA lab study found the same.' },
  { q: 'Does cooking kill Listeria on enoki?', a: 'Thorough cooking does. Canada says cooking at 70 C for at least 2 minutes reduces the risk. Hot broth alone is not enough: in FDA tests, broth poured at 60 to 70 C cut Listeria on enoki by only 1 to 3 logs. A recalled pack should be thrown out, not cooked.' },
  { q: 'Why is enoki recalled so often?', a: `Because of Listeria. All ${enoki.length} enoki recalls in the FDA data since ${years[0]} name it, and all are Class I, the most serious class. FDA reports that many import and retail samples tested during the 2022 outbreak were contaminated, some at high levels.` },
  { q: 'Do you wash enoki mushrooms before cooking?', a: 'Trim about an inch off the root end, pull the bunch into small bundles and rinse, as The Woks of Life describes. Then wash your hands, the board and the knife. Rinsing is not cooking, so the enoki still need their full time on the heat.' },
  { q: 'How should I store enoki?', a: 'In the refrigerator at 40 F (4 C) or below, as soon as you get home, says Health Canada. Australia and New Zealand advise using it within a few days of purchase. CDC notes that Listeria can survive at refrigerator temperatures, so do not keep a pack for weeks.' },
]
export const cookEnokiMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CookEnokiPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'How to Cook Enoki Mushrooms', faq, dataset: { name: 'Enoki mushrooms: Listeria outbreaks, recalls and published cooking minimums', description: DESC, variables: ['Outbreak year', 'Illnesses', 'Hospitalizations', 'Deaths', 'States', 'Cooking rule', 'Agency', 'Minutes by method'], keywords: ['how to cook enoki mushrooms', 'enoki mushrooms for ramen', 'can you eat enoki raw', 'enoki listeria'], creditTo: E.fda22 } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Enoki cooking time and timing checker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="How to Cook Enoki Mushrooms" badges={['Food Safety', 'CDC and FDA data']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Cook enoki mushrooms until they are steaming hot all the way through: boil them for at least 2 minutes, or stir-fry them for 3 to 4.</B> Do not eat them raw and do not drop them on a bowl of ramen as a garnish. Two Listeria outbreaks in the United States were traced to enoki. Together they made {ill} people ill, put {hosp} in the hospital and killed {deaths}.</P>
      <KcEnokiTool />
      <Takeaways>
        <li><B>Minimum:</B> boil at least 2 minutes (Australia and New Zealand), or hold at 158 F for 2 minutes (Canada).</li>
        <li><B>Ramen and hot pot:</B> cook the enoki in the boiling pot. Broth poured over raw enoki cut Listeria by only 1 to 3 logs at 60 to 70 C in FDA tests.</li>
        <li><B>Outbreaks:</B> {OUTBREAKS[0].ill} ill and {OUTBREAKS[0].deaths} dead in {OUTBREAKS[0].states} states (2020), then {OUTBREAKS[1].ill} ill in {OUTBREAKS[1].states} states (2022 to 2023).</li>
        <li><B>Recalls:</B> {enoki.length} FDA enoki recalls since {years[0]}, every one for Listeria.</li>
        <li><B>Higher risk:</B> pregnant, 65 or older or weak immune system. No raw enoki, says CDC.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="outbreaks">What Happened in the Enoki Listeria Outbreaks?</H2>
        <P><B>{ill} confirmed illnesses, {hosp} hospital stays and {deaths} deaths across two outbreaks.</B> The first was the first known Listeria outbreak in the United States linked to enoki. CDC notes that the true number of sick people is likely higher than the number reported.</P>
        <Table head={['Outbreak', 'Ill', 'In hospital', 'Deaths', 'States', 'Enoki from', 'Details', 'Sources']}>{OUTBREAKS.map((o) => (<Row key={o.year}><td className={td} style={strong}>{o.year}</td><td className={td} style={strong}>{o.ill}</td><td className={td}>{o.hosp}</td><td className={td}>{o.deaths}</td><td className={td}>{o.states}</td><td className={td}>{o.from}</td><td className={td} style={{ minWidth: 220 }}>{o.note}. Illness dates: {o.onset}</td><td className={td}><A href={o.cdc}>CDC</A>, <A href={o.fda}>FDA</A></td></Row>))}</Table>
        <P>In the second outbreak every patient was hospitalized. FDA then added enoki from China to a country-wide import alert, as it had done for South Korea, and wrote that more than 20 enoki recalls had been carried out since 2020.</P>
      </Section>
      <Section>
        <H2 id="recalls">How Many Enoki Recalls Have There Been?</H2>
        <P><B>{enoki.length} in the FDA enforcement data from {years[0]} through {years[years.length - 1]}, by {firms} companies.</B> {listeria === enoki.length ? 'All of them' : `${listeria} of them`} name Listeria, and {classOne === enoki.length ? 'all' : classOne} are Class I, which FDA uses when a product could cause serious harm or death. The busiest year was {peak.y}, with {peak.n}.</P>
        <Table head={['Year', ...perYear.map((x) => x.y)]}><Row><td className={td} style={strong}>Enoki recalls</td>{perYear.map((x) => (<td key={x.y} className={td}>{x.n}</td>))}</Row></Table>
        <P>Our count was made on {longDate(recalls.checked)}. The <To slug="/mushroom-recall">mushroom recall tracker</To> lists every one with brand and lot details and checks FDA for new ones. If your pack is on it, throw it away. Do not cook it.</P>
      </Section>
      <Section>
        <H2 id="rules">What Counts as Thoroughly Cooked?</H2>
        <P><B>US agencies say &quot;cook thoroughly&quot; and stop there. Canada, Australia and New Zealand put a number on it: 2 minutes.</B></P>
        <Table head={['Agency', 'Cooking rule', 'Also says']}>{RULES.map((r) => (<Row key={r.who}><td className={td} style={{ ...strong, minWidth: 150 }}><A href={r.u}>{r.who}</A></td><td className={td} style={{ ...strong, minWidth: 170 }}>{r.rule}</td><td className={td} style={{ minWidth: 220 }}>{r.extra}</td></Row>))}</Table>
        <P>CDC and FDA add two kitchen rules for everyone: keep raw enoki separate from foods that will not be cooked, and wash hands, items and surfaces that touched it.</P>
      </Section>
      <Section>
        <H2 id="times">How Long Do Recipes Cook Enoki, and Is It Enough?</H2>
        <P><B>Most published times are fine. The short blanch is the exception.</B> We set four published recipes against the agency minimums.</P>
        <Table head={['Method', 'Minutes', 'How', 'Source', 'Against the agency rules']}>{TIMES.map((t) => (<Row key={t.m}><td className={td} style={strong}>{t.m}</td><td className={td} style={strong}>{t.min}</td><td className={td} style={{ minWidth: 200 }}>{t.how}</td><td className={td}><A href={t.u}>{t.by}</A></td><td className={td} style={{ minWidth: 190 }}>{t.ok}</td></Row>))}</Table>
        <P>Times for other mushrooms are in <To slug="/how-long-to-cook-mushrooms">how long to cook mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="ramen">When Should You Add Enoki to Ramen or Hot Pot?</H2>
        <P><B>Cook it in the pot, at a boil, for at least 2 minutes before serving.</B> A raw garnish is the risky habit. <A href={E.ramen}>FDA scientists tested it in 2024</A>: they put enoki carrying Listeria in bowls and poured 500 ml of ramen broth over it at 60, 70, 80, 90 or 100 C. Broth at 60 and 70 C cut the bacteria by only 1 to 3 logs. Broth at 80 C managed 4 to 5 logs and hotter broth more than 5. In every case some bacteria were still alive after 60 minutes.</P>
        <P>Most of the kill happened in the first 5 minutes, and the broth cooled fast. Broth heated to 70 C averaged about 55 C once it was in the bowl. The <A href={E.md}>Maryland Department of Health</A> draws the plain conclusion: do not add raw enoki on top of soup dishes right before serving.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Outbreaks:</B> CDC final notices for <A href={E.cdc20}>2020</A> and <A href={E.cdc22}>2022 to 2023</A> (CDC archive), FDA investigation pages for <A href={E.fda20}>2020</A> and <A href={E.fda22}>2022</A>. Read on {longDate(CHECKED)}.</li>
          <li><B>Cooking rules:</B> <A href={E.canada}>Health Canada and CFIA</A> (updated September 10, 2024), <A href={E.fsanz}>Food Standards Australia New Zealand</A>, <A href={E.md}>Maryland Department of Health</A> (October 17, 2024).</li>
          <li><B>Study:</B> <A href={E.ramen}>Salazar and others, Frontiers in Microbiology, 2024</A>, by FDA researchers. A lab test with added bacteria, not a count of real illnesses.</li>
          <li><B>Recipe times:</B> <A href={E.food52}>Food52</A>, <A href={E.woks}>The Woks of Life</A>, <A href={E.omni}>Omnivore&apos;s Cookbook</A>, <A href={E.saveur}>Saveur</A>.</li>
          <li><B>Limits:</B> no US agency publishes a time or temperature for enoki. We found no tested time for steaming, microwaving or air frying. Cooking lowers risk and cannot promise safety, and it does not make a recalled product acceptable.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Enoki is a light food.</B> USDA lists {fmt(food.n.kcal, 0)} calories and {fmt(food.n.protein, 1)} g of protein per 100 grams raw. See <To slug="/enoki-mushroom-nutrition-facts">enoki nutrition facts</To>, or <A href="/how-to-grow-enoki-mushrooms">how to grow enoki at home</A>. Anyone who feels ill after eating enoki, above all during pregnancy, should call a doctor. Listeria symptoms can start 1 to 4 weeks after the meal.</P>
    </ToolShell>
  )
}

import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GrowMatch from './GrowMatch'
import To from './To'
import { GROW, toC } from './grow'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = '2026-12-25'
const at = (t: number) => GROW.filter((g) => t >= g.t[0] && t <= g.t[1])
const names = (t: number) => at(t).map((g) => g.n.replace(/ \(.*\)/, '')).join(', ')
const DESC = `Mushroom growing temperature chart for ${GROW.length} kinds: fruiting temperature in °F and °C, humidity, CO2 and days to harvest, with a slider that shows what will grow in your room.`
const faq: Faq[] = [
  { q: 'What temperature do mushrooms grow at?', a: `Most home-grown kinds fruit between 55 and 70°F. Pearl oyster and enoki go down to 45°F, while pink and golden oysters want 65 to 80°F. At a normal 68°F room, ${at(68).length} of the ${GROW.length} kinds on this chart will fruit.` },
  { q: 'What humidity do mushrooms need?', a: 'Keep 85 to 95% while they grow, and 95 to 100% for the first few days when the pins form. A cheap digital hygrometer inside the tent or tote tells you where you are.' },
  { q: 'What temperature is too hot for mushrooms?', a: 'It depends on the kind. Button mushroom compost above 80 to 85°F can kill the spawn. Shiitake logs are in danger above 105°F. Pink oyster is the most heat-tolerant kind here.' },
  { q: 'Can I grow mushrooms in a cold basement?', a: `Yes. At 50°F these still fruit: ${names(50)}. They grow more slowly than in a warm room.` },
  { q: 'Do mushrooms need light?', a: 'A little. Mushrooms do not feed on light, but most use it to know which way to grow. Normal room light for part of the day is enough. Enoki are kept dark to stay pale.' },
  { q: 'How long do mushrooms take to grow?', a: 'From a finished block, oysters are ready in 7 to 14 days and most others in 2 to 3 weeks. Reishi takes 3 to 4 months. Starting from spawn adds weeks for the mycelium to spread.' },
]
export const growMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function GrowPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Mushroom Growing Temperature Chart', faq, dataset: { name: 'Fruiting temperature and humidity of cultivated mushrooms', description: DESC, variables: ['Fruiting temperature', 'Humidity', 'Carbon dioxide', 'Days to harvest'], keywords: ['mushroom growing temperature chart', 'mushroom fruiting temperature', 'mushroom humidity chart'] } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Growing Temperature Chart" badges={['Growing Chart', `${GROW.length} kinds`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Most cultivated mushrooms fruit between 55 and 70°F at 85 to 95% humidity.</B> Cool rooms suit pearl oyster and enoki. Warm rooms suit pink oyster, golden oyster and reishi. Move the slider to your room.</P>
      <GrowMatch />
      <Takeaways>
        <li><B>Cool room, 50°F:</B> {names(50)}.</li>
        <li><B>Normal room, 68°F:</B> {names(68)}.</li>
        <li><B>Warm room, 78°F:</B> {names(78)}.</li>
        <li><B>Narrowest range:</B> button mushrooms, 57 to 62°F.</li>
        <li><B>Fastest:</B> oysters, 7 to 14 days from a finished block.</li>
      </Takeaways>
      <Section>
        <H2 id="chart">Mushroom Temperature and Humidity Chart</H2>
        <Table head={['Mushroom', 'Fruiting °F', '°C', 'Humidity', 'Days to harvest', 'CO2', 'Our ease rating']}>{GROW.map((g) => (<Row key={g.n}><td className={td}><span style={strong}>{g.n}</span><br /><i className="text-xs">{g.l}</i></td><td className={td}>{g.t[0]} to {g.t[1]}</td><td className={td}>{toC(g.t[0])} to {toC(g.t[1])}</td><td className={td}>{g.h ? `${g.h[0]} to ${g.h[1]}%` : 'High, not given'}</td><td className={td}>{g.d}</td><td className={td}>{g.air}</td><td className={td}>{g.ease}</td></Row>))}</Table>
        <P>Days count from opening a fully grown block unless the cell says otherwise.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="notes">One Thing to Know About Each</H2>
        <Bullets>{GROW.map((g) => (<li key={g.n}><B>{g.n}:</B> {g.note}</li>))}</Bullets>
      </Section>
      <Section>
        <H2 id="stages">Temperature by Stage</H2>
        <Table head={['Stage', 'Temperature', 'Humidity', 'What you see']}>{[['Spawn run', '70 to 77°F for most kinds', 'Closed bag, no misting', 'White threads fill the block'], ['Pinning', 'Low end of the fruiting range', '95 to 100%', 'Tiny knots, then pins'], ['Fruiting', 'The range in the chart', '85 to 95%', 'Caps swell, size doubles in a day'], ['Harvest', 'Same', 'Ease off a little', 'Pick before the caps flatten and drop spores']].map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td><td className={td}>{r[3]}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="wrong">What Wrong Conditions Look Like</H2>
        <Table head={['Sign', 'Likely cause', 'Try this']}>{[['Long stems, tiny caps', 'Too much CO2', 'Fan or open the tent more often'], ['Dry, cracked caps', 'Humidity too low', 'Mist the walls, not the mushrooms'], ['No pins after two weeks', 'Too warm or too dry', 'Drop 5 to 10 degrees and raise humidity'], ['Fuzzy white feet', 'Too little fresh air', 'More air changes'], ['Green patches', 'Mold', 'Move the block outside and start again']].map((r) => (<Row key={r[0]}><td className={td} style={strong}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td></Row>))}</Table>
        <P>Growing outside on wood instead? Use the <To slug="/mushroom-logs">mushroom log calculator</To>. Starting with a ready block? Compare <A href="/mushroom-grow-kits">mushroom growing kits</A>.</P>
      </Section>
      <Section>
        <H2 id="method">Sources</H2>
        <Bullets>
          <li><B>Fruiting ranges:</B> <A href="https://northspore.com/">North Spore</A> and <A href="https://fieldforest.net/">Field and Forest Products</A>, two US spawn makers. Where they print different ranges, the chart shows the full span.</li>
          <li><B>Button mushrooms:</B> <A href="https://ucanr.edu/sites/default/files/2017-02/256745.pdf">University of California</A>.</li>
          <li><B>Reishi and log shiitake:</B> <A href="http://extension.oregonstate.edu/sites/extd8/files/catalog/auto/EM9364.pdf">Oregon State</A> and <A href="https://cfaes.osu.edu/fact-sheet/shiitake-mushroom-production-logs-and-laying-yards">Ohio State</A> extension services.</li>
          <li><B>Strains differ.</B> Follow the sheet that comes with your spawn if it disagrees with us.</li>
          <li><B>Checked:</B> {longDate(CHECKED)}. The ease rating is our judgment.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <Section><H2 id="safety">If Something Else Grows</H2><P>Blocks and beds can pick up stray fungi. If a mushroom does not match the kind you planted, do not taste it. Get a first name from the <A href="/">free mushroom identifier</A> and ask a local club to confirm.</P></Section>
    </ToolShell>
  )
}

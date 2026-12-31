import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import To from '@/components/tools/g5/To'
import LawnFinder from '@/components/tools/g6/LawnFinder'
import PhotoCredits from '@/components/tools/g6/PhotoCredits'
import raw from '@/lib/data/g6-lawn.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong } from '@/components/tools/ui'
import { photo } from '@/lib/state-mushrooms'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type R = { l: string; n: string; c: string[]; s: string[]; z: string[]; u: string; r: 'emergency' | 'vet' | 'watch'; k: string; id: string; img: boolean; m: number[]; t: number; g?: string }
const d = raw as unknown as { fetched: string; rows: R[] }
const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const num = (n: number) => n.toLocaleString('en-US')
const best = (m: number[]) => M[m.indexOf(Math.max(...m))]
const by = (r: string) => d.rows.filter((x) => x.r === r)
const CELL = { emergency: ['Emergency', '#b42318'], vet: ['Call the vet', '#8a5a00'], watch: ['No known toxin', '#1f6b3b'] } as const
const NAMA = 'https://namyco.org/interests/toxicology/mushroom-poisonings-in-dogs-and-cats/'
const UC = 'https://ipm.ucanr.edu/home-and-landscape/mushrooms-and-other-nuisance-fungi-in-lawns/'
const total = d.rows.reduce((a, r) => a + r.t, 0)
const lawnOnly = d.rows.filter((r) => ['Chlorophyllum molybdites', 'Marasmius oreades', 'Panaeolus foenisecii', 'Conocybe apala', 'Parasola plicatilis', 'Agaricus xanthodermus', 'Agaricus campestris', 'Agrocybe pediades', 'Calvatia cyathiformis'].includes(r.l))
const DESC = `Identify lawn mushrooms by shape, color, size and month. ${d.rows.length} species with photos, a dog risk rating for each, when they appear, and what to do about them.`
const FAQ = [
  { q: 'Are lawn mushrooms poisonous?', a: `Some are. Of the ${d.rows.length} species in our finder, ${by('emergency').length} can kill or cause seizures and ${by('vet').length} are known to make people or pets sick. The one behind most US cases is the green-spored parasol, a big white lawn mushroom.` },
  { q: 'What do I do if my dog eats a lawn mushroom?', a: 'Call your vet or an animal poison line at once, even if the dog looks fine. Pick a matching mushroom, base included, put it in a paper bag and keep it cold. The worst poisons show no signs for 6 hours or more.' },
  { q: 'Do mushrooms mean my lawn is unhealthy?', a: 'No. They feed on dead roots, thatch and buried wood, and they give nutrients back to the soil. They show up when the ground stays wet.' },
  { q: 'How do I stop mushrooms in my lawn?', a: 'Rake or pick them, water less often, open up compacted soil and dig out buried wood. Fungicides rarely help, because the mushroom is only the visible part of a much larger fungus.' },
  { q: 'Will mowing spread the mushrooms?', a: 'It hardly matters. Spores are already everywhere in the air. Mowing removes them from sight, but chopped pieces stay in the grass, so pick them first if you have a dog or a toddler.' },
  { q: 'Can I eat mushrooms from my lawn?', a: 'We advise against it. Deadly white amanitas grow in grass near trees, and lawns can hold weed killer and dog waste.' },
]
export const lawnMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function LawnPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: d.fetched, crumb: 'Lawn Mushrooms', faq: FAQ, dataset: { name: 'Lawn mushrooms of the United States', description: DESC, variables: ['Shape', 'Color', 'Cap width', 'Risk for dogs', 'Records per month'], keywords: ['lawn mushrooms', 'types of lawn mushrooms', 'mushrooms growing in lawn'], creditTo: 'https://www.inaturalist.org/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Lawn Mushrooms" badges={['Lawn Finder', `${d.rows.length} species`]} updated={shortDate(d.fetched)} schema={schema}>
      <P><B>Most lawn mushrooms are harmless to the grass, but some are dangerous to dogs and children.</B> Pick the shape and color below to see what yours could be and how worried you should be. If a pet has already eaten one, skip the finder and call the vet.</P>
      <Takeaways>
        <li><B>The big white one:</B> green-spored parasol, often in rings, makes people and dogs very sick.</li>
        <li><B>The three to fear:</B> {by('emergency').map((r) => r.n.toLowerCase()).join(', ')}.</li>
        <li><B>Peak season:</B> true grass species are recorded most in {best(M.map((_, i) => lawnOnly.reduce((a, r) => a + r.m[i], 0)))}, after warm rain.</li>
        <li><B>Best fix:</B> pick them, water less and dig out buried wood.</li>
      </Takeaways>
      <Section>
        <H2 id="finder">Lawn Mushroom Finder</H2>
        <LawnFinder rows={d.rows.map((r) => ({ l: r.l, n: r.n, c: r.c, s: r.s, z: r.z, u: r.u, r: r.r, k: r.k, m: r.m, g: r.g, img: r.img ? photo(r.id) : null }))} />
        <P>Small brown lawn mushrooms are the hardest group to name. The North American Mycological Association says that dogs seek out fiber caps (Inocybe) and death caps, perhaps because of a fishy smell. Fiber caps are small, brown and full of muscarine, so treat every little brown mushroom near a tree as a danger to a dog.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="risk">Dog Risk for All {d.rows.length} Species</H2>
        <Table head={['Mushroom', 'Underside', 'Peak month', 'US records', 'Dog risk']}>
          {[...by('emergency'), ...by('vet'), ...by('watch')].map((r) => (<Row key={r.l} mark={r.r === 'emergency'}><td className={td}><span style={strong}>{r.g ? <A href={r.g}>{r.n}</A> : r.n}</span><span className="block text-xs italic">{r.l}</span></td><td className={td}>{r.u.charAt(0).toUpperCase() + r.u.slice(1)}</td><td className={td}>{best(r.m)}</td><td className={td}>{num(r.t)}</td><td className={td}><span style={{ color: CELL[r.r][1], fontWeight: 700 }}>{CELL[r.r][0]}</span></td></Row>))}
        </Table>
        <P>No known toxin does not mean fine to eat. Any mushroom can upset a dog, and look-alikes grow side by side. Read more in <A href="/dog-ate-mushroom">what to do when a dog eats a mushroom</A>.</P>
        <div className="not-prose"><IdentifyBanner /></div>
      </Section>
      <Section>
        <H2 id="why">Why Are They in Your Lawn?</H2>
        <Bullets>
          <li><B>Buried wood.</B> An old stump, dead roots or lumber from the builders can feed mushrooms for years.</li>
          <li><B>Thatch.</B> Illinois Extension advises removing thatch once it is thicker than half an inch.</li>
          <li><B>Water.</B> Poor drainage, shade and daily watering keep the soil wet enough to fruit.</li>
          <li><B>Mulch.</B> Wood chips bring their own set: bird&apos;s nests, wine caps, stinkhorns and chip cherries.</li>
          <li><B>Trees.</B> Fly agarics and death caps live on tree roots, so they come back under the same pine or oak.</li>
        </Bullets>
        <P>A circle or arc of mushrooms has its own cause. See the <To slug="/fairy-ring">fairy ring page</To> for that.</P>
      </Section>
      <Section>
        <H2 id="remove">How to Clear Them</H2>
        <P>Put on gloves and pull or rake the mushrooms before the caps open. Bag them for the trash when pets can reach the compost pile. Repeat every morning in wet weather, since many species finish in one day.</P>
        <P>Then fix the cause: water deeply but less often, aerate, and dig out wood. The University of California notes that the fungi fade once their food has broken down. Our guide on <A href="/how-to-get-rid-of-mushrooms-in-grass">getting rid of mushrooms in grass</A> has the steps.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Species:</B> we chose {d.rows.length} mushrooms of grass, mulch and yard trees and noted color, shape and size by hand from reference descriptions.</li>
          <li><B>Records and months:</B> {num(total)} research grade records on <A href="https://www.inaturalist.org/">iNaturalist</A>, United States, read on {longDate(d.fetched)}. They cover the species everywhere, not only in lawns.</li>
          <li><B>Dog risk:</B> our three steps, based on the toxins listed by the <A href={NAMA}>North American Mycological Association</A> and the <A href="https://ask.ifas.ufl.edu/publication/PP324">University of Florida</A>. A vet has not reviewed this table.</li>
          <li><B>Lawn care:</B> <A href={UC}>University of California</A> and <A href="https://extension.illinois.edu/lawns/managing-fairy-rings-and-mushrooms">Illinois Extension</A>.</li>
        </Bullets>
        <PhotoCredits ids={d.rows.filter((r) => r.img).map((r) => r.id)} names={Object.fromEntries(d.rows.map((r) => [r.id, r.n]))} />
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={FAQ} /></Section>
    </ToolShell>
  )
}

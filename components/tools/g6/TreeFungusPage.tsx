import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import TreeFinder from '@/components/tools/g6/TreeFinder'
import PhotoCredits from '@/components/tools/g6/PhotoCredits'
import raw from '@/lib/data/g6-trees.json'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong } from '@/components/tools/ui'
import { photo } from '@/lib/state-mushrooms'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

type R = { l: string; n: string; s: string[]; c: string[]; p: string[]; e: string; k: string; id: string; img: boolean; t: [string, number][]; o: number; h: number; m: number[] | null; g?: string }
const d = raw as unknown as { fetched: string; rows: R[]; trees: [string, number][]; labels: number; specimens: number }
const num = (n: number) => n.toLocaleString('en-US')
const TREES = d.trees.filter(([, n]) => n >= 50).map(([t]) => t)
const topOn = (tree: string, k: number) => d.rows.map((r) => ({ r, n: r.t.find(([t]) => t === tree)?.[1] ?? 0 })).filter((x) => x.n).sort((a, b) => b.n - a.n).slice(0, k)
const loyal = d.rows.filter((r) => r.o >= 40 && r.t.length).map((r) => ({ r, p: Math.round((r.t[0][1] / r.o) * 100) })).sort((a, b) => b.p - a.p)
const urgent = d.rows.filter((r) => r.e === 'root')
const UC = 'https://ipm.ucanr.edu/home-and-landscape/wood-decay-fungi-in-landscape-trees/'
const DESC = `Identify tree fungus by tree, shape, color and place. ${d.rows.length} species, ranked with ${num(d.labels)} museum labels that name the host tree, plus what each one does to a living tree.`
const FAQ = [
  { q: 'Is fungus on a tree bad?', a: 'On a dead log or a dead branch it is normal and useful. On the trunk or at the base of a living tree it usually means wood inside is already rotting. The University of California says such growths do not appear until many years after decay began.' },
  { q: 'Can I save a tree with fungus on it?', a: 'No spray or paint removes the fungus from inside the wood. Many trees live for years with some decay. Water in dry spells, keep mowers and string trimmers off the bark, and have an arborist check how much sound wood is left.' },
  { q: 'Should I knock the fungus off the tree?', a: 'It does no harm, and it does not help the tree either, because the fungus lives in the wood. Take photos first, since an arborist can learn a lot from the growth. Palms are an exception: Florida experts advise removing conks to cut down on spores.' },
  { q: 'What is the white fungus on my tree?', a: 'It depends on the shape. Common white ones are birch polypore on birch, split gill on branches, milk white toothed polypore as a crust, and oyster mushrooms with gills. Choose white in the finder and add the tree.' },
  { q: 'Can tree fungus spread to other trees?', a: 'Most spreads by spores in the air that land on wounds, so healthy bark is good protection. Honey mushrooms also spread through soil from root to root.' },
  { q: 'When should I worry that the tree will fall?', a: 'Worry when growths sit at the base or on roots, when the tree leans more than before, when soil lifts on one side, or when large dead limbs hang over a house or path. Keep people away and call a certified arborist.' },
]
export const treeFungusMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function TreeFungusPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: d.fetched, crumb: 'Tree Fungus', faq: FAQ, dataset: { name: 'Tree fungi of the United States by host tree', description: DESC, variables: ['Host tree on the specimen label', 'Shape', 'Color', 'Effect on a living tree'], keywords: ['tree fungus', 'tree fungus identification', 'fungus on tree trunk'], creditTo: 'https://www.gbif.org/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Tree Fungus" badges={['Fungus Finder', `${d.rows.length} species`]} updated={shortDate(d.fetched)} schema={schema}>
      <P><B>Name the tree first, then look at the shape.</B> Many tree fungi live on one kind of tree, so the host cuts the list faster than color does. The finder below ranks {d.rows.length} species by how often museum specimens were collected on your tree.</P>
      <Takeaways>
        <li><B>Most loyal:</B> {loyal.slice(0, 4).map(({ r, p }) => `${r.n.toLowerCase()} on ${r.t[0][0].toLowerCase()} (${p}%)`).join(', ')}.</li>
        <li><B>Take seriously:</B> any growth at the base of a living tree. {urgent.length} species here rot the roots or the base.</li>
        <li><B>Usually harmless:</B> turkey tail, jelly and crusts on dead logs and fallen branches.</li>
        <li><B>No cure:</B> once a growth shows, the fungus is already deep in the wood.</li>
      </Takeaways>
      <Section>
        <H2 id="finder">Tree Fungus Finder</H2>
        <TreeFinder trees={TREES} rows={d.rows.map((r) => ({ l: r.l, n: r.n, s: r.s, c: r.c, p: r.p, e: r.e, k: r.k, t: r.t, o: r.o, g: r.g, img: r.img ? photo(r.id) : null }))} />
        <P>No growth on this list is proof that a tree must come down, and no match here is a reason to eat it.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="by-tree">Most Collected Fungi on Each Tree</H2>
        <P>These counts come from specimen labels, not from guesses. They lean toward species that scientists like to collect.</P>
        <Table head={['Tree', 'Collected most often', 'At the base, watch for']}>
          {TREES.slice(0, 16).map((t) => { const base = topOn(t, 60).filter((x) => x.r.e === 'root').slice(0, 2); return (<Row key={t}><td className={td}><span style={strong}>{t}</span></td><td className={td}>{topOn(t, 4).map((x) => `${x.r.n} (${x.n})`).join(', ')}</td><td className={td}>{base.length ? base.map((x) => `${x.r.n} (${x.n})`).join(', ') : 'None of our species'}</td></Row>) })}
        </Table>
        <P>Full guides: <A href="/oak-tree-fungus-identification">oak</A>, <A href="/maple-tree-fungus-identification">maple</A>, <A href="/pine-tree-fungus-identification">pine</A> and <A href="/palm-tree-fungus-identification">palm</A>.</P>
        <div className="not-prose"><IdentifyBanner /></div>
      </Section>
      <Section>
        <H2 id="loyal">Fungi That Give Away the Tree</H2>
        <P>If you cannot name the tree in winter, the fungus may do it for you. The share shows how many tree labels name the top host.</P>
        <Table head={['Fungus', 'Main tree', 'Share of labels']}>
          {loyal.slice(0, 14).map(({ r, p }) => (<Row key={r.l}><td className={td}><span style={strong}>{r.n}</span><span className="block text-xs italic">{r.l}</span></td><td className={td}>{r.t[0][0]}</td><td className={td}>{p}% of {num(r.o)}</td></Row>))}
        </Table>
      </Section>
      <Section>
        <H2 id="danger">Which Tree Fungi Are a Warning?</H2>
        <P>Location matters more than size. Growths at the base point to decay in the roots, and that is where trees fail. Growths along the trunk point to a rotten core.</P>
        <Table head={['Fungus', 'Main trees', 'What you see']}>
          {urgent.map((r) => (<Row key={r.l} mark={r.l === 'Kretzschmaria deusta' || r.l === 'Ganoderma zonatum'}><td className={td}><span style={strong}>{r.g ? <A href={r.g}>{r.n}</A> : r.n}</span></td><td className={td}>{r.t.slice(0, 3).map(([t]) => t).join(', ')}</td><td className={td}>{r.k}</td></Row>))}
        </Table>
        <P>Brittle cinder deserves special care. The wood breaks like ceramic, and Bartlett Tree Research Laboratories reports that trees can keep a healthy crown for many years while the base decays. For palms, the University of Florida says there is no cure for Ganoderma butt rot, and the lower 4 to 5 feet of the trunk are affected.</P>
      </Section>
      <Section>
        <H2 id="do">What to Do Next</H2>
        <Bullets>
          <li><B>Photograph it</B> from above, below and from a few steps back, with the whole tree in view.</li>
          <li><B>Check the target.</B> A rotten tree in the woods is habitat. The same tree beside a bedroom is a risk.</li>
          <li><B>Look for more signs:</B> cracks, loose bark, dead limbs, mushrooms on the roots, lifted soil.</li>
          <li><B>Call an ISA Certified Arborist</B> with the Tree Risk Assessment Qualification when people or buildings are in reach.</li>
          <li><B>Skip wound paint.</B> Penn State Extension says sealants do not help living trees.</li>
        </Bullets>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Host trees:</B> labels of US specimens in the <A href="https://www.gbif.org/">Global Biodiversity Information Facility</A>, read on {longDate(d.fetched)}. We searched the text for tree names and used the {num(d.labels)} labels that name exactly one kind of tree.</li>
          <li><B>Old names:</B> several species were split in recent years. Labels still use the older, wider names, so chicken of the woods, lion&apos;s mane, reishi and beefsteak polypore include close relatives.</li>
          <li><B>Shape, color and effect:</B> our own mapping. General advice on decay follows the <A href={UC}>University of California</A>, <A href="https://extension.psu.edu/understanding-the-spread-of-decay-in-trees">Penn State Extension</A>, <A href="https://ask.ifas.ufl.edu/publication/PP100">University of Florida IFAS</A> and <A href="https://www.bartlett.com/dynamic/pdf/technical-reports/Brittle%20Cinder%20Fungus.pdf">Bartlett Tree Research Laboratories</A>.</li>
          <li><B>Limits:</B> collectors do not sample trees evenly, and a finder cannot judge how strong a tree is.</li>
        </Bullets>
        <PhotoCredits ids={d.rows.filter((r) => r.img).map((r) => r.id)} names={Object.fromEntries(d.rows.map((r) => [r.id, r.n]))} />
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={FAQ} /></Section>
      <Section><H2 id="next">More Help With Tree Fungi</H2><P>See the <A href="/tree-mushroom-identification-chart">tree mushroom chart</A>, the guide to <A href="/bracket-fungus">bracket fungi</A> and the page on <A href="/white-tree-fungus">white tree fungus</A>.</P></Section>
    </ToolShell>
  )
}

import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import To from '@/components/tools/g5/To'
import LookIndex from '@/components/tools/g6/LookIndex'
import { lookData, num } from '@/components/tools/g6/look'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong } from '@/components/tools/ui'
import { TOOL_TITLES, liveToolTitle } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const PAGE: Record<string, string> = { chanterelle: '/false-chanterelle-vs-chanterelle', chicken: '/chicken-of-the-woods-look-alikes', hen: '/hen-of-the-woods-look-alikes', oyster: '/oyster-mushroom-look-alikes', honey: '/honey-mushroom-look-alikes', 'lions-mane': '/lions-mane-look-alikes', puffball: '/puffball-mushroom-look-alikes', matsutake: '/matsutake-look-alikes' }
// Detail pages added later (gems7). They join the index cards and the list of checker pages once they are live.
const LATER: Record<string, string> = { 'turkey-tail': '/turkey-tail-look-alikes', 'shaggy-mane': '/shaggy-mane-look-alikes', lobster: '/lobster-mushroom-look-alikes', 'king-bolete': '/king-bolete-look-alikes', pheasant: '/dryads-saddle-look-alikes', chaga: '/chaga-look-alikes' }
const hub = lookData.hub
const pairs = hub.flatMap((h) => { const t = [...h.top, ...(h.tox && !h.top.some((x) => x.l === h.tox!.l) ? [{ ...h.tox, e: 'Poisonous' }] : [])]; return t.filter((x) => x.e).map((x) => ({ h, x })) }).sort((a, b) => b.x.c - a.x.c).slice(0, 12)
const rate = [...hub].map((h) => ({ h, r: (h.top[0].c / h.obs) * 1000 })).sort((a, b) => b.r - a.r)
const of = (k: string) => hub.find((h) => h.k === k)!
const clean = hub.filter((h) => !h.tox && h.k !== 'morel') // the thimble morel, top name for morels, makes some people sick
const DESC = `Look up ${hub.length} edible and medicinal mushrooms and see the look-alikes people confuse them with most, counted from US iNaturalist records. Poisonous twins are marked.`
const TELL: Record<string, string> = {
  'Omphalotus illudens': 'Grows in tight clusters from wood and has true, sharp gills.',
  'Chlorophyllum molybdites': 'Gills turn gray green with age and the spore print is green.',
  'Scleroderma citrinum': 'Rough skin, and purple to black inside when cut.',
  'Galerina marginata': 'Rusty brown spore print and a thin ring on the stem.',
  'Agaricus xanthodermus': 'Base of the stem turns bright yellow when cut, with an ink like smell.',
  'Hygrophoropsis aurantiaca': 'Thin, crowded, forking gills and a soft, darker center.',
  'Amanita muscaria': 'White warts that wipe off, and rings of warts at the base.',
  'Turbinellus floccosus': 'A scaly, vase shaped cap with wrinkles outside.',
}
const FAQ = [
  { q: 'Which edible mushroom is confused with a poisonous one most often?', a: `In our count the top pair is ${pairs[0].h.name.toLowerCase()} and ${pairs[0].x.n.toLowerCase()}, with ${num(pairs[0].x.c)} shared US records. ${pairs[1].h.name} and ${pairs[1].x.n.toLowerCase()} come next with ${num(pairs[1].x.c)}.` },
  { q: 'Do all edible mushrooms have a poisonous look-alike?', a: `No. For ${clean.length} of the ${hub.length} mushrooms here, no poisonous species shows up among the names swapped most often. That is not a promise, since rare mix-ups and other regions can differ.` },
  { q: 'What is a mushroom look-alike?', a: 'Another species that shares the features people notice first, such as color, shape or the tree it grows on. The features that separate the two are usually on the underside, at the base or in the spore print.' },
  { q: 'Can an app tell look-alikes apart?', a: 'It can shorten the list, but it cannot smell, cut or take a spore print. Never eat a mushroom because an app named it.' },
]

export const lookHubMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function LookHubPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: lookData.fetched, crumb: 'Mushroom Look-Alikes', faq: FAQ, dataset: { name: 'Mushroom look-alike index, United States', description: DESC, variables: ['Records on which two names were used', 'Poisonous look-alike'], keywords: ['mushroom look alikes', 'poisonous mushroom look alikes', 'edible mushrooms and their look alikes'], creditTo: 'https://www.inaturalist.org/' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Look-Alikes" badges={['Look-Alike Index', `${hub.length} mushrooms`]} updated={shortDate(lookData.fetched)} schema={schema}>
      <P><B>Books list the look-alikes that could fool you. We counted the ones that do.</B> When people disagree about a photo on iNaturalist, both names stay on the record. We read those pairs for {hub.length} mushrooms that people pick for food or tea, US records only.</P>
      <Takeaways>
        {pairs.slice(0, 3).map(({ h, x }) => (<li key={h.k + x.l}><B>{h.name}:</B> confused with the {x.e.toLowerCase()} {x.n.toLowerCase()} on {num(x.c)} records.</li>))}
        <li><B>No poisonous twin near the top:</B> {clean.slice(0, 6).map((h) => h.name.toLowerCase()).join(', ')} and {clean.length - 6} more.</li>
      </Takeaways>
      <Section>
        <H2 id="index">Search the Look-Alike Index</H2>
        <LookIndex rows={hub.map((h) => { const p = PAGE[h.k] ?? LATER[h.k]; return { ...h, href: p && liveToolTitle(p) ? p : undefined } })} />
        <P>The number is how many US records carried both names. The list shows the top species from other groups, so close relatives of the same mushroom are left out.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="poison">The Poisonous Mix-Ups, Ranked</H2>
        <P>Learn these pairs first. Each one has a feature you can check in the field.</P>
        <Table head={['You think it is', 'It could be', 'Records', 'Check this']}>
          {pairs.map(({ h, x }) => (<Row key={h.k + x.l}><td className={td}><span style={strong}>{h.name}</span></td><td className={td}><span style={{ color: '#b42318', fontWeight: 700 }}>{x.n}</span><span className="block text-xs italic">{x.l}</span></td><td className={td}>{num(x.c)}</td><td className={td}>{TELL[x.l] ?? 'Compare the base, gills and spore print.'}</td></Row>))}
        </Table>
        <P>A high count does not mean a deadly pair. The wild enoki pair is lower on the list, yet deadly galerina can kill, while the green-spored parasol mostly causes violent vomiting.</P>
        <div className="not-prose"><IdentifyBanner /></div>
      </Section>
      <Section>
        <H2 id="rate">Which Mushrooms Get Confused Most for Their Size?</H2>
        <P>Turkey tail tops the raw numbers because everybody photographs it. Divide by the number of records and the picture changes.</P>
        <Table head={['Mushroom', 'Top look-alike', 'Mix-ups per 1,000 records']}>
          {rate.slice(0, 10).map(({ h, r }) => (<Row key={h.k}><td className={td}><span style={strong}>{h.name}</span></td><td className={td}>{h.top[0].n}</td><td className={td}>{r.toFixed(1)}</td></Row>))}
        </Table>
        <P>Morels score low, with {of('morel').top[0].c} mix-ups with the wrinkled thimble morel on {num(of('morel').obs)} records. That look-alike has made people sick after large meals. False morels did not make the top three at all, although they are poisonous.</P>
      </Section>
      <Section>
        <H2 id="steps">Five Checks That Split Most Pairs</H2>
        <Bullets>
          <li><B>Turn it over.</B> Gills, pores, teeth and folds never mix. That one look ends most arguments.</li>
          <li><B>Look at the base.</B> Dig it out. A sack or rings of warts point to an amanita.</li>
          <li><B>Cut it in half.</B> Puffballs are solid white, morels are hollow, and stains tell you more.</li>
          <li><B>Name the tree or ground.</B> Chanterelles come from soil. Jack-o&apos;-lanterns come from wood, even when it is buried.</li>
          <li><B>Take a print.</B> A <A href="/spore-print">spore print</A> costs one night and separates honey mushrooms from galerinas.</li>
        </Bullets>
        <P>Pages with a full checker: {[...Object.entries(PAGE), ...Object.entries(LATER).filter(([, p]) => liveToolTitle(p))].map(([k, p], i, a) => (<span key={k}>{i ? (i === a.length - 1 ? ' and ' : ', ') : ''}<To slug={p}>{of(k).name.toLowerCase()}</To></span>))}.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Mix-ups:</B> similar-species counts of <A href="https://www.inaturalist.org/">iNaturalist</A> for the United States, read on {longDate(lookData.fetched)}. The service returns the 24 names swapped most per species.</li>
          <li><B>Poisonous:</B> species named in the poisoning syndromes of the <A href="https://namyco.org/interests/toxicology/mushroom-poisoning-syndromes/">North American Mycological Association</A> and in the reference articles on Wikipedia.</li>
          <li><B>Limits:</B> a swap can be a wrong first guess, a computer suggestion or a later correction. Pairs that nobody noticed are not in the count.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={FAQ} /></Section>
      <Section><H2 id="next">If Someone Has Eaten the Wrong One</H2><P>Do not wait for symptoms, because the worst poisons take 6 hours or more to show. Call Poison Control at <a href="tel:+18002221222" className="font-semibold underline">1-800-222-1222</a>, keep a piece of the mushroom and read our <A href="/death-cap-mushroom-identification">death cap guide</A> for the signs.</P></Section>
    </ToolShell>
  )
}

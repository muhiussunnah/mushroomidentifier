import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import MfMulchPicker from '@/components/tools/g7/MfMulchPicker'
import { SRC, RANGE, VERSUS, type Group, type Mulch, type FreshRow } from '@/components/tools/g7/MfMulchData'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import data from '@/lib/data/g7-artillery.json'

/* Penn State field trials: spore masses counted on white targets behind plots of inoculated mulch. Built by tools/gems7_mf_artillery.py. */
const READ = data.read
const groups = data.groups as Group[]
const mulches = data.mulches as Mulch[]
const fresh = data.fresh.rows as FreshRow[]
const aged = data.aged.rows
const f = data.field
const num = (n: number, d = 0) => n.toLocaleString('en-US', { maximumFractionDigits: d })
const grp = (k: string) => groups.find((g) => g.k === k) as Group
const pile = grp('pile'), bark = grp('bark'), sms = grp('sms'), cypress = grp('cypress'), five = grp('five'), cedar = grp('cedar')
const worst = groups[groups.length - 1]
const pineBark = mulches.filter((m) => m.label.startsWith('White pine bark')).map((m) => m.total).sort((a, b) => a - b)
const oakFlakes = mulches.find((m) => m.paper.startsWith('White oak bark')) as Mulch
const cutAt = (pct: number) => (fresh.find((r) => r.pct === pct) as FreshRow).cut
const agedCut = { blend: Math.round((1 - aged[1].gleba / aged[0].gleba) * 100), full: Math.round((1 - aged[2].gleba / aged[0].gleba) * 100) }
const perSqFt = pile.max / f.targetSqFt
const DESC = `Artillery fungus in mulch: Penn State counted spore masses on ${mulches.length} mulches. See which stayed lowest, how 40% mushroom compost cut them ${cutAt(40)}%, and how to clean spots.`

const faq: Faq[] = [
  { q: 'What is artillery fungus?', a: 'Artillery fungus is the common name for Sphaerobolus, a wood-decay fungus that lives in damp landscape mulch. Its cups are about 1/10 inch wide. Each one fires a sticky, dark spore mass toward light, and the spots end up on siding, windows and cars.' },
  { q: 'What mulch does not get artillery fungus?', a: `No wood or bark mulch stayed clean in the Penn State trial. The lowest counts after about 4 years were on hard pieces of pure pine bark (${pineBark[0]} to ${pineBark[pineBark.length - 1]} spore masses), 100% spent mushroom compost (${sms.mean}) and cypress (${cypress.mean}). Shredded wood and bark from yard piles had ${pile.min} to ${pile.max}. Stone or gravel does not support the fungus.` },
  { q: 'Does mushroom compost stop artillery fungus?', a: `It cut it sharply in two Penn State field trials. Mulch blended with 40% fresh mushroom compost by volume had ${cutAt(40)}% fewer spore masses than plain mulch, and a 20% blend had ${cutAt(20)}% fewer. The researchers link the effect to microbes in the compost that compete with the fungus.` },
  { q: 'How do I remove artillery fungus from my car?', a: 'Wash the spots off with a strong spray of water or a wet cloth before they dry, which is the advice of the Connecticut Agricultural Experiment Station. Once dry they must be scraped, and the station has seen pitting on cars afterward. None of the extension sources we read gives a tested method for car paint, so ask a body shop before you use a blade or a compound.' },
  { q: 'Is artillery fungus harmful to people, pets or plants?', a: 'The Connecticut Agricultural Experiment Station says it is a decay organism and is not considered a pathogen of plants, animals or humans. The damage is to surfaces: the spore masses glue themselves on and can leave a brown stain.' },
  { q: 'Is there a fungicide for artillery fungus?', a: 'University of Maine Extension says no fungicide is registered for it, and the Connecticut station says chemicals have not been found effective. Penn State screened fungicides on lab plates in 2005 and 2009 and said the results still needed field tests.' },
  { q: 'Will the spots come back after I replace the mulch?', a: 'They can. The Penn State authors found that every wood and bark mulch supported the fungus within 3 to 4 years, and the Connecticut station reports spore masses that were still alive after 12 years. Scraped-off spots that fall into new mulch can start it again.' },
]

export const artilleryFungusMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function ArtilleryFungusPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({
    slug, title, description: DESC, modified: READ, crumb: 'Artillery Fungus', faq,
    dataset: { name: 'Artillery fungus spore masses on 27 landscape mulches and on mushroom compost blends', description: `Counts of Sphaerobolus spore masses on white targets behind ${f.plots} field plots of ${mulches.length} mulches, and the reduction measured with 10 to 100% mushroom compost, from Penn State field trials.`, variables: ['Mulch type', 'Spore masses on the target after about 4 years', 'Mean per mulch group', 'Percent fewer spore masses by compost share'], keywords: ['artillery fungus', 'artillery fungus in mulch', 'Sphaerobolus', 'mushroom compost mulch'], creditTo: f.doi },
  })
  const app = { '@type': 'WebApplication', name: 'Mulch picker and mushroom compost blend calculator', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } }
  ;(schema['@graph'] as object[]).push(app)
  return (
    <ToolShell slug={slug} h1={title} crumb="Artillery Fungus" badges={['Mulch Data', `${mulches.length} mulches`]} updated={shortDate(READ)} schema={schema}>
      <P><B>Artillery fungus (Sphaerobolus) is a wood-decay fungus in landscape mulch that shoots sticky, dark spore masses about 2 mm wide at light-colored siding and cars more than 20 feet away.</B> Penn State researchers seeded {mulches.length} mulches with it and counted the spots on white walls for about 4 years. Shredded wood and bark from large yard piles collected {pile.min} to {pile.max} spots. Pure white pine bark collected {pineBark[0]} to {pineBark[pineBark.length - 1]}. A later trial found {cutAt(40)}% fewer spots on mulch blended with 40% mushroom compost.</P>
      <MfMulchPicker groups={groups} fresh={fresh} agedCut={agedCut} target={f.targetSqFt} />
      <Takeaways>
        <li><B>Worst mulch:</B> shredded wood and bark mix from yard piles, {num(pile.mean)} spore masses on average. That is {num(pile.mean / sms.mean, 1)} times the count on mushroom compost.</li>
        <li><B>Lowest wood-based mulch:</B> pure bark, {num(bark.mean)} on average. Hard white pine bark had {pineBark[0]} to {pineBark[pineBark.length - 1]}, cypress {cypress.mean}.</li>
        <li><B>Mushroom compost blend:</B> {cutAt(10)}% fewer spore masses at 10%, {cutAt(20)}% at 20% and {cutAt(40)}% at 40% by volume.</li>
        <li><B>Range:</B> over 20 feet sideways and more than 6 feet up, says the Connecticut Agricultural Experiment Station.</li>
        <li><B>Cleaning:</B> hose or wipe the spots off before they dry. Scrape dry ones over a tarp, because they can stay alive for more than 10 years.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="mulch">Which Mulch Gets the Least Artillery Fungus?</H2>
        <P><B>Hard, dry pieces of pure bark, cypress and spent mushroom compost had the fewest spore masses, and finely shredded wood and bark from large piles had the most.</B> The table groups the {mulches.length} mulches the way the <A href={f.doi}>2004 Penn State paper</A> does. Each count is the number of spore masses stuck to about {f.targetSqFt} sq ft of white wall behind three plots, about 4 years after the plots were seeded. Only the yard pile mixes differed from the rest by the paper&apos;s own statistical test.</P>
        <Table head={['Mulch group', 'Mulches', 'Spore masses, mean', 'Range', 'Against the worst']}>
          {groups.map((g) => (
            <Row key={g.k} mark={g.k === 'sms'}>
              <td className={td} style={{ ...strong, minWidth: 170 }}>{g.name}</td>
              <td className={td}>{g.n}</td>
              <td className={td} style={strong}>{num(g.mean, 1)}</td>
              <td className={td}>{g.n > 1 ? `${g.min} to ${g.max}` : 'One mulch'}</td>
              <td className={td} style={{ minWidth: 120 }}><span aria-hidden="true" style={{ display: 'inline-block', height: 10, width: `${Math.max(2, (g.mean / worst.mean) * 60)}%`, background: 'var(--accent)', borderRadius: 4, marginRight: 6 }} />{num((g.mean / worst.mean) * 100)}%</td>
            </Row>
          ))}
        </Table>
        <P>The worst mulches reached about {num(perSqFt)} spore masses per square foot of wall. The authors put the difference down to water. Shredded wood holds moisture, and hard bark nuggets shed it. That is also why soft white oak bark flakes, which stayed wet, had {oakFlakes.total} while hard pine bark had {pineBark[0]}. Mulch with 5% sewage or yard compost ({five.min} and {five.max}) did worse than plain chips, and the paper says to avoid such blends. Cedar ({cedar.mean}) did worse than cypress ({cypress.mean}).</P>
        <details className="rounded-2xl mb-4 p-3" style={{ border: '1px solid var(--border)' }}>
          <summary className="font-semibold cursor-pointer py-2" style={{ color: 'var(--accent)' }}>All {mulches.length} mulches, lowest count first</summary>
          <div className="mt-3">
            <Table head={['Mulch', `First count, ${f.dates[0]}`, `Final count, ${f.dates[4]}`, 'Note']}>
              {mulches.map((m) => (
                <Row key={m.paper} mark={m.top}>
                  <td className={td} style={{ ...strong, minWidth: 180 }}>{m.label}</td>
                  <td className={td}>{m.counts[0]}</td>
                  <td className={td} style={strong}>{m.total}</td>
                  <td className={td}>{m.top ? 'Differs from all others (P < 0.05)' : m.note}</td>
                </Row>
              ))}
            </Table>
          </div>
        </details>
        <P>Not sure the growth in your bed is artillery fungus at all? See our guide to <A href="/mushrooms-growing-in-mulch">mushrooms growing in mulch</A>, or upload a photo to the <A href="/">free mushroom identifier</A>.</P>
      </Section>
      <Section>
        <H2 id="compost">How Much Mushroom Compost Stops Artillery Fungus?</H2>
        <P><B>Forty percent by volume is the figure Penn State reports: {cutAt(40)}% fewer spore masses with fresh compost, and suppression with aged compost at 40% or more.</B> Smaller shares still helped. The numbers below come from the abstract of the <A href={data.fresh.doi}>2011 paper by Davis and Fidanza</A>, a {data.fresh.years}-year field study, and from the full text of the <A href={data.aged.doi}>2005 paper by Davis, Kuhns and Harpster</A>. The 2005 authors warn that their counts varied so much from plot to plot that detailed statistics were not possible, so read the smaller blends as a direction, not a guarantee.</P>
        <Table head={['Mushroom compost in the mulch', 'Fresh compost, 2011 paper', 'Aged compost, 2005 paper']}>
          <Row><td className={td} style={strong}>None</td><td className={td}>Baseline</td><td className={td}>{aged[0].gleba} spore masses per plot</td></Row>
          <Row><td className={td} style={strong}>10%</td><td className={td}>{cutAt(10)}% fewer</td><td className={td} rowSpan={3}>{aged[1].gleba} per plot for the three blends together, {agedCut.blend}% fewer</td></Row>
          <Row><td className={td} style={strong}>20%</td><td className={td}>{cutAt(20)}% fewer</td></Row>
          <Row mark><td className={td} style={strong}>40%</td><td className={td} style={strong}>{cutAt(40)}% fewer</td></Row>
          <Row><td className={td} style={strong}>100%</td><td className={td}>{cutAt(100)}% fewer</td><td className={td}>{aged[2].gleba} per plot, {agedCut.full}% fewer</td></Row>
        </Table>
        <P>In the 2005 trial the blends were made with {data.aged.base}, composted outdoors for about 5 months and left in place a further 12 months before the fungus was added. Counts ran for {data.aged.months} months on {data.aged.plots} plots. The authors warned that the results varied a lot from plot to plot, so they would not name one exact percentage. They think microbes in the compost crowd the fungus out.</P>
        <P>To work out bags or cubic yards for a whole yard, use the <To slug="/mushroom-compost">mushroom compost calculator</To>. Bulk sellers are listed in <To slug="/mushroom-compost-near-me">mushroom compost near me</To>.</P>
      </Section>
      <Section>
        <H2 id="range">How Far and How High Does Artillery Fungus Shoot?</H2>
        <P><B>About 20 feet sideways is the figure most sources give, and the height figures run from 6 to 14 feet.</B> The sources do not agree exactly, so here is each one.</P>
        <Table head={['Source', 'Distance', 'Height', 'Detail']}>
          {RANGE.map((r) => (<Row key={r.who}><td className={td} style={{ minWidth: 170 }}><A href={r.url}>{r.who}</A></td><td className={td} style={strong}>{r.far}</td><td className={td}>{r.high}</td><td className={td} style={{ minWidth: 160 }}>{r.note}</td></Row>))}
        </Table>
        <P>The cup aims at light, which is why white siding, windows and pale cars take the hits. The Connecticut sheet says fruiting bodies form at 50 to 68°F and keep firing for 2 to 3 weeks. University of Maine Extension says none form above 77°F. In the Northeast that means the cool, wet weeks of spring and fall, and the Penn State authors note that a dry summer can limit the fungus to two short bursts a year.</P>
      </Section>
      <Section>
        <H2 id="remove">How Do You Remove Artillery Fungus From Siding and Cars?</H2>
        <P><B>Get the spots off while they are still wet, because dried ones have to be scraped and can leave a brown stain.</B> This is what the extension and station sources say.</P>
        <Bullets>
          <li><B>Fresh spots:</B> a stiff spray from a hose, or a wet cloth or stiff brush (<A href={SRC.caes}>Connecticut Agricultural Experiment Station</A>). Soap, water and a scrub brush before the material dries (<A href={SRC.udel}>University of Delaware Extension</A>).</li>
          <li><B>Dried spots on siding:</B> scrub and scrape them off by hand. The Connecticut sheet warns that the scraping itself can damage the surface.</li>
          <li><B>Glass:</B> a razor blade lifts them easily, says the same sheet.</li>
          <li><B>Power washing:</B> mixed results. It worked better on new vinyl siding than on old vinyl, aluminum or older painted wood.</li>
          <li><B>Cars:</B> the Connecticut sheet notes pitting after removal, mostly on cars, and <A href={SRC.ark}>University of Arkansas Extension</A> says the spots can stain light-colored cars for good. No source we read gives a tested method for paint.</li>
          <li><B>Bleach:</B> a <A href={SRC.purdue}>1997 Purdue release</A> says diluted bleach may help on buildings but can harm the paint and nearby plants. Test a hidden patch first.</li>
          <li><B>Catch what you scrape:</B> put a tarp under the wall. The spore masses stay alive for more than 10 years and can seed the mulch again. The Penn State paper calls scraping them onto the mulch a common mistake.</li>
        </Bullets>
        <P>Stains that remain usually fade with time, according to the Connecticut sheet.</P>
      </Section>
      <Section>
        <H2 id="birds-nest">Is It Artillery Fungus or Bird&apos;s Nest Fungus?</H2>
        <P><B>Bird&apos;s nest fungus is the larger one: quarter-inch cups with several &quot;eggs&quot; that rain splashes 3 feet or more. Artillery fungus is a 1/10 inch cup that fires one spore mass more than 15 feet.</B> Both live in the same wood mulch and both can stick to walls.</P>
        <Table head={['', 'Artillery fungus', 'Bird\'s nest fungus', 'Source']}>
          {VERSUS.map((v) => (<Row key={v.what}><td className={td} style={strong}>{v.what}</td><td className={td} style={{ minWidth: 150 }}>{v.art}</td><td className={td} style={{ minWidth: 150 }}>{v.nest}</td><td className={td}><A href={v.url}>{v.who}</A></td></Row>))}
        </Table>
        <P><A href={SRC.ufl}>UF/IFAS</A> says bird&apos;s nest fungi are not known to harm plants, animals or people. Yellow or orange blobs on the same mulch are something else again: see <A href="/dog-vomit-slime-mold">dog vomit slime mold</A>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Mulch trial:</B> {f.cite} (<A href={f.doi}>journal page</A>, <A href={f.copy}>archived copy we read</A>). {f.plots} plots in Pennsylvania, seeded in 1998, last count on June 26, 2002. Read on {longDate(READ)}.</li>
          <li><B>Compost blends:</B> {data.aged.cite} (<A href={data.aged.doi}>journal page</A>, <A href={data.aged.copy}>archived copy</A>) and {data.fresh.cite} (<A href={data.fresh.doi}>abstract</A>). We could open only the abstract of the 2011 paper, so its plot counts are not shown.</li>
          <li><B>Earlier Penn State trial:</B> <A href={SRC.early}>Brantley, Davis and Kuhns 2001</A> tested 25 mulches and named large pine bark nuggets, Atlantic white cedar and cypress as the poorest hosts.</li>
          <li><B>Fact sheets:</B> <A href={SRC.caes}>Connecticut Agricultural Experiment Station</A> (April 2008), <A href={SRC.udel}>University of Delaware</A> (2019, reviewed March 2025), <A href={SRC.maine}>University of Maine</A>, <A href={SRC.ark}>University of Arkansas</A> and <A href={SRC.ufl}>UF/IFAS</A>.</li>
          <li><B>Limits:</B> one site, one strain of the fungus, three plots per mulch. Apart from the three yard pile mixes, the differences between mulches were not statistically significant. Group means are our own averages of the paper&apos;s counts. Penn State Extension&apos;s own pages refused our request, so they are not quoted.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>Next step:</B> if the bed is within 20 feet of light siding or a driveway, swap the strip nearest the wall for stone, and cover the rest with large bark nuggets or a mushroom compost blend before the cool, wet weeks of spring and fall.</P>
    </ToolShell>
  )
}

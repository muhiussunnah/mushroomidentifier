import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import GhLeatherTracker from './GhLeatherTracker'
import To from '@/components/tools/g5/To'
import { LE, KIND, mpa, day, type Test } from './GhLeatherData'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const CHECKED = LE.read
const C = LE.companies
const [leather, pu, muskin, mylea, gill, mat, liquid, blend, claim] = LE.tests
const co = (k: string) => C.find((c) => c.k === k) ?? C[0]
const n = (k: string) => C.filter((c) => c.status === k).length
const best = [mylea, gill, mat, liquid]
const lo = Math.round(Math.min(...best.map((t) => t.hi)))
const hi = Math.round(Math.max(...best.map((t) => t.hi)))
const newest = C.filter((c) => !c.last.site).reduce((a, b) => (b.last.date > a.last.date ? b : a))
const spread = Math.round(LE.carbon.mylea / LE.carbon.reishi)
const S = LE.src
const bolt = co('bolt'); const myco = co('mycoworks'); const mycl = co('mycl'); const hydefy = co('hydefy'); const sqim = co('sqim'); const eco = co('ecovative')
const DESC = `Mushroom leather tracker: ${C.length} makers with status and dated news, plus lab numbers. Mycelium sheets tested at ${lo} to ${hi} MPa, cow leather at ${leather.hi} MPa.`

const faq: Faq[] = [
  { q: 'What is mushroom leather?', a: `It is a leather-like sheet made from fungus. Most of it is mycelium, the thread-like body of a fungus, grown as a mat in ${LE.facts.growLo} to ${LE.facts.matDays} days and then softened, tanned or cross-linked, pressed and often coated. A few materials, such as Muskin, are cut from the fruiting body of a bracket fungus instead.` },
  { q: 'Is mushroom leather real leather?', a: 'No. Leather is tanned animal hide, and this material contains no hide. It is built from the chitin and other sugars of fungal cell walls, not from collagen. Several makers send their mycelium sheets to ordinary leather tanneries to be finished, which is why the result can look and feel close.' },
  { q: 'How strong is mushroom leather?', a: `Weaker than cowhide in the tests we found. A German leather institute measured ${leather.hi} MPa of tensile strength for shoe leather and ${pu.hi} MPa for polyurethane synthetic leather. The better published mycelium sheets reached ${lo} to ${hi} MPa, and a lab mat tore at ${mat.tear}, against ${leather.tear} for the leather.` },
  { q: 'Is mushroom leather plastic free?', a: `Some is and some is not. A 2021 review noted that Mylo was petroleum free but not plastic free, while Forager hides were labelled 100% plastic free. A 2026 review says mycelium is quite often mixed with petroleum-based compounds to make it stronger. Ask the seller what the backing and the coating are.` },
  { q: 'Can I buy mushroom leather?', a: `Only in small runs. Of the ${C.length} makers we track, ${n('selling')} had a product on sale or in a collection at the last report we could open: ${C.filter((c) => c.status === 'selling').map((c) => c.co.replace(/ \(.*\)/, '')).join(', ')}. You will not find it in ordinary shoe or furniture stores.` },
  { q: 'Who makes mushroom leather?', a: `The names that come up most are ${C.map((c) => c.co.replace(/ \(.*\)/, '')).join(', ')}. Their materials are sold as ${C.filter((c) => !/no trade name/.test(c.material)).map((c) => c.material.split(/[,(]/)[0].trim()).join(', ')}.` },
  { q: 'Why did some mushroom leather companies stop?', a: `Money and cost. Bolt Threads paused Mylo in July 2023 after it could not raise the funds to scale up. MycoWorks closed its South Carolina plant in late 2025, and its chief executive wrote that the plant proved too expensive. The company was sold in February 2026 and now tans mycelium grown by others.` },
]

/** Flat bars: solid to the low value, lighter to the high value, on the scale of the cow leather sample. */
function Bars({ rows }: { rows: Test[] }) {
  const max = leather.hi
  return (
    <div className="rounded-2xl p-4 mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }} role="img" aria-label={`Tensile strength in megapascals: ${rows.map((t) => `${t.n.split(',')[0]} ${mpa(t)}`).join('; ')}`}>
      <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: 'var(--text-faint)' }}>Tensile strength, MPa. Higher is stronger</p>
      <div className="space-y-3">
        {rows.map((t) => (
          <div key={t.n} className="text-sm">
            <div className="flex justify-between gap-3 mb-1"><span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{t.n.split(',')[0]} <span className="text-xs font-normal" style={{ color: 'var(--text-faint)' }}>{KIND[t.kind]}</span></span><span className="shrink-0" style={{ color: 'var(--text-muted)' }}>{mpa(t)}</span></div>
            <div className="relative rounded" style={{ height: 14, background: 'var(--bg-secondary)' }}>
              <span className="absolute left-0 top-0 rounded" style={{ height: 14, width: `${Math.max(1, (t.hi / max) * 100)}%`, background: 'var(--accent)', opacity: 0.4 }} />
              <span className="absolute left-0 top-0 rounded" style={{ height: 14, width: `${Math.max(1, (t.lo / max) * 100)}%`, background: 'var(--accent)' }} />
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs mt-3" style={{ color: 'var(--text-faint)' }}>The lighter part of a bar is the range between the weakest and strongest sample in that source. The labs used different test standards, so read this as a rough picture.</p>
    </div>
  )
}

export const mushroomLeatherMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function MushroomLeatherPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Mushroom Leather', faq, dataset: { name: 'Mushroom leather makers and measured material properties', description: `Status of ${C.length} makers of mycelium and fungal leather-like materials with the date of the last report, and tensile strength, tear strength and thickness of ${LE.tests.length} materials from published tests.`, variables: ['Company', 'Material', 'Status', 'Date of last report', 'Tensile strength', 'Tear strength', 'Thickness'], keywords: ['mushroom leather', 'mycelium leather', 'mushroom leather companies', 'mycelium leather tensile strength'] } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Mushroom leather company tracker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Leather" badges={['Company Tracker', `${LE.tests.length} materials with lab numbers`]} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>Mushroom leather is a sheet of fungal mycelium that is grown as a mat, then softened, tanned, pressed and finished to look and feel like leather.</B> It is real, but it is still a small-run material: of the {C.length} makers we track, {n('selling')} had a product on sale or in a collection at their last report, {n('paused')} had paused and {n('restructured')} had closed its factory. Filter the tracker by status, then see how the material did in the lab.</P>
      <GhLeatherTracker />
      <Takeaways>
        <li><B>Strength:</B> shoe leather {leather.hi} MPa, polyurethane synthetic leather {pu.hi} MPa, the better mycelium sheets {lo} to {hi} MPa.</li>
        <li><B>Tearing is the weak point:</B> {mat.tear} for a lab-grown mat, against {leather.tear} for cow leather.</li>
        <li><B>Status:</B> {bolt.co} paused {bolt.material} in July 2023. {myco.co} closed its plant in late 2025 and was sold in February 2026.</li>
        <li><B>Plastic:</B> not always absent. The strongest lab figure, {blend.hi} MPa, came from mycelium blended with polyurethane.</li>
        <li><B>Carbon:</B> {LE.carbon.reishi} kg of CO2 equivalent per square meter in one study and {LE.carbon.mylea} kg in another. The process decides.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="strength">How Strong Is Mushroom Leather? The Lab Numbers</H2>
        <P><B>In the tests we could read, the better mycelium sheets reached {lo} to {hi} MPa of tensile strength, about {Math.round((lo / leather.hi) * 100)} to {Math.round((hi / leather.hi) * 100)}% of a full-grain shoe leather tested at {leather.hi} MPa.</B> Tensile strength is the pulling force a strip takes before it breaks, divided by its cross-section. One megapascal (MPa) equals one newton per square millimeter.</P>
        <Bars rows={LE.tests} />
        <Table head={['Material', 'Type', 'Tensile strength', 'Tear strength', 'Thickness', 'Who measured', 'Source']}>{LE.tests.map((t) => (
          <Row key={t.n} mark={t.kind === 'animal'}><td className={td} style={{ ...strong, minWidth: 190 }}>{t.n}</td><td className={td} style={{ minWidth: 110 }}>{KIND[t.kind]}</td><td className={td} style={{ ...strong, whiteSpace: 'nowrap' }}>{mpa(t)} MPa</td><td className={td}>{t.tear ?? 'Not given'}</td><td className={td} style={{ whiteSpace: 'nowrap' }}>{t.thick ?? 'Not given'}</td><td className={td} style={{ minWidth: 190 }}>{t.who}</td><td className={td} style={{ minWidth: 150 }}><A href={t.src[1]}>{t.src[0]}</A></td></Row>))}</Table>
        <P>Three things stand out. First, the only mushroom sample in the <A href={S.meyer[1]}>FILK comparison</A>, {muskin.n.split(',')[0]}, was far weaker than everything else at {muskin.hi} MPa, and it had no coating or backing. Second, leather is not one number: the <A href={S.derrico[1]}>Utrecht team</A> gives {LE.bench.leatherLo} to {LE.bench.leatherHi} MPa as the usual range, and the shoe standard ISO 20942 asks for more than {LE.bench.isoShoe} from chrome-tanned upper leather. Third, the strong sheets are stiff. The strongest sample in each of the three lab studies broke at {LE.facts.stretchLo} to {LE.facts.stretchHi}% stretch, where leather manages more than {LE.bench.leatherStretch}%.</P>
        <P>Bending is the other test. The shoe leather was still sound after 200,000 flex cycles and the polyurethane sample lasted {LE.bench.flexPu}. {muskin.n.split(',')[0]} showed damage by {LE.bench.flexMuskin}, short of the {LE.bench.flexSpec} the shoe standard asks for. It did breathe well: {LE.bench.vaporMuskin} mg of water vapor per square centimeter an hour, against {LE.bench.vaporLeather} for leather and {LE.bench.vaporPu} for the synthetic.</P>
      </Section>
      <Section>
        <H2 id="made">What Is Mushroom Leather Made Of?</H2>
        <P><B>Mycelium, the web of fine threads that is the body of a fungus.</B> Our page on <To slug="/mycelium">what mycelium is</To> covers how it grows. The threads are built mainly from chitin and other sugar chains, not from collagen, the protein that gives hide its strength.</P>
        <Bullets>
          <li><B>Which fungi:</B> a <A href={S.patent[1]}>review of {LE.patents.n} patents</A> counted {LE.patents.organisms} organisms. <A href="/ganoderma-lucidum-group">Reishi and its relatives</A> (Ganoderma) were named in {LE.patents.ganoderma} patents and the <A href="/trametes-versicolor-turkey-tail">turkey tail</A> genus (Trametes) in {LE.patents.trametes}. Fomes (tinder fungus), Fusarium, Pleurotus (oyster mushrooms) and Schizophyllum (split gill) follow with 3 patents each.</li>
          <li><B>How it grows:</B> on trays of sawdust and bran, or in tanks of sugar broth. A <A href={S.vandelook[1]}>2021 review</A> puts the growth phase at {LE.facts.growLo} to {LE.facts.growHi} days with an efficient setup. One lab took {LE.facts.matDays} days to grow a dense mat.</li>
          <li><B>What happens next:</B> a softener such as glycerol, a tanning or cross-linking step, pressing, and often a coating or a fabric backing.</li>
          <li><B>The other kind:</B> {muskin.n.split(',')[0]} is taken from the fruiting body of a <A href="/bracket-fungus">bracket fungus</A>, not grown as a mat.</li>
        </Bullets>
        <P>Two makers hold most of the patents: {eco.co.split(' (')[0]} with {LE.patents.ecovative[0]} granted and {LE.patents.ecovative[1]} pending, and {myco.co} with {LE.patents.mycoworks[0]} granted and {LE.patents.mycoworks[1]} pending, as counted in {LE.patents.when}.</P>
      </Section>
      <Section>
        <H2 id="plastic">Is Mushroom Leather Plastic Free?</H2>
        <P><B>Sometimes. It depends on the maker, and the label rarely tells you.</B> The published record is mixed:</P>
        <Bullets>
          <li><B>{bolt.material}:</B> a <A href={S.vandelook[1]}>2021 review</A> describes it as petroleum free but not plastic free.</li>
          <li><B>Forager hides:</B> the same review says they were labelled 100% plastic free. <A href={S.ecoBlog[1]}>{S.ecoBlog[0]}</A> says its sheets need no plastic backing or inner reinforcement.</li>
          <li><B>Reishi:</B> a <A href={S.williams[1]}>life cycle study</A> gives less than {LE.carbon.reishiPolymer}% polymer content. {LE.carbon.authorsMaker} of its {LE.carbon.authors} authors worked for the maker.</li>
          <li><B>{mylea.n.split(',')[0]}:</B> the maker&apos;s data sheet calls the tested version reinforced and coated, with a fabric layer bonded in. It does not say what the coating is.</li>
          <li><B>In general:</B> a <A href={S.review[1]}>2026 review</A> says mycelium is quite often mixed with petroleum-based, non-biodegradable compounds to improve its strength.</li>
        </Bullets>
        <P>The lab table shows why. The uncoated sample was the weakest, and the strongest number came from a polyurethane blend. Plant-named alternatives have the same issue: in the <A href={S.meyer[1]}>FILK study</A>, Desserto, Appleskin and Vegea all turned out to be textiles coated with polyurethane.</P>
      </Section>
      <Section>
        <H2 id="buy">Can You Buy Mushroom Leather Now?</H2>
        <P><B>Yes, but only in small runs and mostly through brands, not by the yard.</B> This is what the dated reports show:</P>
        <Bullets>
          <li><B>{hydefy.co.split(' (')[0]}:</B> its first product was a Stella McCartney handbag, reported on {day(hydefy.last.date)}.</li>
          <li><B>{mycl.co.split(' (')[0]}:</B> sells sheets to brands. It shipped about {LE.facts.myclSqFt.toLocaleString('en-US')} square feet a year by 2023, enough for roughly {LE.facts.myclShoes} pairs of shoes.</li>
          <li><B>{sqim.co.split(' (')[0]}:</B> said on {day(sqim.last.date)} that its material is in a luxury accessories collection, without naming the brand.</li>
          <li><B>{myco.co}:</B> opened an online shop for sheets on {day(myco.earlier[1].date)}, then closed its plant later that year. We could not confirm what it sells now.</li>
          <li><B>{eco.co.split(' (')[0]}:</B> still lists its hides as in development.</li>
        </Bullets>
        <P>The newest report in the tracker is dated {day(newest.last.date)}. Check the maker&apos;s own site before you plan a purchase.</P>
      </Section>
      <Section>
        <H2 id="carbon">Is Mushroom Leather Better for the Climate?</H2>
        <P><B>It can be, but the two published footprints differ about {spread}-fold.</B> A <A href={S.williams[1]}>life cycle study of Reishi</A> reports as little as {LE.carbon.reishi} kg of CO2 equivalent per square meter, which it puts at {LE.carbon.reishiShare}% of its cow leather benchmark. A <A href={S.review[1]}>2026 review</A> sets that beside {LE.carbon.mylea} kg per square meter for Mylea in an Indonesian study, and ties the high figure to energy-intensive processes that run on fossil fuels.</P>
        <P>Treat both as single studies of single factories. The low figure comes from a paper that {LE.carbon.authorsMaker} of {LE.carbon.authors} authors wrote as employees of the maker, and that maker has since stopped growing its own mycelium.</P>
      </Section>
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Tracker:</B> one or more dated reports per company, all opened {longDate(CHECKED)}: {C.map((c, i) => (<span key={c.k}>{i ? ', ' : ''}{c.last.src[1] ? <A href={c.last.src[1]}>{c.last.src[0]}</A> : c.last.src[0]} ({c.co.split(' (')[0]})</span>))}. Earlier reports are linked inside the tracker.</li>
          <li><B>Status is not a forecast.</B> It is what the last report we could open said on its date. Trade sites that refused our reader were left out, so a newer report may exist.</li>
          <li><B>Lab numbers:</B> <A href={S.meyer[1]}>{S.meyer[0]}</A> for leather, synthetic leather and Muskin. The other rows are linked in the table.</li>
          <li><B>Not comparable line by line:</B> the studies used different test standards, sample sizes and thicknesses. The {mylea.n.split(',')[0]} tear value is a force in newtons, not newtons per millimeter.</li>
          <li><B>Maker figures:</B> the {mylea.n.split(',')[0]} row is the maker&apos;s own data sheet, and the {claim.lo} to {claim.hi} MPa figure for {myco.co} is a company statement. No independent test of Reishi, Mylo or Forager was open to us.</li>
          <li><B>One row is second hand:</B> the polyurethane blend is quoted from the 2026 review, not from the original paper.</li>
          <li><B>Left out:</B> prices. We found only scattered press figures and no price list we could date.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>The fungi behind these materials are ordinary wood decayers.</B> Reishi relatives, turkey tail and other bracket fungi grow on logs and stumps across the United States. If you find one and want a name, start with the <A href="/">free mushroom identifier</A>, and have an expert confirm it before anyone eats or brews anything.</P>
    </ToolShell>
  )
}

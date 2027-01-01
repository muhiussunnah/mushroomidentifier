import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import To from '@/components/tools/g5/To'
import LookCheck from '@/components/tools/g6/LookCheck'
import LookMonths from '@/components/tools/g6/LookMonths'
import PhotoCredits from '@/components/tools/g6/PhotoCredits'
import { TOPICS, lookData, swaps, num, type LSp } from '@/components/tools/g6/look'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong } from '@/components/tools/ui'
import { photo } from '@/lib/state-mushrooms'
import { TOOL_TITLES, liveToolTitle } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'

const INAT = 'https://www.inaturalist.org/'
const COLOR: Record<string, string> = { Deadly: '#8a1c12', Poisonous: '#b42318', Caution: '#8a5a00', 'Not eaten': 'var(--text-muted)', Eaten: '#1f6b3b' }
const bad = (x: LSp) => x.eat === 'Deadly' || x.eat === 'Poisonous'
const an = (n: string) => (/woods$|mane$|^chaga$/.test(n) ? n : `${/^[aeiou]/.test(n) ? 'an' : 'a'} ${n}`)
export const lookalikeMetadata = (topic: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], TOPICS[topic].desc)

export default function LookalikePage({ topic, slug }: { topic: string; slug: string }) {
  const t = TOPICS[topic]; const d = lookData.topics[topic]; const title = TOOL_TITLES[slug]; const [me, ...others] = t.sp
  // Rows marked `off` (a look-alike that is not a species, such as a tree burl) have no records: they lead the table, carry their own note and stay out of the month strips.
  const rank = (x: LSp) => (x.off ? 1e12 : swaps(topic, x.l)); const real = t.sp.filter((x) => !x.off)
  const ranked = [...others].sort((a, b) => rank(b) - rank(a)); const max = Math.max(...ranked.map((x) => swaps(topic, x.l))); const rare = ranked.some((x) => !x.off && !swaps(topic, x.l))
  // Topics with `states` have months for all 50 states: the 20 of the first pull in sp.st, the rest in lookData.more.
  const st = (l: string) => (d.states ? { ...lookData.sp[l].st, ...(lookData.more?.[l] ?? {}) } : lookData.sp[l].st)
  const schema = toolSchema({ slug, title, description: t.desc, modified: lookData.fetched, crumb: t.crumb, faq: t.faq, dataset: { name: `${t.name} mix-ups on iNaturalist, United States`, description: t.desc, variables: ['Records on which both names were used', 'Records per month and state'], keywords: [`${t.one} look alike`, `${t.one} poisonous look alike`], creditTo: INAT } })
  const url = (l: string) => { const s = lookData.sp[l]; return s?.img ? photo(s.id) : null }
  return (
    <ToolShell slug={slug} h1={title} crumb={t.crumb} badges={['Look-Alike Checker', `${num(d.obs)} records`]} updated={shortDate(lookData.fetched)} schema={schema}>
      <P><B>{t.intro[0]}</B> {t.intro[1]}</P>
      <Takeaways>{t.take.map(([a, b]) => (<li key={a}><B>{a}</B> {b}</li>))}</Takeaways>
      <Section>
        <H2 id="check">Check Your Find Against {others.length} Look-Alikes</H2>
        <LookCheck target={me.l} title={`Is it ${an(t.one)}?`} only={t.only} qs={t.qs} sp={t.sp.map((x) => ({ l: x.l, n: x.n, eat: x.eat, tell: x.tell, a: x.a, img: url(x.l) }))} />
        <P>The checker only knows the species on this page. It can rule things out. It can never tell you that a mushroom is good to eat.</P>
      </Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="ranked">Which Look-Alikes Fool People Most?</H2>
        <P>On iNaturalist several people name the same photo. We counted how often a US record carried both names, {t.one} and another species. That shows real mistakes, not the pairs that books repeat.</P>
        <Table head={['Look-alike', 'Mix-ups', 'How to tell it apart', 'Status']}>
          {ranked.map((x) => { const n = swaps(topic, x.l); return (
            <Row key={x.l} mark={bad(x)}>
              <td className={td}><span style={strong}>{x.guide ? <A href={x.guide}>{x.n}</A> : x.n}</span>{x.off ? null : <span className="block text-xs italic">{x.l}</span>}</td>
              <td className={td}>{x.off ? <span className="block text-xs">{x.off}</span> : <span style={strong}>{n ? num(n) : 'Rare'}</span>}{n ? <span aria-hidden="true" style={{ display: 'block', height: 6, marginTop: 4, width: `${Math.max(4, (n / max) * 100)}%`, background: bad(x) ? '#b42318' : 'var(--accent)' }} /> : null}</td>
              <td className={td}>{x.tell}</td>
              <td className={td}><span style={{ color: COLOR[x.eat], fontWeight: 700 }}>{x.eat}</span></td>
            </Row>) })}
        </Table>
        <P>{rare ? 'Rare means the pair was not among the names swapped most, but it matters for safety. ' : ''}&quot;Eaten&quot; means experienced people eat it. It is not advice to do so.</P>
        <div className="not-prose"><IdentifyBanner /></div>
      </Section>
      <Section>
        <H2 id="months">When Is Each One Out?</H2>
        <P>The calendar rules out a lot before you bend down. Pick your state to see which look-alikes share the woods with it there.</P>
        <LookMonths title="Records by month" states={d.states ?? lookData.states} rows={real.map((x) => ({ l: x.l, n: x.n, bad: bad(x), us: lookData.sp[x.l].us, st: st(x.l) }))} />
      </Section>
      {t.sections.map((x) => (<Section key={x.id}><H2 id={x.id}>{x.h}</H2>{x.p.map((p, i) => (<P key={i}>{i === 0 ? <><B>{p.slice(0, p.indexOf('.') + 1)}</B>{p.slice(p.indexOf('.') + 1)}</> : p}</P>))}</Section>))}
      <Section>
        <H2 id="method">Sources and Limits</H2>
        <Bullets>
          <li><B>Mix-ups:</B> the similar-species counts of <A href={INAT}>iNaturalist</A> for the United States, read on {longDate(lookData.fetched)}. Close species are added together, for example all jack-o&apos;-lanterns. Some swaps are corrections of a first guess, and some follow a change of scientific name.</li>
          <li><B>Months:</B> research grade records, {d.states && lookData.moreFetched ? `${longDate(lookData.monthsFetched)} to ${longDate(lookData.moreFetched)} for the 50 states` : `${longDate(lookData.monthsFetched)} for the states`} and {longDate(lookData.fetched)} for the US.</li>
          <li><B>Features and status:</B> {t.also.map((x, i) => { const [a, b] = x.split('|'); return <span key={b}>{i ? ', ' : ''}<A href={b}>{a}</A></span> })}, and the species articles on <A href={`https://en.wikipedia.org/wiki/${me.l.replace(/ /g, '_')}`}>Wikipedia</A> with the sources they cite.</li>
          <li><B>Limits:</B> photos decide these names, so rare and hard species are undercounted. A small number does not mean a small danger.</li>
        </Bullets>
        <PhotoCredits ids={real.map((x) => lookData.sp[x.l]).filter((x) => x.img).map((x) => x.id)} names={Object.fromEntries(real.map((x) => [lookData.sp[x.l].id, x.n]))} />
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={t.faq} /></Section>
      <Section><H2 id="next">{t.nextH ?? 'Before You Eat a Wild Find'}</H2><P>Compare every feature with the <A href={t.guide}>{t.guideText}</A>, {t.next ?? <>make a <A href="/spore-print">spore print</A>, and show the whole mushroom to someone who knows it.</>} {t.near.filter(([h]) => liveToolTitle(h)).map(([h, x]) => (<span key={h}>See also: <A href={h}>{x}</A>. </span>))}The <To slug="/mushroom-look-alikes">look-alike index</To> covers more species. If someone feels sick after a meal, call Poison Control at <a href="tel:+18002221222" className="font-semibold underline">1-800-222-1222</a>.</P></Section>
    </ToolShell>
  )
}

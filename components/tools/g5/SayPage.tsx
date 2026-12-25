import ToolShell from '@/components/tools/ToolShell'
import Say, { type Word } from '@/components/tools/g5/Say'
import PrimeBanner from '@/components/blog/PrimeBanner'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata } from '@/lib/tool-page'

const CHECKED = '2026-12-25'
const mw = (w: string) => `https://www.merriam-webster.com/dictionary/${w}`
const W: (Word & { from: string; tip: string; key: string })[] = [
  { key: 'shiitake', w: 'Shiitake', say: 'shee-TAH-kee', from: 'Japanese: shii, a kind of tree, and take, mushroom', tip: 'Ends in kee, not kay.' },
  { key: 'maitake', w: 'Maitake', say: 'my-TAH-kee', alt: 'MY-tah-kee', from: 'Japanese: dancing mushroom', tip: 'Starts like the word my.' },
  { key: 'reishi', w: 'Reishi', say: 'RAY-shee', from: 'Japanese', tip: 'Not REE-shee or RYE-shee.' },
  { key: 'enoki', w: 'Enoki', say: 'eh-NOH-kee', from: 'Japanese: the hackberry tree it grows on', tip: 'Stress the middle.' },
  { key: 'morel', w: 'Morel', say: 'muh-REL', from: 'French morille', tip: 'Rhymes with bell. A moral is something else.' },
  { key: 'cremini', w: 'Cremini', say: 'krih-MEE-nee', from: 'Italian', tip: 'Also spelled crimini, said the same way.' },
  { key: 'chanterelle', w: 'Chanterelle', say: 'shan-tuh-REL', from: 'French, from a Greek word for cup', tip: 'Soft sh at the start, stress at the end.' },
  { key: 'portobello', w: 'Portobello', say: 'por-tuh-BEL-oh', from: 'Origin unknown, an American market name', tip: 'Portabella is the same mushroom: por-tuh-BEL-uh.' },
  { key: 'porcini', w: 'Porcini', say: 'por-CHEE-nee', from: 'Italian', tip: 'The c sounds like ch.' },
  { key: 'matsutake', w: 'Matsutake', say: 'maht-soo-TAH-kee', from: 'Japanese: pine mushroom', tip: 'Same ending as shiitake.' },
  { key: 'truffle', w: 'Truffle', say: 'TRUH-ful', alt: 'TROO-ful', from: 'French', tip: 'Both are in the dictionary.' },
  { key: 'bolete', w: 'Bolete', say: 'boh-LEET', from: 'Latin boletus', tip: 'Two syllables, no a at the end.' },
  { key: 'cordyceps', w: 'Cordyceps', say: 'KOR-duh-seps', from: 'Greek and Latin: club head', tip: 'Stress the first part.' },
  { key: 'amanita', w: 'Amanita', say: 'am-uh-NY-tuh', alt: 'am-uh-NEE-tuh', from: 'Greek', tip: 'Both are correct.' },
  { key: 'fungi', w: 'Fungi', say: 'FUN-jy', alt: 'FUN-gy', from: 'Latin, plural of fungus', tip: 'Fun-jee and fun-ghee are heard too.' },
  { key: 'mycelium', w: 'Mycelium', say: 'my-SEE-lee-um', from: 'Greek for mushroom', tip: 'Plural mycelia: my-SEE-lee-uh.' },
]
const DESC = `How to pronounce shiitake, maitake, reishi, morel, cremini, chanterelle and ${W.length - 6} more mushroom names: tap to hear each one, with simple respellings checked against Merriam-Webster.`
const faq: Faq[] = [
  { q: 'How do you pronounce shiitake?', a: 'shee-TAH-kee, with the stress on the middle. The ending is kee, as in key.' },
  { q: 'How do you pronounce reishi mushroom?', a: 'RAY-shee. The first part sounds like a ray of light.' },
  { q: 'How do you pronounce morel mushroom?', a: 'muh-REL, with the stress at the end. It rhymes with bell and sounds different from moral, which stresses the first part.' },
  { q: 'How do you pronounce maitake?', a: 'my-TAH-kee. MY-tah-kee is listed as well, and both start like the word my.' },
  { q: 'How do you pronounce cremini?', a: 'krih-MEE-nee. The spelling crimini is said the same way.' },
  { q: 'Is it fun-guy or fun-jy?', a: 'Both FUN-jy and FUN-gy (hard g) are in Merriam-Webster for fungi. Scientists use either one.' },
]
export const sayMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function SayPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Mushroom Pronunciation', faq })
  return (
    <ToolShell slug={slug} h1={title} crumb="Mushroom Pronunciation" badges={['Audio Tool', `${W.length} names`]} updated="Dec 25, 2026" schema={schema}>
      <P><B>Shiitake is shee-TAH-kee, reishi is RAY-shee, morel is muh-REL and maitake is my-TAH-kee.</B> Tap any name below to hear it. The respellings use plain letters, with capitals for the part you stress, and each one was checked against its Merriam-Webster entry.</P>
      <Takeaways>
        <li><B>Japanese names end in kee:</B> shiitake, maitake, matsutake and enoki.</li>
        <li><B>Italian c before i is ch:</B> porcini is por-CHEE-nee. Cremini keeps its k sound because the c comes before r.</li>
        <li><B>French names stress the end:</B> morel, chanterelle.</li>
        <li><B>Two answers are right</B> for maitake, truffle, amanita and fungi.</li>
      </Takeaways>
      <Section><H2 id="listen">Tap to Hear Each Mushroom Name</H2><Say words={W.map(({ w, say, alt }) => ({ w, say, alt }))} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">Mushroom Pronunciation Chart</H2>
        <P><B>The table adds where each name comes from, which explains most of the spelling.</B> Names link to the dictionary entry.</P>
        <Table head={['Name', 'Say it', 'Where it comes from', 'Tip']}>{W.map((x) => (<Row key={x.key}><td className={td} style={strong}><A href={mw(x.key)}>{x.w}</A></td><td className={`${td} whitespace-nowrap`}>{x.say}{x.alt ? <span className="block text-xs">or {x.alt}</span> : null}</td><td className={td}>{x.from}</td><td className={td}>{x.tip}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="latin">How to Say Latin Mushroom Names</H2>
        <P><B>There is no single right way, so say every syllable clearly and nobody will mind.</B> A few habits cover most names used in field guides.</P>
        <Bullets>
          <li><B>-aceae</B> at the end of a family name: AY-see-ee, as in Boletaceae.</li>
          <li><B>ch</B> is a k: Morchella is mor-KEL-uh.</li>
          <li><B>c before e or i</B> is usually s: Hericium is heh-RISS-ee-um.</li>
          <li><B>Laetiporus</B> is lee-TIP-or-us, and <B>Pleurotus</B> is ploo-ROH-tus.</li>
        </Bullets>
      </Section>
      <Section><H2 id="method">Where Do These Pronunciations Come From?</H2><Bullets><li><B>Common names:</B> the pronunciation in each word&apos;s Merriam-Webster entry, read on December 25, 2026 and rewritten in plain letters by us.</li><li><B>Audio:</B> the text-to-speech voice built into your browser. Nothing is recorded or sent anywhere by this page.</li><li><B>Regional speech differs.</B> In Japanese, shiitake has almost even stress.</li></Bullets></Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
    </ToolShell>
  )
}

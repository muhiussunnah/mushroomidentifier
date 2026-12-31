import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import CatCheck from '@/components/tools/g6/CatCheck'
import { fx } from '@/components/tools/g6/kmath'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { nutrition, type Food } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import soups from '@/lib/data/g6-cream-soup.json'
import cooked from '@/lib/data/g5-cooked.json'

const CHECKED = soups.checked
const PPH = 'https://www.petpoisonhelpline.com/poison/mushrooms/', PPHC = 'https://www.petpoisonhelpline.com/pet-tips/can-cats-eat-mushrooms/', ASPCA = 'https://www.aspca.org/pet-care/aspca-poison-control', FUNGUS = 'https://www.aspca.org/news/fungus-among-us-mushroom-toxicosis', PEOPLE = 'https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets', ALL = 'https://www.merckvetmanual.com/toxicology/food-hazards/garlic-and-onion-allium-spp-toxicosis-in-animals', MER = 'https://www.merckvetmanual.com/toxicology/poisonous-mushrooms/overview-of-mushrooms-toxic-to-animals', NAMA = 'https://namyco.org/interests/toxicology/mushroom-poisonings-in-dogs-and-cats/', YU = 'https://doi.org/10.1093/jn/129.2.419', NG = 'https://doi.org/10.1111/jpn.12548'
const rows = soups.rows as unknown as { brand: string; form: string; tag: string; na: number }[]
const soup = rows.find((r) => r.brand === "Campbell's" && r.form === 'condensed' && !r.tag) as { na: number }
const food = (id: number) => nutrition.foods.find((f) => f.fdcId === id) as Food
/* Yu and Morris 1999: 0.4 mmol sodium per kg of body weight a day. 1 mmol of sodium = 22.99 mg. */
const NEED = 0.4 * 22.99, KG = 4, need = NEED * KG
const butter = (cooked.rows as unknown as { name: string; n: Record<string, number> }[]).find((r) => r.name.startsWith('Sauteed in butter')) as { n: Record<string, number> }
const SALT: { n: string; g: number; na: number }[] = [
  { n: 'Condensed cream of mushroom soup, 1 tablespoon', g: 15, na: soup.na }, { n: 'Mushrooms sauteed in butter, 1 tablespoon', g: 10, na: butter.n.sodium },
  { n: 'Canned mushrooms, 1 tablespoon', g: 10, na: food(169254).n.sodium }, { n: 'Raw white mushroom, 1 slice', g: 6, na: food(169251).n.sodium },
]
const spoon = (15 * soup.na) / 100
const share = Math.round((soups.allium / soups.withIngredients) * 100)
const DESC = `Plain store mushrooms are not expected to harm cats, but ${soups.allium} of ${soups.withIngredients} mushroom soup labels list onion or garlic, which can. Check what was eaten and who to call.`
const LIST: { w: string; r: string; who: string; u: string; act: string }[] = [
  { w: 'Plain store mushroom', r: 'Not expected to cause harm', who: 'ASPCA', u: FUNGUS, act: 'Watch, call if signs start' },
  { w: 'Mushrooms with garlic or onion', r: 'Can destroy red blood cells. Cats are the most sensitive species', who: 'Merck Vet Manual', u: ALL, act: 'Call now, even with no signs' },
  { w: 'Cream of mushroom soup', r: `Onion or garlic on ${share}% of labels, plus dairy and salt`, who: 'Our label count, ASPCA', u: PEOPLE, act: 'Call now, ingredients in hand' },
  { w: 'Mushroom chocolate or gummies', r: 'Named as a concern for pets', who: 'ASPCA', u: FUNGUS, act: 'Call now' },
  { w: 'Wild mushroom', r: 'Treat as toxic until a specialist names it', who: 'Pet Poison Helpline', u: PPH, act: 'Call now, do not wait for signs' },
  { w: 'Dried fly agaric or panther cap', r: 'Attracts cats, sometimes with lethal results', who: 'NAMA', u: NAMA, act: 'Go to a vet now' },
]
const faq: Faq[] = [
  { q: 'Can cats eat mushrooms from the store?', a: 'ASPCA Poison Control says mushrooms sold in grocery stores for people are not expected to cause harm if a pet eats them. Pet Poison Helpline still advises against adding mushrooms to a cat\'s diet. By that advice, one stolen slice is not an emergency, but it is not a treat either.' },
  { q: 'What should I do if my cat ate a wild mushroom?', a: 'Call your vet, Pet Poison Helpline at (855) 764-7661 or ASPCA Poison Control at (888) 426-4435 right away. Do not wait for signs. Bring a sample of the mushroom in a paper bag if you can do it without delay.' },
  { q: 'Can cats eat mushrooms cooked with garlic?', a: 'No. Garlic and onion damage red blood cells, and the Merck Veterinary Manual calls cats the most susceptible species. Less than a teaspoon of cooked onion has made cats ill. Signs can take several days, so call a vet even if your cat looks well.' },
  { q: 'Can cats eat cream of mushroom soup?', a: `Keep it away from them. ${soups.allium} of the ${soups.withIngredients} soup labels we read list onion, garlic, leek or chives. The soup also holds dairy, which can cause diarrhea in pets, and a lot of salt.` },
  { q: 'What are the signs of mushroom poisoning in cats?', a: 'Pet Poison Helpline lists vomiting, diarrhea, wobbling, tremors, seizures, black stools, loss of appetite, and more thirst or urination. They can start within 15 to 30 minutes or take up to 24 hours. A late start is a bad sign.' },
  { q: 'Why does my cat like mushrooms?', a: 'We found no study that settles it. The North American Mycological Association says cats rarely eat mushrooms, but are strongly drawn to dried fly agaric and panther cap, two poisonous kinds. Keep dried wild mushrooms and foraging baskets out of reach.' },
]
export const catsMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function CatsPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: CHECKED, crumb: 'Can Cats Eat Mushrooms', faq, dataset: { name: 'Mushroom foods and cats: risk, source and action', description: DESC, variables: ['Food', 'Risk', 'Source', 'Action', 'Sodium per spoon'], keywords: ['can cats eat mushrooms', 'cat ate mushroom', 'are mushrooms toxic to cats'], creditTo: ASPCA } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Can Cats Eat Mushrooms" badges={['Pet Safety', 'Vet sources']} updated={shortDate(CHECKED)} schema={schema}>
      <P><B>A small piece of plain, store-bought mushroom is not expected to harm a cat, but wild mushrooms and any mushroom dish with garlic or onion can.</B> ASPCA Poison Control says grocery mushrooms are not expected to cause problems in pets. Wild ones should be treated as toxic until a specialist has named them.</P>
      <div className="rounded-2xl p-5 my-4" style={{ border: '2px solid #b42318', background: 'var(--bg-card)', color: 'var(--text-primary)' }}>
        <p className="font-bold mb-1">Cat ate a wild mushroom, garlic or onion? Call now, before signs start.</p>
        <p className="text-sm">Your vet, or <A href="tel:+18557647661">Pet Poison Helpline, (855) 764-7661</A> ($99 per case), or <A href="tel:+18884264435">ASPCA Poison Control, (888) 426-4435</A> (a fee may apply). Both answer 24 hours a day, every day.</p>
      </div>
      <Takeaways>
        <li><B>Plain store mushroom:</B> watch your cat. Call if any sign starts.</li>
        <li><B>Garlic or onion in the dish:</B> call, even if your cat looks fine. Signs can take days.</li>
        <li><B>Cream of mushroom soup:</B> {soups.allium} of {soups.withIngredients} labels list onion or garlic.</li>
        <li><B>Wild or houseplant mushroom:</B> treat as toxic. Go or call right away.</li>
        <li><B>Never treat at home.</B> Let a vet decide what to do.</li>
      </Takeaways>
      <Section><H2 id="checker">What Did Your Cat Eat?</H2><CatCheck soupNa={soup.na} needNa={NEED} /></Section>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">Which Mushroom Foods Are Dangerous for Cats?</H2>
        <P><B>The mushroom itself is rarely the problem in kitchen food. The onion, garlic and salt around it are.</B> Outdoors it is the other way round.</P>
        <Table head={['What was eaten', 'The risk', 'Who says so', 'What to do']}>{LIST.map((x) => (<Row key={x.w}><td className={td} style={{ ...strong, minWidth: 140 }}>{x.w}</td><td className={td} style={{ minWidth: 180 }}>{x.r}</td><td className={td}><A href={x.u}>{x.who}</A></td><td className={td} style={{ ...strong, minWidth: 140 }}>{x.act}</td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="garlic">Why Are Garlic and Onion So Bad for Cats?</H2>
        <P><B>They break down red blood cells, and cats are more sensitive than any other animal listed.</B> The <A href={ALL}>Merck Veterinary Manual</A> reports poisoning in cats after less than a teaspoon of cooked onion, and says garlic is 3 to 5 times more toxic than onion. Dried powders and soup mixes are the most common cause.</P>
        <P>The signs are weakness, pale or yellow gums and collapse, and they show up several days later. That delay is why a phone call today beats waiting.</P>
      </Section>
      <Section>
        <H2 id="salt">How Much Salt Is in Mushroom Dishes for a Cat?</H2>
        <P><B>One tablespoon of condensed soup holds about {fx(spoon)} mg of sodium, {fx(spoon / need, 1)} times what a 9 lb cat needs in a day.</B> The need comes from <A href={YU}>a 1999 feeding study</A>: 0.4 mmol, or about {fx(NEED, 1)} mg, for each kilogram of cat.</P>
        <Table head={['Food', 'Sodium', 'Share of a 9 lb cat\'s daily need']}>{SALT.map((x) => (<Row key={x.n}><td className={td} style={strong}>{x.n}</td><td className={td}>{fx((x.g * x.na) / 100, 1)} mg</td><td className={td}>{fx(((x.g * x.na) / 100 / need) * 100)}%</td></Row>))}</Table>
        <P>The need is a minimum, not a danger line. <A href={NG}>A 2017 review</A> found no evidence of harm from cat food with much more sodium than that. It covers balanced cat food, not salty soup. If your cat is ill or on a special diet, ask your vet.</P>
      </Section>
      <Section>
        <H2 id="wild">Which Wild Mushrooms Kill Cats?</H2>
        <P><B>Pet Poison Helpline names three groups behind most confirmed deaths in pets: Amanita, Galerina and Lepiota.</B> The slow ones are the worst. The <A href={MER}>Merck Veterinary Manual</A> says signs within 3 hours usually pass, while signs that start after 6 hours are life-threatening. A quick start is still no promise, because a cat may have eaten two kinds.</P>
        <P>Yellow mushrooms in houseplants are common indoors. See <A href="/yellow-mushroom-in-potted-plant">what they are and how to remove them</A>. If you also have a dog, read <To slug="/mushrooms-toxic-to-dogs">mushrooms toxic to dogs by state</To> and <A href="/dog-ate-mushroom">what to do if a dog ate a mushroom</A>.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Poison lines:</B> <A href={PPHC}>Pet Poison Helpline on cats and mushrooms</A>, <A href={PPH}>its mushroom page</A>, <A href={ASPCA}>ASPCA Poison Control</A> and <A href={FUNGUS}>its mushroom article</A> of August 20, 2026. Numbers and fees read on {longDate(CHECKED)}.</li>
          <li><B>Veterinary texts:</B> Merck Veterinary Manual on <A href={ALL}>garlic and onion</A> and <A href={MER}>mushrooms</A>. <B>Mycology:</B> <A href={NAMA}>North American Mycological Association</A>.</li>
          <li><B>Soup labels:</B> {soups.withIngredients} cream of mushroom soups in <A href="https://fdc.nal.usda.gov/">USDA FoodData Central</A>, counted by us. A label that says only &quot;flavoring&quot; may still contain onion or garlic. See <To slug="/cream-of-mushroom-soup-calories">all the soups</To>.</li>
          <li><B>Limits:</B> we found no feeding study of store mushrooms in cats. The ASPCA statement is expert advice, not a trial result.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>This page is general information and does not replace a vet.</B> When in doubt, call.</P>
    </ToolShell>
  )
}

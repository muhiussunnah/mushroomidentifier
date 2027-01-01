import ToolShell from '@/components/tools/ToolShell'
import PrimeBanner from '@/components/blog/PrimeBanner'
import KsDogCheck from '@/components/tools/g7/KsDogCheck'
import { PREPS, LINES, SRC, USDA, GRAMS, FRIED_ORDER_G, DRIED_ONE_G, WSAVA_KG, WSAVA_KCAL, LB, DOG_CHECKED, treatKcal } from '@/components/tools/g7/KsDogData'
import { fx } from '@/components/tools/g6/kmath'
import To from '@/components/tools/g5/To'
import { Section, H2, P, B, A, Table, Row, Takeaways, Bullets, FaqList, td, strong, type Faq } from '@/components/tools/ui'
import { TYPES, primary, fdcUrl } from '@/lib/nutrition'
import { TOOL_TITLES } from '@/lib/tools'
import { toolSchema, toolMetadata, longDate, shortDate } from '@/lib/tool-page'
import soups from '@/lib/data/g6-cream-soup.json'

const types = TYPES.filter((t) => !t.wild).map((t) => ({ k: t.key, l: t.name, kcal: primary(t.key).n.kcal }))
const white = primary('white')
const cupPlain = (GRAMS.raw.cup * white.n.kcal) / 100
const cupButter = (GRAMS.fat.cup * USDA.butter.kcal) / 100
const fried = (FRIED_ORDER_G * USDA.fried.kcal) / 100
const slice = (GRAMS.raw.slice * white.n.kcal) / 100
const soupShare = Math.round((soups.allium / soups.withIngredients) * 100)
const mid = treatKcal(10)
const LEVEL: Record<string, { t: string; c: string }> = { ok: { t: 'Fine in small amounts', c: 'var(--text-primary)' }, care: { t: 'Better skipped', c: '#8a5a00' }, call: { t: 'Call a vet', c: '#b42318' } }
const DESC = `Dogs can eat plain store mushrooms, says ASPCA. Check ${PREPS.length} dishes, from garlic butter to pizza, and see the calories against the 10% treat limit for your dog's weight.`
const faq: Faq[] = [
  { q: 'Can dogs eat mushrooms?', a: 'Plain mushrooms from a grocery store, yes, in small amounts. ASPCA Poison Control says mushrooms sold in grocery stores for people are generally considered safe for pets and are not expected to cause adverse effects. Wild mushrooms are a different matter: treat any wild mushroom a dog has eaten as toxic and call a vet.' },
  { q: 'Can dogs eat cooked mushrooms?', a: 'Yes, if they were cooked plain. The trouble starts with what goes into the pan. Garlic and onion damage a dog\'s red blood cells, and butter, oil and salt bring fat and sodium a dog does not need. Cook a few pieces separately with nothing added.' },
  { q: 'Can dogs eat raw mushrooms?', a: 'The ASPCA statement on grocery mushrooms does not separate raw from cooked, and we found no veterinary study of raw store mushrooms in dogs. A raw slice that fell on the floor is not an emergency. Never let a dog eat a raw wild mushroom.' },
  { q: 'Are mushrooms bad for dogs?', a: 'Store mushrooms are not toxic to dogs, but the American Kennel Club notes that dogs do not need mushrooms in their diet and suggests a different reward. Wild mushrooms can be deadly. Pet Poison Helpline says most confirmed fatal cases in pets involve Amanita, Galerina and Lepiota species.' },
  { q: 'Can dogs eat mushrooms on pizza?', a: 'A plain mushroom slice picked off a pizza is not the risk. The sauce and toppings are: onion and garlic are toxic to dogs, cheese can cause diarrhea, and the slice is salty and fatty. If the pizza had onion or garlic on it, call your vet.' },
  { q: 'Can dogs eat cream of mushroom soup?', a: `Keep it away from dogs. ${soups.allium} of the ${soups.withIngredients} cream of mushroom soup labels we read in USDA FoodData Central list onion, garlic, leek or chives, and the soup is salty. If your dog ate some, read the ingredient list to your vet.` },
  { q: 'How many mushrooms can a dog eat?', a: `No veterinary body sets a mushroom serving for dogs. The general rule from the World Small Animal Veterinary Association is that all treats together stay under 10% of daily calories, which is ${fx(mid)} calories for a 22 lb dog. A cup of sliced raw white mushrooms has about ${fx(cupPlain)} calories. Ask your vet what suits your dog.` },
]
export const dogsEatMetadata = (_p: string, slug: string) => toolMetadata(slug, TOOL_TITLES[slug], DESC)

export default function DogsEatPage({ slug }: { slug: string }) {
  const title = TOOL_TITLES[slug]
  const schema = toolSchema({ slug, title, description: DESC, modified: DOG_CHECKED, crumb: 'Can Dogs Eat Mushrooms', faq, dataset: { name: 'Mushroom dishes and dogs: verdict, reason and source', description: DESC, variables: ['Preparation', 'Verdict', 'Source', 'Calories per serving', 'Share of WSAVA treat limit by dog weight'], keywords: ['can dogs eat mushrooms', 'can dogs have mushrooms', 'are mushrooms bad for dogs', 'can dogs eat cooked mushrooms'], creditTo: SRC.aspca } })
  ;(schema['@graph'] as object[]).push({ '@type': 'WebApplication', name: 'Dog mushroom dish checker', url: `https://mushroomidentifiers.com${slug}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } })
  return (
    <ToolShell slug={slug} h1={title} crumb="Can Dogs Eat Mushrooms" badges={['Pet Safety', 'Checker', 'Vet sources']} updated={shortDate(DOG_CHECKED)} schema={schema}>
      <P><B>Yes, dogs can eat plain mushrooms from the grocery store: a cup of sliced white mushrooms has only about {fx(cupPlain)} calories, and ASPCA Poison Control does not expect store mushrooms to harm pets.</B> The answer changes with the dish. Garlic, onion, butter, salt and pizza toppings are the real risks, and a wild mushroom from the yard is an emergency. Pick the type and the dish below.</P>
      <div className="rounded-2xl p-5 my-4" style={{ border: '2px solid #b42318', background: 'var(--bg-card)', color: 'var(--text-primary)' }}>
        <p className="font-bold mb-1">Did your dog eat a wild mushroom, or a dish with garlic or onion? Call before signs start.</p>
        <p className="text-sm">Your vet, or <A href={`tel:${LINES[0].tel}`}>Pet Poison Helpline, {LINES[0].show}</A> ($99 per incident), or <A href={`tel:${LINES[1].tel}`}>ASPCA Poison Control, {LINES[1].show}</A> (a fee may apply). Both answer day and night.</p>
      </div>
      <Section><H2 id="checker">Can My Dog Eat This Mushroom Dish?</H2><KsDogCheck types={types} /></Section>
      <Takeaways>
        <li><B>Plain store mushrooms:</B> &quot;generally considered safe for pets&quot;, says ASPCA Poison Control (August 20, 2026).</li>
        <li><B>Garlic and onion:</B> signs in dogs after 15 to 30 g of raw onion per kg of body weight, and garlic is 3 to 5 times more toxic (Merck Veterinary Manual).</li>
        <li><B>Butter changes the math:</B> a cup of plain raw slices has {fx(cupPlain)} calories, a cup cooked in butter {fx(cupButter)}.</li>
        <li><B>Soup:</B> {soups.allium} of {soups.withIngredients} cream of mushroom soup labels list onion or garlic.</li>
        <li><B>Wild mushrooms:</B> treat as toxic. Signs can start in 15 minutes or take 24 hours.</li>
      </Takeaways>
      <PrimeBanner sub={`top-${slug.slice(1)}`} />
      <Section>
        <H2 id="table">Which Mushroom Dishes Can Dogs Eat?</H2>
        <P><B>The mushroom is rarely the problem. What it was cooked with decides the answer.</B> Each row names the source behind the verdict.</P>
        <Table head={['How it was prepared', 'For a dog', 'Why', 'Source']}>{PREPS.map((x) => (<Row key={x.k}><td className={td} style={{ ...strong, minWidth: 130 }}>{x.short}</td><td className={td} style={{ color: LEVEL[x.level].c, fontWeight: 600, minWidth: 110 }}>{LEVEL[x.level].t}</td><td className={td} style={{ minWidth: 220 }}>{x.why.split('. ')[0]}.</td><td className={td}><A href={x.url}>{x.who}</A></td></Row>))}</Table>
      </Section>
      <Section>
        <H2 id="serving">How Much Mushroom Can a Dog Have?</H2>
        <P><B>No veterinary body publishes a mushroom serving for dogs, so the only firm limit is the treat rule: all treats together should stay under 10% of a dog&apos;s daily calories.</B> That rule and the calorie limits below come from the <A href={SRC.wsava}>World Small Animal Veterinary Association treat guide</A>. We added what three mushroom servings use of each limit, with calories from <A href={SRC.fdc}>USDA FoodData Central</A>.</P>
        <Table head={['Dog weight', 'Treat limit a day', `1 cup raw slices (${fx(cupPlain)} cal)`, `1 cup cooked in butter (${fx(cupButter)} cal)`, `1 order battered, fried (${fx(fried)} cal)`]}>{WSAVA_KG.map((kg, i) => (<Row key={kg}><td className={`${td} whitespace-nowrap`} style={strong}>{fx(kg * LB)} lb ({kg} kg)</td><td className={td}>{WSAVA_KCAL[i]} cal</td><td className={td}>{fx((cupPlain / WSAVA_KCAL[i]) * 100)}%</td><td className={td} style={cupButter > WSAVA_KCAL[i] ? { color: '#b42318', fontWeight: 600 } : undefined}>{fx((cupButter / WSAVA_KCAL[i]) * 100)}%</td><td className={td} style={fried > WSAVA_KCAL[i] ? { color: '#b42318', fontWeight: 600 } : undefined}>{fx((fried / WSAVA_KCAL[i]) * 100)}%</td></Row>))}</Table>
        <P>Read the table as a ceiling, not a target. One raw slice of white mushroom has {fx(slice, 1)} calories, so calories never limit a few plain pieces. Fat does: the buttered cup is over the whole day&apos;s treat limit for every dog of 25 kg (55 lb) or less in the table. WSAVA bases its limits on an average healthy adult dog in ideal body condition. Puppies, dogs on a diet and dogs with pancreatitis or kidney disease need their vet&apos;s number.</P>
      </Section>
      <Section>
        <H2 id="garlic">Why Are Garlic and Onion Worse Than the Mushroom?</H2>
        <P><B>They destroy red blood cells, and cooking does not remove the risk.</B> The <A href={SRC.merckAllium}>Merck Veterinary Manual</A> says dogs have been poisoned by raw, cooked, dehydrated and granulated onion and garlic, and that dried flakes, powders and dry onion soup mixes cause most cases because they are concentrated. Dogs rank second in sensitivity, after cats.</P>
        <P>Signs come late. Weakness, pale or yellow gums and collapse show up several days after the meal, when the damage is done. That is why a dog that ate garlic mushrooms and looks fine still deserves a call. Soup is a common trap: {soupShare}% of the cream of mushroom soups in our <To slug="/cream-of-mushroom-soup-calories">label count</To> list onion, garlic, leek or chives.</P>
      </Section>
      <Section>
        <H2 id="forms">Do Canned, Dried or Fried Mushrooms Change the Answer?</H2>
        <P><B>They are the same grocery mushrooms, but the numbers move.</B> USDA lists {USDA.canned.na} mg of sodium per 100 g of <A href={fdcUrl(USDA.canned.id)}>drained canned mushrooms</A> against {fx(white.n.sodium)} mg for <A href={fdcUrl(white.fdcId)}>raw white mushrooms</A>. <A href={fdcUrl(USDA.dried.id)}>Dried shiitake</A> hold {USDA.dried.kcal} calories per 100 g, so one dried cap of {DRIED_ONE_G} g has about {fx((DRIED_ONE_G * USDA.dried.kcal) / 100)} calories. Battered and fried mushrooms reach {USDA.fried.kcal} calories and {fx(USDA.fried.fat, 1)} g of fat per 100 g, ten times the calories of raw ones.</P>
        <P>Mushroom powders, capsules and coffees are a separate question, because the label decides. We cover one of them in <To slug="/turkey-tail-mushroom-for-dogs">turkey tail mushroom for dogs</To>. If you also have a cat, the rules differ slightly: see <To slug="/can-cats-eat-mushrooms">can cats eat mushrooms</To>.</P>
      </Section>
      <Section>
        <H2 id="wild">What If the Mushroom Came From the Yard?</H2>
        <P><B>Treat it as toxic and call at once.</B> <A href={SRC.pph}>Pet Poison Helpline</A> says every mushroom a pet eats should be considered toxic unless a specialist can identify it, and that most confirmed deaths involve Amanita, Galerina and Lepiota. In May 2025 the <A href={SRC.ncsu}>NC State College of Veterinary Medicine</A> reported two dogs dead from mushroom poisoning in one week and called death cap poisoning nearly 100% fatal without treatment.</P>
        <P>Our <A href="/dog-ate-mushroom">dog ate a mushroom guide</A> covers the first hour step by step, and <To slug="/mushrooms-toxic-to-dogs">mushrooms toxic to dogs by state</To> maps the poisonous yard species. The <A href="/">free mushroom identifier</A> can suggest a name from a photo for the vet, but never wait on an app when a dog has already eaten one.</P>
      </Section>
      <Section>
        <H2 id="lines">Who Can You Call, and What Does It Cost?</H2>
        <Table head={['Poison line', 'Phone', 'Fee as posted', 'Hours']}>{LINES.map((l) => (<Row key={l.name}><td className={td} style={strong}><A href={l.url}>{l.name}</A></td><td className={`${td} whitespace-nowrap`}><A href={`tel:${l.tel}`}>{l.show}</A></td><td className={td}>{l.fee}</td><td className={td}>{l.hours}</td></Row>))}</Table>
        <P>Fees and numbers were read on each line&apos;s own website on {longDate(DOG_CHECKED)}. Your own vet or the nearest emergency clinic is the other first call.</P>
      </Section>
      <Section>
        <H2 id="sources">Sources and Limits</H2>
        <Bullets>
          <li><B>Store mushrooms:</B> <A href={SRC.aspca}>ASPCA Poison Control, &quot;The Fungus Among Us&quot;</A> (August 20, 2026) and the <A href={SRC.akc}>American Kennel Club</A> (updated November 15, 2024).</li>
          <li><B>Additions:</B> Merck Veterinary Manual on <A href={SRC.merckAllium}>garlic and onion</A>, <A href={SRC.merckSalt}>salt</A> and <A href={SRC.merckPancreas}>pancreatitis</A>; <A href={SRC.aspcaFoods}>ASPCA list of people foods to avoid</A>.</li>
          <li><B>Treat limit:</B> <A href={SRC.wsava}>WSAVA Global Nutrition Committee, Feeding treats to your dog</A>. Between two table rows the checker reads the limit on a straight line; below 2 kg and above 45 kg it uses the first or last row.</li>
          <li><B>Calories, fat, sodium:</B> <A href={SRC.fdc}>USDA FoodData Central</A>, per 100 g, with USDA&apos;s own cup and slice weights. All pages read on {longDate(DOG_CHECKED)}.</li>
          <li><B>Limits:</B> we found no feeding study of store mushrooms in dogs. The ASPCA and AKC statements are expert advice, not trial results, and neither separates raw from cooked.</li>
        </Bullets>
      </Section>
      <Section><H2 id="faq">Frequently Asked Questions</H2><FaqList items={faq} /></Section>
      <P><B>This page is general information and does not replace a vet.</B> If your dog ate something you are unsure about, call first and read later.</P>
    </ToolShell>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import AuthorBlock from '@/components/blog/AuthorBlock'
import BlogSidebar from '@/components/blog/BlogSidebar'
import PrimeBanner from '@/components/blog/PrimeBanner'
import ChartLinks from '@/components/blog/ChartLinks'
import RelatedPosts from '@/components/blog/RelatedPosts'
import BlogComments from '@/components/blog/BlogComments'
import LiveViewCount from '@/components/blog/LiveViewCount'
import ViewTracker from '@/components/blog/ViewTracker'
import IdentifyBanner from '@/components/blog/IdentifyBanner'
import MorelPriceClient from './MorelPriceClient'
import { amazonUrl } from '@/lib/affiliate'
import { prices, retailRange, reportedRange, isPickerPrice, isLocalSale, median, usd, span, type Form, type RetailRow } from '@/lib/morel-price'

// Re-render every 10 minutes so new chart links appear once their pages go live.
export const revalidate = 600

const SLUG = '/morel-mushroom-price'
const PAGE_URL = `https://mushroomidentifiers.com${SLUG}`
const ORG_ID = 'https://mushroomidentifiers.com/#organization'
const TITLE = 'Morel Mushroom Price per Pound: Price Check and Calculator'
const day = new Date(`${prices.checked}T00:00:00Z`)
const checked = day.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
const checkedShort = day.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
const checkedMonth = day.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' })

/* ── Numbers every sentence on this page is built from ── */
const dried = retailRange('dried')
const fresh = retailRange('fresh')
const frozen = retailRange('frozen')
const local = reportedRange((r) => isLocalSale(r) && r.form === 'fresh')
const pickers = reportedRange((r) => isPickerPrice(r) && r.form === 'fresh')
const sellers = new Set(prices.retail.map((r) => r.seller)).size
const sellersOf = (form: Form) => new Set(prices.retail.filter((r) => r.form === form).map((r) => r.seller)).size
const byForm = (form: Form) => prices.retail.filter((r) => r.form === form).sort((a, b) => a.perLb - b.perLb)
const ratio = prices.dryRatio
const factsOf = (topic: string) => prices.facts.filter((f) => f.topic === topic)
const pct = (n: number) => `${Math.round(n * 100)}%`
const perLbSpan = (rows: RetailRow[]) => span({ low: Math.min(...rows.map((r) => r.perLb)), high: Math.max(...rows.map((r) => r.perLb)) })

/** Fresh morels that could be bought on the check date. */
const freshInStock = byForm('fresh').filter((r) => r.inStock === true)
const freshInStockAllFarmed = freshInStock.length > 0 && freshInStock.every((r) => r.kind === 'farm raised')
const freshSoldOut = byForm('fresh').filter((r) => r.inStock === false)

/** Same product, smallest pack against the one pound pack. */
const packPairs = Array.from(new Set(prices.retail.filter((r) => r.form === 'dried').map((r) => r.line)))
  .map((line) => {
    const rows = prices.retail.filter((r) => r.form === 'dried' && r.line === line).sort((a, b) => a.oz - b.oz)
    const pound = rows.find((r) => r.oz === 16)
    const small = rows[0]
    return pound && small && small.oz < 16 ? { line, small, pound, saving: 1 - pound.perLb / small.perLb } : null
  })
  .filter((p): p is NonNullable<typeof p> => p !== null)
  .sort((a, b) => b.saving - a.saving)
const cheaperByPound = packPairs.filter((p) => p.saving > 0.005)
const middleSaving = packPairs.length ? median(packPairs.map((p) => p.saving)) : 0

/** What the fresh morels behind one dried pound would cost at the middle fresh price. */
const freshBehindDried = ratio && fresh ? { low: fresh.median * ratio.low, high: fresh.median * ratio.high } : null

const lead = [
  dried ? `dried morels were listed at ${span(dried)} a pound` : '',
  fresh ? `fresh morels at ${span(fresh)} a pound` : '',
].filter(Boolean).join(' and ')
const DESCRIPTION = `Morel mushroom price per pound from ${prices.retail.length} listings at ${sellers} US sellers, checked ${checkedShort}. Fresh and dried ranges, a value calculator and state selling rules.`

const FAQ = [
  dried && {
    q: 'How much is a pound of dried morel mushrooms?',
    a: `In our price check of ${checked}, ${dried.n} dried morel listings worked out to ${span(dried)} a pound, with a middle price of ${usd(dried.median)}. Dried morels are mostly sold by the ounce, so a small pack costs far less than the per pound figure suggests.`,
  },
  fresh && {
    q: 'How much do fresh morels cost per pound?',
    a: `${fresh.n} fresh morel listings at online sellers came to ${span(fresh)} a pound, with a middle price of ${usd(fresh.median)}.${local ? ` Dated reports of in-person prices put fresh morels at ${span(local)} a pound.` : ''} Wild fresh morels are sold in season, mostly April to June.`,
  },
  ratio && {
    q: 'Why do dried morels cost more per pound than fresh?',
    a: `Morels are mostly water. Three sellers in this price check say it takes about ${ratio.low} to ${ratio.high} pounds of fresh morels to make one pound dried. The price per pound rises with it.`,
  },
  prices.perPound && {
    q: 'How many morels are in a pound?',
    a: `${prices.perPound.source} tells buyers to expect about ${prices.perPound.low} to ${prices.perPound.high} fresh morels per pound. Sizes vary with each harvest, so the count is a guide.`,
  },
  {
    q: 'How much do buyers pay morel pickers?',
    a: pickers
      ? `The dated reports we found put prices paid to pickers at ${span(pickers)} a pound for fresh morels. The figure changes by the week within a season, and it is below the retail price.`
      : 'We found no dated, sourced report of what buyers pay pickers per pound, so this page gives no figure. Picker prices are set during the season and change by the week.',
  },
  {
    q: 'Can I sell the morels I find?',
    a: `It depends on the state and on who you sell to. We found written rules for ${prices.rules.length} states, listed on this page. Many of them require wild mushrooms sold to restaurants or stores to be identified by an approved or certified person. Ask your state food safety agency before you sell.`,
  },
  {
    q: 'Does this page show Amazon prices?',
    a: 'No. Amazon prices change by the hour. The price check uses specialty food and wild mushroom sellers, and each row links to the page the price was read from.',
  },
  {
    q: 'How current are these morel prices?',
    a: `Every listing price was read from the seller's own page on ${checked}. Reported in-person prices carry the season they refer to. Prices move through the spring season, so treat the ranges as a guide and not as a quote.`,
  },
].filter(Boolean) as { q: string; a: string }[]

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { type: 'article', title: TITLE, description: DESCRIPTION, url: PAGE_URL },
}

const schemaData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${PAGE_URL}#article`,
      url: PAGE_URL,
      headline: TITLE,
      description: DESCRIPTION,
      datePublished: '2026-12-23',
      dateModified: prices.checked,
      inLanguage: 'en-US',
      author: { '@type': 'Organization', '@id': ORG_ID, name: 'Mushroom Identifiers', url: 'https://mushroomidentifiers.com/' },
      publisher: { '@type': 'Organization', '@id': ORG_ID, name: 'Mushroom Identifiers', url: 'https://mushroomidentifiers.com/' },
      mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
    },
    {
      '@type': 'Dataset',
      '@id': `${PAGE_URL}#dataset`,
      name: 'Morel mushroom prices in the United States',
      description: `${prices.retail.length} listed prices for fresh, dried and frozen morels at ${sellers} US sellers, read on ${checked}, with ${prices.reported.length} dated reports of in-person prices and written selling rules for ${prices.rules.length} states.`,
      url: PAGE_URL,
      creator: { '@type': 'Organization', '@id': ORG_ID, name: 'Mushroom Identifiers' },
      dateModified: prices.checked,
      temporalCoverage: prices.checked,
      spatialCoverage: { '@type': 'Place', name: 'United States' },
      variableMeasured: ['Listed price in US dollars', 'Pack size', 'Price per pound', 'In stock on the check date'],
      keywords: ['morel mushroom price', 'morel price per pound', 'dried morel price', 'fresh morel price'],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mushroomidentifiers.com/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://mushroomidentifiers.com/blog' },
        { '@type': 'ListItem', position: 3, name: 'Morel Mushroom Price per Pound', item: PAGE_URL },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}

/* ── Layout primitives ── */
const Section = ({ children }: { children: React.ReactNode }) => <section className="mb-10">{children}</section>
const H2 = ({ id, children }: { id?: string; children: React.ReactNode }) => (
  <h2 id={id} className="font-playfair text-2xl md:text-3xl font-bold mb-4 mt-2" style={{ color: 'var(--text-primary)' }}>{children}</h2>
)
const H3 = ({ children }: { children: React.ReactNode }) => (
  <h3 className="font-playfair text-lg font-bold mb-2 mt-5" style={{ color: 'var(--text-primary)' }}>{children}</h3>
)
const P = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>{children}</p>
)
const B = ({ children }: { children: React.ReactNode }) => <strong style={{ color: 'var(--text-primary)' }}>{children}</strong>
const A = ({ href, children, sponsored }: { href: string; children: React.ReactNode; sponsored?: boolean }) =>
  href.startsWith('/') ? (
    <Link href={href} className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{children}</Link>
  ) : (
    <a href={href} target="_blank" rel={sponsored ? 'noopener sponsored nofollow' : 'noopener nofollow'} className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{children}</a>
  )
const td = 'p-3 align-top'
const strong: React.CSSProperties = { color: 'var(--text-primary)', fontWeight: 600 }
const Th = ({ children }: { children: React.ReactNode }) => (
  <th className="text-left p-3 font-semibold whitespace-nowrap" style={{ color: 'var(--accent)' }}>{children}</th>
)
const Table = ({ head, children }: { head: string[]; children: React.ReactNode }) => (
  <div className="rounded-2xl overflow-x-auto mb-4" style={{ border: '1px solid var(--border)' }}>
    <table className="w-full text-sm">
      <thead>
        <tr style={{ background: 'var(--bg-card)' }}>{head.map((h) => <Th key={h}>{h}</Th>)}</tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
)
const Row = ({ children }: { children: React.ReactNode }) => (
  <tr style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}>{children}</tr>
)
const detail = (r: RetailRow) => [r.kind, r.origin, r.note].filter(Boolean).join(', ')

const ListingTable = ({ rows }: { rows: RetailRow[] }) => (
  <Table head={['Seller', 'Product', 'Pack', 'Listed price', 'Per pound', 'In stock']}>
    {rows.map((r, i) => (
      <Row key={`${r.line}-${r.oz}-${i}`}>
        <td className={td}><A href={r.url}>{r.seller}</A></td>
        <td className={td}>{r.product}{detail(r) ? ` (${detail(r)})` : ''}</td>
        <td className={`${td} whitespace-nowrap`}>{r.pack}</td>
        <td className={`${td} whitespace-nowrap`}>{usd(r.price)}</td>
        <td className={`${td} whitespace-nowrap`} style={strong}>{usd(r.perLb)}</td>
        <td className={td}>{r.inStock === true ? 'Yes' : r.inStock === false ? 'No' : 'Not shown'}</td>
      </Row>
    ))}
  </Table>
)

const FactList = ({ topic }: { topic: string }) => (
  <ul className="space-y-2 text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
    {factsOf(topic).map((f) => (
      <li key={f.statement}>{f.statement} Source: <A href={f.url}>{f.source}</A>.</li>
    ))}
  </ul>
)

export default function MorelMushroomPricePage() {
  const amazonDried = amazonUrl({ title: 'Dried morel mushrooms', by: '', note: '', search: 'dried morel mushrooms' }, 'text-morel-mushroom-price')
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />

      <div className="min-h-screen pt-24 pb-20" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-10 items-start">
            <article className="min-w-0 flex-1 max-w-4xl">
              <nav className="flex items-center gap-2 text-xs mb-8 flex-wrap" style={{ color: 'var(--text-faint)' }}>
                <Link href="/" className="hover:underline" style={{ color: 'var(--accent)' }}>Home</Link>
                <span>/</span>
                <Link href="/blog" className="hover:underline" style={{ color: 'var(--accent)' }}>Blog</Link>
                <span>/</span>
                <span>Morel Mushroom Price</span>
              </nav>

              <div className="mb-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold" style={{ background: 'var(--accent-bg)', color: 'var(--accent)' }}>Price Check</span>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold" style={{ background: 'var(--accent-bg)', color: 'var(--accent)' }}>Checked {checkedShort}</span>
                </div>
                <h1 className="font-playfair text-3xl md:text-5xl font-bold leading-tight mb-4" style={{ color: 'var(--text-primary)' }}>
                  Morel Mushroom Price per Pound: Price Check and Calculator
                </h1>
                <AuthorBlock updatedAt={checkedShort} />
                <LiveViewCount slug={SLUG} className="mb-2" />
                <P>
                  <B>On {checked}, {lead} at {sellers} US specialty sellers.</B>{' '}
                  We read {prices.retail.length} listings from the sellers&apos; own pages and worked each one out per pound.{local ? ` Dated reports from stores and festival markets put fresh morels at ${span(local)} a pound.` : ''} The calculator below turns any weight into a price range, and every number links to its source.
                </P>
              </div>

              <div className="rounded-2xl p-5 mb-2" style={{ background: 'var(--accent-bg)', border: '1px solid var(--border-hover)' }}>
                <h3 className="font-playfair text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Key Takeaways</h3>
                <ul className="space-y-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                  {dried && <li><B>Dried morels:</B> {span(dried)} a pound across {dried.n} listings. The middle price is {usd(dried.median)}.</li>}
                  {fresh && <li><B>Fresh morels:</B> {span(fresh)} a pound across {fresh.n} listings. The middle price is {usd(fresh.median)}.</li>}
                  {frozen && <li><B>Frozen morels:</B> {span(frozen)} a pound at {sellersOf('frozen') === 1 ? 'the one seller that listed them' : `${sellersOf('frozen')} sellers`}.</li>}
                  {local && <li><B>In person:</B> {span(local)} a pound in {local.n} dated reports from stores and festival markets.</li>}
                  {freshInStockAllFarmed && <li><B>In {checkedMonth}:</B> the only fresh morels in stock were farm raised. Every other fresh listing was sold out.</li>}
                  {packPairs.length > 1 && <li><B>Pack size:</B> the one pound pack cost less per pound than the smallest pack in {cheaperByPound.length} of {packPairs.length} dried product lines.</li>}
                  <li>These are listed prices on one date, not a quote. Prices move every week of the spring season.</li>
                </ul>
              </div>

              <Section>
                <H2 id="calculator">How Much Are Your Morels Worth?</H2>
                <P>
                  <B>Enter a weight and the calculator multiplies it by the lowest, middle and highest price per pound in the price check.</B> It shows online seller prices and in-person prices separately, because the same pound of morels sells for a different amount in each place.
                </P>
                <MorelPriceClient />
              </Section>

              <PrimeBanner sub="top-morel-mushroom-price" />

              <Section>
                <H2 id="per-pound">How Much Do Morel Mushrooms Cost per Pound?</H2>
                <P>
                  <B>The table sums up every listing by form.</B> Price per pound is the listed price divided by the pack weight. Shipping is not included.
                </P>
                <Table head={['Form', 'Listings', 'Sellers', 'Lowest per pound', 'Middle', 'Highest per pound']}>
                  {([['Dried morels', 'dried', dried], ['Fresh morels', 'fresh', fresh], ['Frozen morels', 'frozen', frozen]] as const).map(([name, form, r]) => r && (
                    <Row key={name}>
                      <td className={td} style={strong}>{name}</td>
                      <td className={td}>{r.n}</td>
                      <td className={td}>{sellersOf(form)}</td>
                      <td className={td}>{usd(r.low)}</td>
                      <td className={td}>{usd(r.median)}</td>
                      <td className={td}>{usd(r.high)}</td>
                    </Row>
                  ))}
                </Table>
                {freshBehindDried && dried && ratio && fresh && (
                  <P>
                    {dried.median < freshBehindDried.low
                      ? `One finding stands out. A pound of dried morels at the middle listed price (${usd(dried.median)}) costs less than the fresh morels it is made from. Sellers say one dried pound takes ${ratio.low} to ${ratio.high} pounds of fresh morels, which would cost ${span(freshBehindDried)} at the middle fresh price of ${usd(fresh.median)}.`
                      : `Sellers say one dried pound takes ${ratio.low} to ${ratio.high} pounds of fresh morels. At the middle fresh price of ${usd(fresh.median)}, that is ${span(freshBehindDried)} of fresh morels behind a dried pound listed at a middle price of ${usd(dried.median)}.`}
                  </P>
                )}
              </Section>

              {dried && (
                <Section>
                  <H2 id="dried">Dried Morel Mushroom Prices</H2>
                  <P>
                    <B>Dried morels ran from {usd(dried.low)} to {usd(dried.high)} a pound across {sellersOf('dried')} sellers.</B> Dried morels are sold all year, so this is the price most buyers meet outside spring. The lowest rows are sale prices and the highest are packs of an ounce or less.
                  </P>
                  <ListingTable rows={byForm('dried')} />
                  {packPairs.length > 1 && (
                    <>
                      <H3>Does a bigger pack cost less per pound?</H3>
                      <P>
                        <B>In {cheaperByPound.length} of {packPairs.length} product lines the one pound pack cost less per pound than the smallest pack.</B> The middle saving was {pct(middleSaving)}. The table compares packs of the same product from the same seller.
                      </P>
                      <Table head={['Product line', 'Smallest pack', 'Per pound', 'One pound pack', 'Saving per pound']}>
                        {packPairs.map((p) => (
                          <Row key={p.line}>
                            <td className={td} style={strong}>{p.line}</td>
                            <td className={`${td} whitespace-nowrap`}>{p.small.pack} at {usd(p.small.price)}</td>
                            <td className={td}>{usd(p.small.perLb)}</td>
                            <td className={td}>{usd(p.pound.perLb)}</td>
                            <td className={td} style={strong}>{p.saving > 0.005 ? pct(p.saving) : 'None'}</td>
                          </Row>
                        ))}
                      </Table>
                    </>
                  )}
                  <P>
                    Amazon also lists <A href={amazonDried} sponsored>dried morel mushrooms</A>. We do not show Amazon prices here because they change by the hour.
                  </P>
                </Section>
              )}

              {fresh && (
                <Section>
                  <H2 id="fresh">Fresh Morel Mushroom Prices</H2>
                  <P>
                    <B>Fresh morels were listed at {usd(fresh.low)} to {usd(fresh.high)} a pound.</B>{' '}
                    {freshInStockAllFarmed && freshSoldOut.length > 0
                      ? `Only ${freshInStock.length} of the ${fresh.n} fresh listings were in stock on the check date, and all of them were farm raised morels at ${perLbSpan(freshInStock)} a pound. The other ${freshSoldOut.length} listings were sold out, with prices of ${perLbSpan(freshSoldOut)} a pound still shown on the page.`
                      : 'Fresh morels are a spring product. The in stock column shows which listings could be bought on the check date.'}
                  </P>
                  <ListingTable rows={byForm('fresh')} />
                  <P>
                    Wild fresh morels come back in spring. The <A href="/morel-mushroom-map">morel mushroom map</A> shows the weeks the season reaches each state.
                  </P>
                </Section>
              )}

              {frozen && (
                <Section>
                  <H2 id="frozen">Frozen Morel Mushroom Prices</H2>
                  <P>
                    <B>Frozen morels were listed at {span(frozen)} a pound.</B> {sellersOf('frozen') === 1 ? 'Only one seller in the check listed them, in packs of two pounds and up, so this is one price and not a market range.' : ''}
                  </P>
                  <ListingTable rows={byForm('frozen')} />
                </Section>
              )}

              <PrimeBanner sub="mid-morel-mushroom-price" />

              {prices.reported.length > 0 && (
                <Section>
                  <H2 id="local">What Do Morels Sell For in Stores and at Markets?</H2>
                  <P>
                    <B>{local ? `Dated reports put in-person prices for fresh morels at ${span(local)} a pound.` : 'These are dated reports of in-person prices.'}</B>{' '}
                    They come from news outlets and name the place and the season. None of them is from this winter, because wild morels are not on sale in {checkedMonth}.
                  </P>
                  <Table head={['Place', 'Season', 'Price reported', 'Kind of price', 'Source']}>
                    {prices.reported.map((r) => (
                      <Row key={`${r.url}-${r.low}`}>
                        <td className={td} style={strong}>{r.place}</td>
                        <td className={td}>{r.date}</td>
                        <td className={td}>{r.text}</td>
                        <td className={td}>{r.kind}</td>
                        <td className={td}><A href={r.url}>{r.source}</A></td>
                      </Row>
                    ))}
                  </Table>
                  {!pickers && (
                    <P>
                      We looked for what buyers pay pickers per pound and found no dated report we could source, so this page gives no picker price. A figure without a date and a named place did not go into the tables.
                    </P>
                  )}
                </Section>
              )}

              {prices.facts.length > 0 && (
                <Section>
                  <H2 id="why">Why Are Morel Mushrooms So Expensive?</H2>
                  <P>
                    <B>Morels are costly because most are still picked wild in a short season, they do not keep, and farming them is not yet a steady business in the United States.</B> Each point below is what a named source says.
                  </P>
                  {factsOf('season').length > 0 && (<><H3>A short season that depends on weather</H3><FactList topic="season" /></>)}
                  {factsOf('keeping').length > 0 && (<><H3>Fresh morels do not keep</H3><FactList topic="keeping" /></>)}
                  {factsOf('farming').length > 0 && (<><H3>Farming morels is still new</H3><FactList topic="farming" /></>)}
                  {factsOf('drying').length > 0 && (<><H3>Drying removes most of the weight</H3><FactList topic="drying" /></>)}
                </Section>
              )}

              {prices.rules.length > 0 && (
                <Section>
                  <H2 id="selling">Can You Legally Sell Morels You Pick?</H2>
                  <P>
                    <B>In many states wild mushrooms must be checked by an approved identifier before a store or restaurant can sell them.</B> We found written rules for {prices.rules.length} states and summed each one up from the state or university page it links to. A state missing from the table may still have a rule, so ask its food safety agency. This is a summary, not legal advice.
                  </P>
                  <Table head={['State', 'What the rule says', 'Source']}>
                    {prices.rules.map((r) => (
                      <Row key={r.state}>
                        <td className={td} style={strong}>{r.state}</td>
                        <td className={td}>{r.rule}</td>
                        <td className={td}><A href={r.url}>{r.source}</A></td>
                      </Row>
                    ))}
                  </Table>
                  <div className="not-prose"><IdentifyBanner /></div>
                </Section>
              )}

              <Section>
                <H2 id="method">How Was This Price Check Done?</H2>
                <P>
                  <B>We opened each seller&apos;s morel page on {checked} and recorded the product, the pack size and the listed price.</B> Price per pound is the price divided by the pack weight in ounces, times 16. Every pack size is its own row.
                </P>
                <ul className="space-y-2 text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
                  <li><B>Included:</B> US specialty food and wild mushroom sellers that price in US dollars.</li>
                  <li><B>Left out:</B> Amazon, Walmart, eBay, Etsy and other marketplaces, and any page that blocked us or showed no price.</li>
                  <li><B>Not in the price:</B> shipping, which can be large for fresh morels sent overnight.</li>
                  <li><B>Listed is not sold:</B> a listing shows what a seller asks, not what buyers paid.</li>
                  <li><B>Sale prices:</B> where a seller showed a sale price, the table uses it and says so.</li>
                  <li><B>Sellers with many rows:</B> a seller with many pack sizes has more rows, which pulls the middle price toward that seller.</li>
                  <li><B>Season:</B> the check was done in {checkedMonth}. Fresh prices are best read again in April and May, when the wild season is on.</li>
                </ul>
              </Section>

              <Section>
                <H2 id="faq">Frequently Asked Questions</H2>
                <div className="space-y-4">
                  {FAQ.map((f) => (
                    <div key={f.q} className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                      <h3 className="font-playfair font-bold text-base mb-2" style={{ color: 'var(--text-primary)' }}>{f.q}</h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{f.a}</p>
                    </div>
                  ))}
                </div>
              </Section>

              <Section>
                <H2 id="safety">Final Safety Reminder</H2>
                <P>
                  A price is only worth anything if the mushroom is a true morel. False morels grow in the same woods in the same weeks and have caused poisonings. Slice every morel from top to bottom, compare it with the <A href="/morchella-esculenta">true morel identification guide</A> and the <A href="/gyromitra-esculenta">false morel guide</A>, run your photos through the <A href="/">free mushroom identifier</A>, and have a local expert confirm a find before anyone eats or sells it.
                </P>
              </Section>

              <ChartLinks slug={SLUG} />
              <PrimeBanner sub="end-morel-mushroom-price" />
              <RelatedPosts currentSlug={SLUG} />
              <ViewTracker slug={SLUG} />
              <BlogComments slug={SLUG} />
            </article>
            <BlogSidebar />
          </div>
        </div>
      </div>
    </>
  )
}

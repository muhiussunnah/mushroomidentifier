/* Lion's mane side effects outside the FDA file: what the human trials recorded and what doctors have published as case reports.
   Each row was read on 2027-01-01 at the URL in the row: the open full text on PMC where `full` is true, the PubMed summary otherwise.
   Raw copies: data/gems7/su/pmc/, data/gems7/su/pubmed-abstracts.json. Searches: pubmed-search-lm-trials.json, pubmed-search-lm-cases.json. */
const PMC = 'https://pmc.ncbi.nlm.nih.gov/articles/'
const PM = 'https://pubmed.ncbi.nlm.nih.gov/'
export const REVIEW = PMC + 'PMC12434001/'
export const MSK = 'https://www.mskcc.org/cancer-care/integrative-medicine/herbs/lions-mane-mushroom'
export const FDA_CAERS = 'https://www.fda.gov/food/compliance-enforcement-food/cfsan-adverse-event-reporting-system-caers'
export const OPENFDA = 'https://open.fda.gov/apis/food/event/'
export const FDA_REPORT = 'https://www.fda.gov/food/dietary-supplements/how-report-problem-dietary-supplements'

/** n = people who took part. `events` quotes what the paper says about side effects. `none` = the paper reports no event on lion's mane, `some` = it reports at least one, `silent` = the text we could read says nothing. */
export type TrialAe = { id: string; year: number; n: number; who: string; amount: string; len: string; events: string; kind: 'none' | 'some' | 'silent'; full: boolean; u: string }
export const TRIAL_AE: TrialAe[] = [
  { id: 'li2020', year: 2020, n: 49, who: "People with mild Alzheimer's disease", amount: '1,050 mg of mycelium a day', len: '49 weeks', events: 'Four people dropped out over side effects: three on lion\'s mane (belly discomfort, nausea, skin rash) and one on placebo (nausea). The paper puts the rate at 8.2% and says it could not tell whether lion\'s mane was the cause.', kind: 'some', full: true, u: PMC + 'PMC7283924/' },
  { id: 'gen-z', year: 2026, n: 84, who: 'Women 18 to 26 with stress or anxiety', amount: '1.8 g a day, alone or with reishi', len: '28 days', events: '50 events were reported by 31 women across all three groups. No event was significantly more common on the mushrooms than on placebo. The one dropout, for headache, was on placebo.', kind: 'some', full: true, u: PMC + 'PMC13727649/' },
  { id: 'mori2009', year: 2009, n: 30, who: 'Adults 50 to 80 with mild memory trouble', amount: '3 g of powder a day', len: '16 weeks', events: 'The summary says laboratory tests showed no adverse effect. A 2025 review of the full paper counts mild stomach discomfort and diarrhea in 7 people on lion\'s mane and 6 on placebo.', kind: 'some', full: false, u: PM + '18844328/' },
  { id: 'fn2026', year: 2026, n: 109, who: 'Adults 40 to 75 who felt their thinking had slipped', amount: '2 g a day', len: '8 weeks', events: 'No event in the lion\'s mane group. Three in the placebo group: two cases of dizziness and one headache.', kind: 'none', full: true, u: PMC + 'PMC13876495/' },
  { id: 'lamonica', year: 2023, n: 40, who: 'Healthy adults, each tried all three drinks', amount: '1 g, once', len: '2 hours', events: 'No event after lion\'s mane. Two after a caffeine-containing tea extract (dry mouth, tremors) and one after placebo (headache).', kind: 'none', full: true, u: PMC + 'PMC10745489/' },
  { id: 'pilot2026', year: 2026, n: 10, who: 'Healthy adults 18 to 55, no placebo group', amount: '2 g a day', len: '28 days', events: 'The paper says no adverse effects were reported or observed.', kind: 'none', full: true, u: PMC + 'PMC13666732/' },
  { id: 'docherty', year: 2023, n: 41, who: 'Healthy adults 18 to 45', amount: '1.8 g a day', len: '28 days', events: 'People were asked to report any adverse health outcome. The paper lists none.', kind: 'silent', full: true, u: PMC + 'PMC10675414/' },
  { id: 'xie', year: 2021, n: 13, who: 'Healthy adults, no placebo group', amount: '3 g a day', len: '7 days', events: 'The paper does not mention side effects.', kind: 'silent', full: true, u: PMC + 'PMC8004025/' },
  { id: 'acute2025', year: 2025, n: 18, who: 'Healthy adults 18 to 35', amount: '3 g of 10:1 extract, once', len: '90 minutes', events: 'The paper does not mention side effects.', kind: 'silent', full: true, u: PMC + 'PMC12018234/' },
  { id: 'saitsu', year: 2019, n: 31, who: 'Adults over 50', amount: '3.2 g a day', len: '12 weeks', events: 'The summary calls the intake safe and gives no detail. People and amount are as the 2025 review reports them.', kind: 'silent', full: false, u: PM + '31413233/' },
  { id: 'nagano', year: 2010, n: 30, who: 'Women', amount: '2 g a day in cookies', len: '4 weeks', events: 'Not in the summary. The 2025 review notes one woman with more frequent periods, who was left out of the analysis. The amount is from the same review.', kind: 'silent', full: false, u: PM + '20834180/' },
  { id: 'grozier', year: 2022, n: 24, who: 'College-age adults', amount: '10 g a day in muffins', len: '4 weeks', events: 'Not in the summary.', kind: 'silent', full: false, u: PM + '36582308/' },
]

export type CaseRep = { id: string; year: number; what: string; who: string; took: string; end: string; limit: string; s: string; u: string }
export const CASES: CaseRep[] = [
  { id: 'ards', year: 2003, what: 'Severe lung inflammation (acute respiratory distress syndrome)', who: 'Man, 63, Japan', took: "A lion's mane extract sold as a diet food, for four months", end: 'He needed a ventilator and recovered on steroids. A blood cell test reacted strongly to the extract.', limit: 'One person. The authors call it the first report to suggest a link.', s: 'Nakatsugawa and others, Intern Med 2003', u: PM + '14714963/' },
  { id: 'skin', year: 1999, what: 'Allergic contact dermatitis at work', who: 'A worker. Details are not in the PubMed record', took: 'Skin contact at work, by the title', end: 'Not in the PubMed record.', limit: 'PubMed holds only the title of this report.', s: 'Maes and others, Contact Dermatitis 1999', u: PM + '10344494/' },
  { id: 'liver', year: 2025, what: 'Liver cell damage and blocked bile flow', who: 'Woman, 43, with colorectal cancer that had spread to the liver', took: "Three capsules a day of a powder with Agaricus blazei and lion's mane", end: 'Chemotherapy was put on hold. Liver tests improved after she stopped the capsules.', limit: 'The authors link it to the Agaricus blazei in the product. She also had liver tumors.', s: 'Strobbe and others, J Oncol Pharm Pract 2025', u: PM + '39223928/' },
]

export const TRIAL_PEOPLE = TRIAL_AE.reduce((a, t) => a + t.n, 0)

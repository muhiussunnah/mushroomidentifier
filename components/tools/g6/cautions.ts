/* Published cautions for the mushrooms used in coffee and supplements.
   Read on 2027-01-01 at the source named in each row. MSK = Memorial Sloan Kettering, About Herbs. */
const MSK = 'https://www.mskcc.org/cancer-care/integrative-medicine/herbs/'
const PM = 'https://pubmed.ncbi.nlm.nih.gov/'
export const CHECKED = '2027-01-01'
export const MUSH: Record<string, string> = { reishi: 'Reishi', chaga: 'Chaga', cordyceps: 'Cordyceps', lion: "Lion's mane", turkey: 'Turkey tail', maitake: 'Maitake', shiitake: 'Shiitake' }
export type Caution = { m: string; t: string; ev: string; s: string; u: string }
export type Topic = { key: string; label: string; rows: Caution[]; plus?: string }
export const TOPICS: Topic[] = [
  { key: 'thinner', label: 'Blood thinner or aspirin-type medicine', rows: [
    { m: 'reishi', t: 'Can increase bleeding risk with anticoagulants and antiplatelet drugs. A 4-week placebo trial in 40 healthy adults saw no change in clotting tests.', ev: 'Cited interaction, plus a trial that found none', s: 'MSK', u: MSK + 'reishi-mushroom' },
    { m: 'cordyceps', t: 'May add to the effect of blood thinners. One person bled for longer after a tooth was pulled.', ev: 'Lab studies and one case', s: 'MSK', u: MSK + 'cordyceps' },
    { m: 'chaga', t: 'May increase bleeding risk with blood thinners. The page says the meaning for people is not known.', ev: 'Mouse study', s: 'MSK', u: MSK + 'chaga-mushroom' },
    { m: 'maitake', t: 'Raised the INR blood test in a person on warfarin.', ev: 'One case', s: 'MSK', u: MSK + 'maitake' }] },
  { key: 'surgery', label: 'Surgery or dental work coming up', rows: [
    { m: 'cordyceps', t: 'A 2022 review ties it loosely to surgical bleeding and says to stop supplements you do not need two weeks before surgery.', ev: 'Review and one dental case', s: 'Baylor Proceedings', u: PM + '36304597/' },
    { m: 'reishi', t: 'May lengthen clotting tests. In the 40-person trial it did not.', ev: 'Mixed', s: 'MSK', u: MSK + 'reishi-mushroom' }],
    plus: 'One case report describes bleeding after bowel surgery in a man who drank a six-mushroom coffee every day. He also took ginkgo and had low clotting factor XI.' },
  { key: 'sugar', label: 'Diabetes medicine or insulin', rows: [
    { m: 'maitake', t: 'Can add to the effect of blood sugar medicine, so sugar may drop too low.', ev: 'Small study in type 2 diabetes', s: 'MSK', u: MSK + 'maitake' },
    { m: 'cordyceps', t: 'May add to blood sugar medicine or insulin.', ev: 'Lab studies', s: 'MSK', u: MSK + 'cordyceps' },
    { m: 'chaga', t: 'May add to blood sugar medicine.', ev: 'Lab studies', s: 'MSK', u: MSK + 'chaga-mushroom' }] },
  { key: 'kidney', label: 'Kidney disease or kidney stones', rows: [
    { m: 'chaga', t: 'Very high in oxalate. Three published cases of kidney failure followed large daily amounts of chaga powder, such as 10 to 15 grams a day for 3 months.', ev: 'Three case reports', s: 'Medicine (Baltimore)', u: PM + '35451393/' }] },
  { key: 'liver', label: 'Liver disease, or a medicine that is hard on the liver', rows: [
    { m: 'reishi', t: 'Liver injury has been reported with powdered reishi, once fatal.', ev: 'Case reports', s: 'MSK', u: MSK + 'reishi-mushroom' },
    { m: 'reishi', t: 'Liver injury in a woman, 59, who took a mushroom complex with reishi and 3,000 mg of acetaminophen a day.', ev: 'One case', s: 'Am J Gastroenterol 2025, abstract S5705', u: 'https://doi.org/10.14309/01.ajg.0001150280.87067.9c' }],
    plus: 'Three meeting abstracts from 2024 and 2025 describe liver injury in people who had started mushroom coffee. See the case table below.' },
  { key: 'immune', label: 'Transplant or immune-suppressing medicine', rows: [
    { m: 'reishi', t: 'May not be right for you, because it can raise immune activity.', ev: 'Small study in cancer patients', s: 'MSK', u: MSK + 'reishi-mushroom' }] },
  { key: 'chemo', label: 'Chemotherapy or other cancer treatment', rows: [
    { m: 'reishi', t: 'May in theory work against drugs that rely on free radicals. Spore powder can raise the tumor marker CA72-4 and confuse tests.', ev: 'Theory and case reports', s: 'MSK', u: MSK + 'reishi-mushroom' },
    { m: 'cordyceps', t: 'Should not be used by people with myelogenous-type cancers.', ev: 'Animal studies', s: 'MSK', u: MSK + 'cordyceps' },
    { m: 'turkey', t: 'Mild blood and stomach side effects were seen when used with chemotherapy. The chemotherapy itself may be the cause.', ev: 'Trial in colorectal cancer', s: 'MSK', u: MSK + 'coriolus-versicolor' }] },
  { key: 'pregnant', label: 'Pregnant or breastfeeding', rows: [
    { m: 'turkey', t: 'Avoid until safety data exist.', ev: 'Precaution, no data', s: 'MSK', u: MSK + 'coriolus-versicolor' }],
    plus: 'The FDA tells people who are pregnant or breastfeeding to ask their own clinician about caffeine, and mushroom coffee still has it.' },
  { key: 'skin', label: 'Past rash or allergy from mushrooms', rows: [
    { m: 'shiitake', t: 'Can cause a whip-like rash. A 2026 report describes it after mushroom coffee.', ev: 'Case reports', s: 'MSK', u: MSK + 'shiitake-mushroom' },
    { m: 'lion', t: 'Skin rash, nausea and belly discomfort made four people leave one trial.', ev: 'Clinical trial', s: 'Front Aging Neurosci', u: PM + '32581767/' },
    { m: 'reishi', t: 'May trigger or worsen autoimmune skin disease. Cause not settled.', ev: 'Reports', s: 'MSK', u: MSK + 'reishi-mushroom' }] },
  { key: 'caffeine', label: 'Caffeine sensitivity, heart rhythm trouble or poor sleep', rows: [],
    plus: 'No mushroom caution here. The coffee itself can cause a fast heartbeat, higher blood pressure, poor sleep, anxiety, upset stomach and headache, says the FDA.' },
]
export type Case = { what: string; who: string; use: string; other: string; end: string; s: string; u: string }
export const COFFEE_CASES: Case[] = [
  { what: 'Liver failure', who: 'Man, 35', use: 'New mushroom coffee for two weeks', other: 'Obesity and a history of substance use. The biopsy also raised autoimmune hepatitis.', end: 'Liver transplant, later died after infections', s: 'Am J Gastroenterol 2024, abstract S4676', u: 'https://doi.org/10.14309/01.ajg.0001048072.55049.e5' },
  { what: 'Liver injury', who: 'Man, 63', use: '1 to 2 cups a day for a month', other: 'Had just started a statin. The authors could not tell the two apart.', end: 'Recovered', s: 'Am J Gastroenterol 2025, abstract S5612', u: 'https://doi.org/10.14309/01.ajg.0001149908.89615.a4' },
  { what: 'Acute hepatitis', who: 'Man, 51', use: 'Every day for 3 weeks', other: 'Severe fatty liver on the scan, plus other risk factors.', end: 'Liver tests normal within about a month', s: 'Am J Gastroenterol 2025, abstract S5743', u: 'https://doi.org/10.14309/01.ajg.0001150432.88043.5a' },
  { what: 'Blocked bile flow in the liver', who: 'Man, 19', use: 'Coffee with reishi extract for about a year', other: 'Older hepatitis B scarring and a 20 kg weight loss.', end: 'Recovered after stopping', s: 'AME Medical Journal 2022', u: 'https://amj.amegroups.org/article/view/7170/html' },
  { what: 'Bleeding after bowel surgery', who: 'Man, 62', use: 'Every day for two months', other: 'Also took ginkgo. Clotting factor XI was low.', end: 'No more bleeding after stopping both', s: 'Gastrointestinal Disorders 2026', u: 'https://www.mdpi.com/2624-5647/8/1/3' },
  { what: 'Whip-like shiitake rash', who: 'Not in the public summary', use: 'Mushroom coffee', other: 'Only the title is public.', end: 'Not stated', s: 'Int J Dermatol 2026', u: PM + '42231050/' },
]

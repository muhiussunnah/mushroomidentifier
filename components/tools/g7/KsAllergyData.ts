/* Shared by /mushroom-allergy (server page and client guide). Plain module. Sources saved in data/gems7/ks/allergy/, read 2027-01-01. */

export const ALLERGY_CHECKED = '2027-01-01'

export const AS = {
  aaaai: 'https://www.aaaai.org/conditions-treatments/allergies/anaphylaxis',
  acaai: 'https://acaai.org/allergies/allergic-conditions/food/',
  fda: 'https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies',
  fare: 'https://www.foodallergy.org/resources/anaphylaxis',
  merckHp: 'https://www.merckmanuals.com/professional/pulmonary-disorders/interstitial-lung-diseases/hypersensitivity-pneumonitis',
  merckPoison: 'https://www.merckmanuals.com/professional/injuries-poisoning/poisoning/mushroom-poisoning',
  ali: 'https://pubmed.ncbi.nlm.nih.gov/39282616/',
  xing: 'https://pubmed.ncbi.nlm.nih.gov/36249419/',
  koivikko: 'https://pubmed.ncbi.nlm.nih.gov/3278649/',
  lehrer: 'https://pubmed.ncbi.nlm.nih.gov/8074266/',
  helbling: 'https://pubmed.ncbi.nlm.nih.gov/9819305/',
  herrera: 'https://pubmed.ncbi.nlm.nih.gov/16698676/',
  gabriel: 'https://pubmed.ncbi.nlm.nih.gov/25750856/',
  dauby: 'https://pubmed.ncbi.nlm.nih.gov/12269655/',
  gauld: 'https://pubmed.ncbi.nlm.nih.gov/38178177/',
  oneil: 'https://pubmed.ncbi.nlm.nih.gov/2253084/',
  cardona: 'https://pubmed.ncbi.nlm.nih.gov/41357252/',
  sanderson: 'https://pubmed.ncbi.nlm.nih.gov/1463031/',
  kamm: 'https://pubmed.ncbi.nlm.nih.gov/2030812/',
  stolz: 'https://pubmed.ncbi.nlm.nih.gov/943808/',
  bogart: 'https://pubmed.ncbi.nlm.nih.gov/8326995/',
  tanaka: 'https://pubmed.ncbi.nlm.nih.gov/11778790/',
  nguyen: 'https://pubmed.ncbi.nlm.nih.gov/28054338/',
  boels: 'https://pubmed.ncbi.nlm.nih.gov/35404185/',
  stephany: 'https://pubmed.ncbi.nlm.nih.gov/27566177/',
  maruthappu: 'https://pubmed.ncbi.nlm.nih.gov/34194772/',
  nakamura: 'https://pubmed.ncbi.nlm.nih.gov/1395630/',
}

export type Pattern = { k: string; l: string; head: string; urgent: boolean; t: string; src: { t: string; u: string }[] }

/* What each pattern is called in the sources. Wording is ours; timings and counts are the sources'. */
export const PATTERNS: Pattern[] = [
  { k: 'fast', l: 'Hives, swelling, wheezing or faintness within minutes to 2 hours of eating', urgent: true, head: 'Sources describe this as the immediate (IgE) food allergy pattern',
    t: 'The American College of Allergy, Asthma and Immunology says most food allergy symptoms occur within two hours of eating and often start within minutes. Anaphylaxis typically starts within 5 to 30 minutes, says the American Academy of Allergy, Asthma and Immunology. In the case reports below, reactions to eaten mushrooms began between 10 minutes and 2 hours after the meal.',
    src: [{ t: 'ACAAI', u: AS.acaai }, { t: 'AAAAI', u: AS.aaaai }] },
  { k: 'mouth', l: 'Itchy mouth or throat right after raw or lightly cooked mushroom', urgent: false, head: 'This resembles the oral allergy pattern reported in people with mold allergy',
    t: 'Two case reports describe it: symptoms with raw or lightly cooked mushroom and none with cooked or canned mushroom, in patients who were allergic to molds. The authors of the 2024 report note that only a few such cases have ever been reported. Throat tightness can also be the start of a stronger reaction, so it deserves an allergist visit.',
    src: [{ t: 'Dauby 2002', u: AS.dauby }, { t: 'Gauld 2024', u: AS.gauld }] },
  { k: 'streaks', l: 'Itchy, whip-like red streaks 1 to 3 days after eating shiitake', urgent: false, head: 'This matches published descriptions of shiitake dermatitis, which is not a classic allergy',
    t: 'In 59 French cases the rash appeared a median of 48 hours after shiitake and lasted a median of 10 days. It follows raw or undercooked shiitake in most reports and is blamed on lentinan, a compound that heat breaks down. A doctor should still look at any widespread rash.',
    src: [{ t: 'Boels 2022', u: AS.boels }, { t: 'Nguyen 2017', u: AS.nguyen }] },
  { k: 'gut', l: 'Gas, bloating or loose stools, with no skin or breathing signs', urgent: false, head: 'Sources treat this as intolerance, not allergy',
    t: 'Mushrooms are rich in mannitol, a slowly absorbed sugar alcohol that gut bacteria ferment into gas. A few people also lack the enzyme for trehalose, the mushroom sugar. Neither involves the immune system. An allergist or dietitian can tell the two apart.',
    src: [{ t: 'Monash University', u: 'https://www.monashfodmap.com/blog/what-are-polyols/' }, { t: 'Murray 2000', u: 'https://pubmed.ncbi.nlm.nih.gov/10884712/' }] },
  { k: 'vomit', l: 'Repeated vomiting a few hours after eating, with no hives', urgent: true, head: 'Poisoning has to be ruled out first. A rare delayed food reaction (FPIES) is also described',
    t: 'After a wild mushroom, vomiting is treated as poisoning: call Poison Help at 1-800-222-1222. With store mushrooms, a 2025 report describes a child who vomited repeatedly two and a half hours after a supervised mushroom challenge with no detectable IgE, a reaction called food protein-induced enterocolitis. ACAAI says it generally occurs two to six hours after eating the trigger food.',
    src: [{ t: 'Cardona 2025', u: AS.cardona }, { t: 'ACAAI', u: AS.acaai }, { t: 'Merck Manual', u: AS.merckPoison }] },
  { k: 'work', l: 'Cough, fever or breathlessness some hours after working in a mushroom house', urgent: false, head: 'This is how mushroom worker\'s lung is described',
    t: 'It is a hypersensitivity pneumonitis from breathing compost dust or mushroom spores, not a food allergy. At one Florida farm, seven workers were diagnosed between 1982 and 1985 and six had to leave the job. See a doctor who knows occupational lung disease and mention the work.',
    src: [{ t: 'Sanderson 1992', u: AS.sanderson }, { t: 'Merck Manual', u: AS.merckHp }] },
]

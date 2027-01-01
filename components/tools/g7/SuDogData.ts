/* Turkey tail for dogs: every published dog study we could open, what retail listings print, and the legal status.
   Each row was read on 2027-01-01 at the URL in the row. Raw copies: data/gems7/su/ (pmc/, pages/, pubmed-abstracts.json, target-dog-labels.json).
   PubMed searches behind the study list: data/gems7/su/pubmed-search-tt-dogs.json, pubmed-search-tt-dogs-wide.json, pubmed-search-mush-dogs-trials.json. */
export const READ = '2027-01-01'
const PMC = 'https://pmc.ncbi.nlm.nih.gov/articles/'
const PM = 'https://pubmed.ncbi.nlm.nih.gov/'
export const BROWN = PMC + 'PMC3440946/'
export const GEDNEY = PM + '35442554/'
export const WANG = PM + '42799681/'
export const CHAIKIN = PMC + 'PMC6005304/'
export const ARAI = PMC + 'PMC6789882/'
export const MAITAKE = PM + '18196755/'
export const FDA_PET = 'https://www.fda.gov/animal-veterinary/animal-health-literacy/fdas-regulation-pet-food'
export const FR1996 = 'https://www.govinfo.gov/content/pkg/FR-1996-04-22/html/96-9780.htm'
export const NASC = 'https://nasc.cc/nasc-seal/'
export const PENN = 'https://www.vet.upenn.edu/wp-content/uploads/2025/05/hemangiosarcoma.pdf'
export const SEARCH = PM + '?term=' + encodeURIComponent('("coriolus versicolor"[tiab] OR "trametes versicolor"[tiab] OR "turkey tail"[tiab] OR polysaccharopeptide[tiab] OR "polysaccharide-K"[tiab] OR krestin[tiab] OR yunzhi[tiab]) AND (dog[tiab] OR dogs[tiab] OR canine[tiab] OR dogs[mh])')

export type Study = { id: string; year: number; kind: 'Pilot trial' | 'Randomized trial' | 'Feeding trial' | 'Case report'; dogs: number; who: string; product: string; amount: string; compared: string; found: string; paid: string; limit: string; s: string; u: string }
/** `amount` is what the paper says the dogs were given. It is a fact about the study, never a dose for a reader's dog. */
export const STUDIES: Study[] = [
  {
    id: 'brown', year: 2012, kind: 'Pilot trial', dogs: 15, who: 'Dogs with hemangiosarcoma of the spleen, after the spleen was removed. Their owners had declined chemotherapy',
    product: "I'm-Yunity, a PSP extract from cultured turkey tail mycelium", amount: '25, 50 or 100 mg per kg a day, 5 dogs in each group, until death',
    compared: 'The three amounts with each other. No placebo group and no untreated group',
    found: 'Median time until the cancer spread or grew in the belly: 112 days at the highest amount, 30 days at the lowest (P = 0.046). Median survival was 199 days at the highest amount and 117 days at the middle one. The survival curves of the three groups did not differ significantly',
    paid: 'A grant from Chinese Medicine Holdings. The product came from its maker, Integrated Chinese Medicine Holdings',
    limit: 'Five dogs per group. Survival was compared with older papers, not with dogs in the same study',
    s: 'Brown and Reetz, University of Pennsylvania, Evid Based Complement Alternat Med 2012', u: BROWN,
  },
  {
    id: 'gedney', year: 2022, kind: 'Randomized trial', dogs: 101, who: 'Dogs with hemangiosarcoma of the spleen, after the spleen was removed',
    product: "I'm-Yunity PSP", amount: 'Not given in the free summary',
    compared: '51 dogs on PSP alone (the owners chose this, not blinded), 25 on doxorubicin plus placebo, 25 on doxorubicin plus PSP (these two groups were assigned at random, blinded)',
    found: 'Adding PSP to doxorubicin did not improve survival. Male dogs: no significant difference between the groups. Female dogs on PSP alone had significantly reduced survival compared with females on doxorubicin and placebo (hazard ratio 0.21, p = .004)',
    paid: 'Integrated Chinese Medicine Holdings, the maker, is listed as the funder on PubMed',
    limit: 'We could read only the summary, the full paper is behind a paywall. Dogs on PSP alone were not assigned at random',
    s: 'Gedney and others, University of Pennsylvania, Vet Comp Oncol 2022', u: GEDNEY,
  },
  {
    id: 'wang', year: 2026, kind: 'Feeding trial', dogs: 20, who: 'Healthy adult beagles, 10 per group',
    product: "A powder of water extracts of turkey tail, red reishi and lion's mane, mixed with bovine colostrum", amount: '1.8 g of the mix a day on the food, for 12 weeks',
    compared: 'The mix against a placebo powder. Randomized and blinded',
    found: 'All dogs stayed healthy. Blood chemistry, blood counts, antibodies and oxidative stress markers did not change. Dogs on the mix had more short-chain fatty acids in their stool, and five groups of gut bacteria shifted',
    paid: 'Standard Process, a supplement maker, is listed as the funder on PubMed, and three of its staff are among the authors',
    limit: 'A blend, so nothing can be pinned on turkey tail. Healthy dogs only. We read the summary and the author list',
    s: 'Wang and others, University of Illinois, J Anim Sci 2026', u: WANG,
  },
  {
    id: 'chaikin', year: 2018, kind: 'Case report', dogs: 1, who: 'A 12-year-old terrier mix with hemangiosarcoma in one eye and the spleen',
    product: "I'm-Yunity PSP, with chlorambucil, the herbal product Yunnan Baiyao and omega-3 fatty acids", amount: '100 mg per kg a day',
    compared: 'Nothing. One dog',
    found: 'No spread to lungs, liver or heart was seen in 24 months. The dog was then put down after seizures that the authors thought came from a brain tumor',
    paid: 'No funding listed', limit: 'One dog on four treatments at once. It cannot show what any single one did',
    s: 'Chaikin and Welihozkiy, Case Rep Vet Med 2018', u: CHAIKIN,
  },
  {
    id: 'arai', year: 2019, kind: 'Case report', dogs: 1, who: 'A 6-year-old Wheaten terrier mix with hemangiosarcoma of the heart that had already spread',
    product: "I'm-Yunity PSP, after surgery, with doxorubicin, then cyclophosphamide and piroxicam", amount: '100 mg per kg a day, for life',
    compared: 'Nothing. One dog',
    found: 'Spread to the lungs was seen at 229 days. The dog was put down 318 days after surgery. The authors call the link between the extract and the long survival unclear',
    paid: 'No funding listed', limit: 'One dog on surgery and three drugs as well',
    s: 'Arai and others, Vet Sci 2019', u: ARAI,
  },
]

export type Cond = { k: string; cond: string; studies: string; dogs: number; best: string; say: string }
export const CONDITIONS: Cond[] = [
  { k: 'hsa', cond: 'Hemangiosarcoma of the spleen', studies: '2 trials, 2 case reports', dogs: 118, best: 'Randomized trial', say: 'The 15-dog pilot looked promising. The 101-dog trial found no survival gain from adding the extract to chemotherapy, and worse survival in female dogs given the extract alone than in females given chemotherapy.' },
  { k: 'cancer', cond: 'Any other cancer (lymphoma, bone, mast cell and others)', studies: 'None found', dogs: 0, best: 'No dog study', say: 'We found no published study of turkey tail in dogs with another cancer. A 2007 study of a different mushroom, maitake, in 15 dogs with lymphoma saw no tumor shrink by half.' },
  { k: 'immune', cond: 'Immune support in a healthy dog', studies: '1 trial of a blend', dogs: 20, best: 'Randomized trial of a blend', say: 'Antibody levels and the immune cell test did not differ from placebo after 12 weeks. Nobody counted whether the dogs got sick less often.' },
  { k: 'gut', cond: 'Gut health', studies: '1 trial of a blend', dogs: 20, best: 'Randomized trial of a blend', say: 'Stool quality did not change. Short-chain fatty acids in the stool went up and a few groups of bacteria shifted. Whether that helps a dog was not tested.' },
  { k: 'other', cond: 'Allergies, joints, liver, anxiety, aging', studies: 'None found', dogs: 0, best: 'No dog study', say: 'No published dog study of turkey tail for any of these turned up in our search.' },
]

/** What four dog products print in their Target listings, plus the product the cancer studies used (from the 2012 paper). "-" = the listing does not say. */
export type DogLabel = { id: string; name: string; kind: string; mushrooms: string; part: string; amount: string; measure: string; seal: string; src: string; u: string }
export const LABELS: DogLabel[] = [
  { id: 'yunity', name: "I'm-Yunity, the product in the cancer studies", kind: 'Capsules', mushrooms: 'Turkey tail only, COV-1 strain', part: 'Cultured mycelium, extracted and purified', amount: 'Set by body weight in the studies', measure: 'PSP. The 2012 paper gives 46% soluble polysaccharide and 31% soluble protein', seal: '-', src: 'Brown and Reetz, 2012', u: BROWN },
  { id: 'real', name: 'Real Mushrooms Turkey Tail for dogs and cats', kind: '90 capsules', mushrooms: 'Turkey tail only', part: '-', amount: '-', measure: 'More than 30% beta-glucans, "dual extracted", "100% mushroom source", grain free', seal: 'NASC Quality Seal shown', src: 'Target listing', u: 'https://www.target.com/p/real-mushrooms-turkey-tail-support-for-your-pet-90-capsules/-/A-1003546164' },
  { id: 'dna', name: 'DNA PET Happy Immune Support Mix', kind: 'Powder, 3.5 oz', mushrooms: '7: maitake, cordyceps, turkey tail, shiitake, reishi, chaga, phellinus', part: 'Fruiting bodies, as extracts', amount: '245 mg of each mushroom per teaspoon', measure: 'USDA organic, grain free. No beta-glucan or PSP figure', seal: '-', src: 'Target listing', u: 'https://www.target.com/p/-/A-87249500' },
  { id: 'wonder', name: 'Wonder Paws Immune Support Mushroom Powder for Dogs', kind: 'Powder', mushrooms: "9: turkey tail, shiitake, maitake, reishi, chaga, lion's mane, cordyceps, oyster, royal sun", part: '-', amount: '-', measure: '"Organic turkey tail mushroom extract". No beta-glucan or PSP figure', seal: 'Says the brand is an NASC member', src: 'Target listing', u: 'https://www.target.com/p/-/A-91200796' },
  { id: 'snouts', name: 'Diggin Super Snouts Super Shrooms', kind: 'Powder', mushrooms: "7: chaga, cordyceps, lion's mane, maitake, reishi, shiitake, turkey tail", part: '-', amount: '-', measure: '"High beta-glucan content" with no percentage. "100% organic mushrooms grown in the USA"', seal: '-', src: 'Target listing', u: 'https://www.target.com/p/-/A-1009058946' },
]

export const TRIAL_DOGS = STUDIES.filter((s) => s.kind !== 'Case report').reduce((a, s) => a + s.dogs, 0)
export const TRIALS = STUDIES.filter((s) => s.kind !== 'Case report').length

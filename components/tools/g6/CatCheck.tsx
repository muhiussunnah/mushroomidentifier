'use client'

import { useState } from 'react'
import { Box, Pick, Num, Note, Line, Em } from './KUi'
import { fx, pos } from './kmath'

const ATE = [
  { k: 'plain', l: 'Plain mushroom from the store, raw or cooked' }, { k: 'garlic', l: 'Mushrooms cooked with garlic or onion' }, { k: 'soup', l: 'Cream of mushroom soup' }, { k: 'sauce', l: 'Mushroom gravy, truffle sauce or a ready meal' },
  { k: 'supp', l: 'Mushroom capsule, powder or coffee' }, { k: 'edible', l: 'Mushroom chocolate bar or gummy' }, { k: 'yard', l: 'Wild mushroom from the yard or a walk' }, { k: 'pot', l: 'Yellow mushroom from a houseplant pot' }, { k: 'unknown', l: 'I do not know' }]
const SIGNS = [{ k: 'none', l: 'No signs' }, { k: 'gut', l: 'Vomiting, diarrhea or drooling' }, { k: 'nerve', l: 'Wobbling, shaking, seizure, very sleepy' }, { k: 'blood', l: 'Weak, pale or yellow gums, collapse' }]
const WHY: Record<string, string> = {
  plain: 'ASPCA Poison Control does not expect harm from mushrooms sold in grocery stores for people. Watch your cat, and call if any sign starts.',
  garlic: 'The garlic and onion are the danger, not the mushroom. The Merck Veterinary Manual says cats are the most sensitive species, and signs can take several days. A cat that looks fine today still needs a call.',
  soup: 'Most of these soups contain onion or garlic. Read the ingredient list to the vet over the phone.',
  sauce: 'Ready sauces often contain garlic or onion. Keep the jar or pack and read the ingredients to the vet.',
  supp: 'We found no safety data for cats on these products. Keep the pack, because added ingredients can matter more than the mushroom.',
  edible: 'ASPCA Poison Control names these as a concern for pets. Chocolate and other added ingredients are a second problem. Tell the vet exactly what it was.',
  yard: 'Pet Poison Helpline says to treat every mushroom not bought for people as toxic. Some deadly kinds cause no signs for many hours.',
  pot: 'This is not a mushroom sold as food, so the Pet Poison Helpline rule applies: treat it as toxic until a specialist says otherwise.',
  unknown: 'Treat it as toxic until someone has identified it. Look for leftovers, a pack or a bitten mushroom.',
}
const box: React.CSSProperties = { border: '2px solid #b42318', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }

/** What was eaten and any signs, and who to call. No home treatment. `soupNa` is mg sodium per 100 g, `needNa` the published daily minimum per kg. */
export default function CatCheck({ soupNa, needNa }: { soupNa: number; needNa: number }) {
  const [ate, setAte] = useState('garlic'); const [sign, setSign] = useState('none'); const [late, setLate] = useState('soon'); const [lb, setLb] = useState('9'); const [tb, setTb] = useState('1')
  const calm = ate === 'plain' && sign === 'none'
  const mg = pos(tb) * 15 * (soupNa / 100); const need = (pos(lb) / 2.2046) * needNa
  return (
    <Box title="My cat ate a mushroom: what now?">
      <div className="grid gap-3 sm:grid-cols-3 mb-4">
        <Pick label="What was eaten" value={ate} onChange={setAte} opts={ATE} />
        <Pick label="Signs you see" value={sign} onChange={setSign} opts={SIGNS} />
        <Pick label="When" value={late} onChange={setLate} opts={[{ k: 'soon', l: 'In the last 6 hours' }, { k: 'late', l: 'More than 6 hours ago' }, { k: 'dk', l: 'I do not know' }]} />
      </div>
      <div className="rounded-xl p-4" style={calm ? { border: '1px solid var(--border-hover)', background: 'var(--accent-bg)', color: 'var(--text-primary)' } : box} aria-live="polite">
        <div className="font-playfair text-xl font-bold mb-1">{calm ? 'Watch your cat, and call if anything changes' : sign === 'none' ? 'Call a vet or a pet poison line now' : 'Go to a vet now, and call on the way'}</div>
        <p className="text-sm">{WHY[ate]}</p>
        {sign !== 'none' && ate === 'plain' && <p className="text-sm mt-2">Signs after a plain store mushroom may have another cause, so a vet should see your cat.</p>}
        {!calm && late !== 'soon' && ['yard', 'pot', 'unknown'].includes(ate) && <p className="text-sm mt-2">Signs that start more than 6 hours after eating a mushroom are the life-threatening kind, says the Merck Veterinary Manual. Do not wait for them.</p>}
        <p className="text-sm mt-3">Pet Poison Helpline <a href="tel:+18557647661" className="font-bold underline">(855) 764-7661</a> or ASPCA Poison Control <a href="tel:+18884264435" className="font-bold underline">(888) 426-4435</a>, day and night. Pet Poison Helpline charges $99 per case, and ASPCA may charge a fee too.</p>
        {!calm && <p className="text-sm mt-2">Do not treat your cat at home. Let the vet decide. Take the pack, or the rest of the mushroom in a paper bag.</p>}
      </div>
      {ate === 'soup' && <div className="mt-4">
        <div className="grid gap-3 grid-cols-2"><Num label="Cat's weight, pounds" value={lb} onChange={setLb} /><Num label="Condensed soup eaten, tablespoons" value={tb} onChange={setTb} /></div>
        <Line><Em>Sodium: about {fx(mg)} mg{need ? `, or ${fx(mg / need, 1)} times` : ''}</Em>{need ? ` the ${fx(need)} mg a cat this size needs in a day.` : '.'} Salt is the smaller worry here. Onion and garlic come first.</Line>
      </div>}
      <Note>This checker repeats what the named sources publish. It is not a diagnosis and cannot tell you that your cat is fine.</Note>
    </Box>
  )
}

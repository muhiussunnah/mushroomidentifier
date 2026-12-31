'use client'

import { useState } from 'react'
import { Box, Pick, Num, Tile, Note, Line, Em } from './KUi'
import { fx, pos, COOKED_CUPS_PER_LB, COOKED_YIELD } from './kmath'

const TYPES = [{ k: 'whole', l: 'White or cremini, whole, up to 1 inch' }, { k: 'quarter', l: 'White or cremini, quartered' }, { k: 'slice', l: 'White or cremini, sliced' }, { k: 'portobello', l: 'Portobello' }, { k: 'other', l: 'Shiitake, oyster, maitake, king oyster' }, { k: 'wild', l: 'Morel, chanterelle or another wild one' }]
const USES = [{ k: 'soup', l: 'Soup, stew or casserole' }, { k: 'pan', l: 'Pasta, eggs, pizza or stir-fry' }, { k: 'long', l: 'Not sure yet, keep them long' }]
const SIZES = [{ k: '1', l: '1 cup (half-pint)' }, { k: '2', l: '2 cups (pint)' }, { k: '4', l: '4 cups (quart)' }]
const STEAM: Record<string, string> = { whole: '5 minutes', quarter: '3 1/2 minutes', slice: '3 minutes', portobello: '3 minutes, in slices', other: '3 minutes, in slices' }

/** Steam or saute, for how long, and how many freezer containers the batch fills. */
export default function FreezeTool() {
  const [type, setType] = useState('slice'); const [use, setUse] = useState('pan'); const [lb, setLb] = useState('2'); const [size, setSize] = useState('2')
  const button = ['whole', 'quarter', 'slice'].includes(type)
  const saute = type === 'wild' || (use === 'long' ? false : !button || use === 'pan')
  const cups = pos(lb) * COOKED_CUPS_PER_LB; const n = Math.ceil(cups / Number(size) - 0.05)
  return (
    <Box title="Pick a freezing method">
      <div className="grid gap-3 sm:grid-cols-2 mb-4">
        <Pick label="Mushroom" value={type} onChange={setType} opts={TYPES} />
        <Pick label="What will you cook with them?" value={use} onChange={setUse} opts={USES} />
        <Num label="Fresh mushrooms, pounds" value={lb} onChange={setLb} />
        <Pick label="Freezer container" value={size} onChange={setSize} opts={SIZES} />
      </div>
      <div aria-live="polite">
        <div className="grid gap-3 grid-cols-2 sm:grid-cols-4">
          <Tile big={saute ? 'Saute' : 'Steam'} small="before freezing" />
          <Tile big={saute ? 'Almost done' : STEAM[type]} small={saute ? 'when to stop cooking' : 'over boiling water'} />
          <Tile big={`${fx(cups, 1)} cups`} small={`cooked, about ${fx(pos(lb) * COOKED_YIELD, 1)} lb`} />
          <Tile big={pos(lb) ? String(Math.max(1, n)) : '0'} small={`containers of ${size} ${size === '1' ? 'cup' : 'cups'}`} />
        </div>
        <Line>{saute
          ? <><Em>Why:</Em> {button ? 'they go straight back into a pan, already browned.' : 'Oregon State calls this the preferred method for many varieties.'} Cook small batches in a little butter or oil until almost done. Cool, pack with 1/2 inch of space at the top, and freeze.</>
          : <><Em>Why:</Em> steamed mushrooms keep longer than those heated in fat. First soak them 5 minutes in 1 pint of water with 1 teaspoon of lemon juice, so they stay light. Steam, cool at once in ice water, drain, and pack with 1/2 inch of space at the top.</>}</Line>
        {type === 'wild' && <Line><Em>Wild mushrooms:</Em> Oregon State advises preserving only mushrooms that are sold commercially, unless an expert has identified yours. Cook morels through before you eat them. Freezing is not cooking.</Line>}
        {(type === 'portobello' || type === 'other') && !saute && <Line>The published steam times are for button mushrooms. We use the slice time here, so check that thick pieces are hot in the center.</Line>}
      </div>
      <Note>Yield from the USDA Food Buying Guide: 1 pound of fresh mushrooms gives 2.08 cups of cooked, drained slices. Whole buttons pack more loosely, so allow an extra container.</Note>
    </Box>
  )
}

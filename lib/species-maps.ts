/** Weekly iNaturalist records per state behind the species map pages. Built by tools/state_site_data.py. */
import raw from '@/lib/data/species-maps.json'

export type SpeciesMap = { taxon: string; taxonId: number; research: number; all: number[]; y: number[]; byYear: Record<string, number>; species: { name: string; common: string | null; count: number }[]; states: Record<string, { a: number[]; y: number }> }
export const mapData = raw as unknown as { fetched: string; year: number; geo: { name: string; d: string; cx: number; cy: number; lat: number; lon: number }[]; maps: Record<string, SpeciesMap> }

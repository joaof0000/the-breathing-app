import { GOALS } from './goals';
import { levelOf, type Level } from './safety';
import { TABS } from './techniques';

export type Style = 'slow' | 'paced' | 'humming' | 'nostril' | 'cooling' | 'vigorous' | 'retention' | 'other';
export type Evidence = 'direct' | 'related' | 'traditional';
export type Origin = 'research' | 'yoga' | 'traditional' | 'modern';

interface Meta { style: Style; evidence: Evidence; origin: Origin }

/**
 * Honest labels for the library. "direct" = this practice has been studied;
 * "related" = the broader breathing pattern is studied; "traditional" = tradition-based, limited direct research.
 */
const META: Record<string, Meta> = {
  '478':            { style: 'paced',     evidence: 'related',     origin: 'modern' },
  box:              { style: 'paced',     evidence: 'related',     origin: 'modern' },
  wimhof:           { style: 'vigorous',  evidence: 'direct',      origin: 'modern' },
  tummo:            { style: 'vigorous',  evidence: 'traditional', origin: 'traditional' },
  nadi:             { style: 'nostril',   evidence: 'related',     origin: 'yoga' },
  surya:            { style: 'nostril',   evidence: 'traditional', origin: 'yoga' },
  chandra:          { style: 'nostril',   evidence: 'traditional', origin: 'yoga' },
  ujjayi:           { style: 'slow',      evidence: 'related',     origin: 'yoga' },
  kapalabhati:      { style: 'vigorous',  evidence: 'related',     origin: 'yoga' },
  bhastrika:        { style: 'vigorous',  evidence: 'related',     origin: 'yoga' },
  bhramari:         { style: 'humming',   evidence: 'related',     origin: 'yoga' },
  sitali:           { style: 'cooling',   evidence: 'traditional', origin: 'yoga' },
  murcha:           { style: 'retention', evidence: 'traditional', origin: 'yoga' },
  ninepurification: { style: 'nostril',   evidence: 'traditional', origin: 'traditional' },
  coherent:         { style: 'slow',      evidence: 'direct',      origin: 'research' },
  physiosigh:       { style: 'paced',     evidence: 'direct',      origin: 'research' },
  blink:            { style: 'other',     evidence: 'traditional', origin: 'modern' },
  rebirthing:       { style: 'vigorous',  evidence: 'traditional', origin: 'modern' },
  transformational: { style: 'vigorous',  evidence: 'traditional', origin: 'modern' },
  reversebreathing: { style: 'other',     evidence: 'traditional', origin: 'traditional' },
  kumbhaka:         { style: 'retention', evidence: 'traditional', origin: 'yoga' },
  hamsah:           { style: 'slow',      evidence: 'related',     origin: 'yoga' },
  transmutation:    { style: 'other',     evidence: 'traditional', origin: 'traditional' },
  naturalwalk:      { style: 'other',     evidence: 'traditional', origin: 'traditional' },
  custom:           { style: 'other',     evidence: 'related',     origin: 'modern' },
};

export function metaOf(tech: string): Meta {
  return META[tech] ?? { style: 'other', evidence: 'traditional', origin: 'modern' };
}

/** Which goals (calm, sleep, ...) list this technique. Derived from the goal picks so it never drifts. */
export function goalsOf(tech: string): string[] {
  return Object.entries(GOALS).filter(([, g]) => g.choices.some(c => c.tech === tech)).map(([k]) => k);
}

export const LIBRARY_TECHS: string[] = TABS.map(t => t.id);

const ORDER: Record<Level, number> = { gentle: 0, intermediate: 1, advanced: 2 };
export function byLevel(a: string, b: string) { return ORDER[levelOf(a)] - ORDER[levelOf(b)]; }

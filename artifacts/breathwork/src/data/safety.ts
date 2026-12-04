/** Risk tier of every technique. Gentle = fine for beginners; advanced = vigorous breathing or long retention. */
export type Level = 'gentle' | 'intermediate' | 'advanced';

const ADVANCED = ['wimhof', 'tummo', 'kapalabhati', 'bhastrika', 'rebirthing', 'transformational', 'kumbhaka', 'murcha', 'reversebreathing'];
const INTERMEDIATE = ['surya', 'ninepurification', 'transmutation', 'blink'];

/** Techniques that need the safety confirmation before starting. */
export const INTENSE_TECHS = ADVANCED;

export function levelOf(tech: string): Level {
  if (ADVANCED.includes(tech)) return 'advanced';
  if (INTERMEDIATE.includes(tech)) return 'intermediate';
  return 'gentle';
}

import { loadSessions, calcStreak } from '../hooks/useSessionStorage';

/**
 * "Glow" is how bright the flower of light is, 0..1.
 * It grows with practice and fades gently if you stop:
 *  - consecutive-day streak (7 days in a row = full streak credit)
 *  - number of days practised in the last 7
 *  - minutes practised in the last 3 days (30 min = full credit)
 */
export function computeGlow(): number {
  const sess = loadSessions();
  if (!sess.length) return 0;
  const now = Date.now();
  const DAY = 86400000;
  const streak = Math.min(calcStreak(sess), 7) / 7;
  const days7 = new Set(sess.filter(s => now - s.ts < 7 * DAY).map(s => s.date)).size / 7;
  const mins3 = sess.filter(s => now - s.ts < 3 * DAY).reduce((a, s) => a + s.dur, 0) / 60;
  const minutes = Math.min(mins3 / 30, 1);
  return Math.max(0, Math.min(1, 0.4 * streak + 0.3 * days7 + 0.3 * minutes));
}

export const SESSIONS_CHANGED = 'breathwork:sessions-changed';

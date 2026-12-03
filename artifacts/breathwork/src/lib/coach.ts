import { loadSessions, calcStreak, type SessionRecord } from '../hooks/useSessionStorage';
import { GOALS } from '../data/goals';
import { TECH_LABELS } from '../data/techniques';
import type { Extra } from '../i18n/extra';
import type { Lang } from '../i18n/lang';

export type PartOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export interface CoachSummary {
  totalSessions: number;
  daysPracticedLast7: number;
  streak: number;
  byTechnique: { tech: string; count: number; avgMinutes: number; avgMood: number | null }[];
  byPartOfDay: { part: PartOfDay; count: number; avgMood: number | null }[];
  recent: { tech: string; minutes: number; mood: number | null; part: PartOfDay; daysAgo: number }[];
}

export interface CoachRecommendation { tech: string; minutes: number; why: string }
export interface CoachAnswer { summary: string; insights: string[]; recommend: CoachRecommendation[] }

export function partOfDay(hour: number): PartOfDay {
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 22) return 'evening';
  return 'night';
}

const avg = (nums: number[]) => (nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : null);

/** A small, anonymous summary: no name, no notes, no free text. */
export function buildSummary(sessions: SessionRecord[] = loadSessions(), now = Date.now()): CoachSummary {
  const day = 864e5;
  const last7 = new Set(sessions.filter(s => now - s.ts < 7 * day).map(s => s.date));

  const techs = new Map<string, SessionRecord[]>();
  const parts = new Map<PartOfDay, SessionRecord[]>();
  for (const s of sessions) {
    techs.set(s.tech, [...(techs.get(s.tech) || []), s]);
    const p = partOfDay(new Date(s.ts).getHours());
    parts.set(p, [...(parts.get(p) || []), s]);
  }
  const mood = (list: SessionRecord[]) => avg(list.map(s => s.mood).filter((m): m is number => !!m));

  return {
    totalSessions: sessions.length,
    daysPracticedLast7: last7.size,
    streak: calcStreak(sessions),
    byTechnique: [...techs.entries()]
      .map(([tech, list]) => ({
        tech,
        count: list.length,
        avgMinutes: Math.round((avg(list.map(s => (s.dur || 0) / 60)) || 0) * 10) / 10,
        avgMood: mood(list),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 12),
    byPartOfDay: [...parts.entries()].map(([part, list]) => ({ part, count: list.length, avgMood: mood(list) })),
    recent: sessions.slice(-20).map(s => ({
      tech: s.tech,
      minutes: Math.round((s.dur || 0) / 6) / 10,
      mood: s.mood ?? null,
      part: partOfDay(new Date(s.ts).getHours()),
      daysAgo: Math.floor((now - s.ts) / day),
    })),
  };
}

/** What the coach knows about the app: goals -> techniques, and technique names. */
export function buildCatalog() {
  const goals: Record<string, string[]> = {};
  for (const [key, g] of Object.entries(GOALS)) goals[key] = g.choices.map(c => c.tech);
  return { goals, techniques: TECH_LABELS };
}

const GOAL_FOR_PART: Record<PartOfDay, string> = { morning: 'energy', afternoon: 'focus', evening: 'calm', night: 'sleep' };

/** Insights worked out on the phone: always available, no network, nothing sent anywhere. */
export function localCoach(summary: CoachSummary, x: Extra, now = new Date()): CoachAnswer {
  const c = x.coach;
  const insights: string[] = [];

  if (summary.totalSessions === 0) {
    insights.push(c.needData);
  } else {
    insights.push(c.days(summary.daysPracticedLast7));
    if (summary.streak >= 3) insights.push(c.streakNice(summary.streak));
    const rated = summary.byTechnique.filter(t => t.avgMood && t.count >= 2).sort((a, b) => (b.avgMood! - a.avgMood!));
    if (rated[0]) insights.push(c.best(TECH_LABELS[rated[0].tech] || rated[0].tech, rated[0].avgMood!.toFixed(1)));
    const bestPart = summary.byPartOfDay.filter(p => p.avgMood && p.count >= 2).sort((a, b) => (b.avgMood! - a.avgMood!))[0];
    if (bestPart) insights.push(c.bestTime(c.parts[bestPart.part]));
  }

  // Suggest something for right now, from the goal that fits this time of day.
  const part = partOfDay(now.getHours());
  const goal = GOALS[GOAL_FOR_PART[part]];
  const used = new Map(summary.byTechnique.map(t => [t.tech, t.count]));
  const choice = goal
    ? [...goal.choices].sort((a, b) => (used.get(b.tech) || 0) - (used.get(a.tech) || 0))[0]
    : null;
  const why = { morning: c.suggestMorning, afternoon: c.suggestDay, evening: c.suggestEvening, night: c.suggestNight }[part];
  const recommend: CoachRecommendation[] = choice ? [{ tech: choice.tech, minutes: 5, why }] : [];
  return { summary: '', insights, recommend };
}

// ── Optional AI coach (needs a small server holding the API key) ───────────
const COACH_URL: string = (import.meta.env.VITE_COACH_URL as string | undefined) || '';
export const coachConnected = COACH_URL.length > 0;

export async function askCoach(question: string, lang: Lang): Promise<CoachAnswer> {
  if (!COACH_URL) throw new Error('NOT_CONNECTED');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 40_000);
  try {
    const res = await fetch(COACH_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: question.slice(0, 500), lang, summary: buildSummary(), catalog: buildCatalog() }),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error('HTTP_' + res.status);
    const data = await res.json();
    return sanitize(data);
  } finally {
    clearTimeout(timer);
  }
}

/** Never trust the model's output: keep only known techniques and plain text. */
function sanitize(d: unknown): CoachAnswer {
  const o = (d && typeof d === 'object' ? d : {}) as Record<string, unknown>;
  const str = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');
  const insights = Array.isArray(o.insights) ? o.insights.map(v => str(v, 300)).filter(Boolean).slice(0, 5) : [];
  const recommend = (Array.isArray(o.recommend) ? o.recommend : [])
    .map(r => {
      const rr = (r && typeof r === 'object' ? r : {}) as Record<string, unknown>;
      const mins = typeof rr.minutes === 'number' ? Math.max(1, Math.min(30, Math.round(rr.minutes))) : 5;
      return { tech: str(rr.tech, 40), minutes: mins, why: str(rr.why, 300) };
    })
    .filter(r => r.tech in TECH_LABELS)
    .slice(0, 3);
  return { summary: str(o.summary, 600), insights, recommend };
}

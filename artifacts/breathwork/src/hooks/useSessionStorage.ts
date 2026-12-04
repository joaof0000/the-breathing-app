import { notify } from '../lib/notify';
import { currentX } from '../i18n/extra';
import { useCallback } from 'react';

const SK = 'breathwork_v4';
const LAST_TECH_KEY = 'breathwork_last_tech';

export interface SessionRecord {
  date: string;
  tech: string;
  ts: number;
  time: string;
  dur: number;
  insight?: string;
  mood?: number;
  note?: string;
}

function todayStr() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

let stOK = false;
try {
  localStorage.setItem('__t__', '1');
  localStorage.removeItem('__t__');
  stOK = true;
} catch {
  stOK = false;
}

let memS: SessionRecord[] = [];

export function loadSessions(): SessionRecord[] {
  if (!stOK) return memS;
  try { return JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch { return []; }
}

export function saveSessions(s: SessionRecord[]) {
  if (!stOK) { memS = s; }
  else { try { localStorage.setItem(SK, JSON.stringify(s)); } catch { notify(currentX().errors.storageFull); } }
  try { window.dispatchEvent(new Event('breathwork:sessions-changed')); } catch { /* empty */ }
}

export function loadLastTech(): string | null {
  if (!stOK) return null;
  try { return localStorage.getItem(LAST_TECH_KEY) || null; } catch { return null; }
}

export function saveLastTech(tech: string) {
  if (!stOK) return;
  try { localStorage.setItem(LAST_TECH_KEY, tech); } catch { /* empty */ }
}

export function addInsight(ts: number, insight: string) {
  const sessions = loadSessions();
  const idx = sessions.findIndex(s => s.ts === ts);
  if (idx !== -1) {
    sessions[idx] = { ...sessions[idx], insight: insight.trim() };
    saveSessions(sessions);
  }
}

export function addJournal(ts: number, mood: number, note: string) {
  const sessions = loadSessions();
  const idx = sessions.findIndex(s => s.ts === ts);
  if (idx !== -1) {
    sessions[idx] = {
      ...sessions[idx],
      ...(mood > 0 ? { mood } : {}),
      ...(note.trim() ? { note: note.trim() } : {}),
    };
    saveSessions(sessions);
  }
}

export function calcStreak(sess: SessionRecord[]): number {
  if (!sess.length) return 0;
  const days = [...new Set(sess.map(s => s.date))].sort();
  let n = 0;
  let chk = todayStr();
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i] === chk) {
      n++;
      const d = new Date(chk + 'T12:00:00');
      d.setDate(d.getDate() - 1);
      chk = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    } else break;
  }
  return n;
}

export function useSessionStorage() {
  const record = useCallback((tech: string, durSecs: number): number => {
    const s = loadSessions();
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    const ts = Date.now();
    s.push({ date: todayStr(), tech, ts, time: timeStr, dur: durSecs || 0 });
    saveSessions(s);
    saveLastTech(tech);
    return ts;
  }, []);

  const reset = useCallback(() => {
    saveSessions([]);
  }, []);

  return { record, reset, loadSessions, todayStr };
}

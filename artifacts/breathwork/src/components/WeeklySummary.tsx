import { useMemo } from 'react';
import { loadSessions, calcStreak, type SessionRecord } from '../hooks/useSessionStorage';
import { TECH_LABELS } from '../data/techniques';
import './WeeklySummary.css';

const MOODS = ['😔', '😐', '🙂', '😊', '🌟'];
const DAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function mondayOf(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
}
const dayStr = (d: Date) =>
  d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

function stats(list: SessionRecord[]) {
  const mins = Math.round(list.reduce((a, s) => a + (s.dur || 0), 0) / 60);
  const counts: Record<string, number> = {};
  list.forEach(s => { counts[s.tech] = (counts[s.tech] || 0) + 1; });
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  const moods = list.map(s => s.mood).filter((m): m is number => !!m);
  const mood = moods.length ? moods.reduce((a, b) => a + b, 0) / moods.length : null;
  return { sessions: list.length, mins, top, mood };
}

function delta(now: number, prev: number, unit: string) {
  const d = now - prev;
  if (d === 0) return `same as last week`;
  return `${d > 0 ? '▲' : '▼'} ${Math.abs(d)}${unit} vs last week`;
}

export default function WeeklySummary({ refreshKey }: { refreshKey: number }) {
  const data = useMemo(() => {
    const all = loadSessions();
    const start = mondayOf(new Date());
    const prevStart = new Date(start); prevStart.setDate(prevStart.getDate() - 7);
    const inRange = (s: SessionRecord, a: Date, b: Date) => s.ts >= a.getTime() && s.ts < b.getTime();
    const end = new Date(start); end.setDate(end.getDate() + 7);
    const thisWeek = all.filter(s => inRange(s, start, end));
    const lastWeek = all.filter(s => inRange(s, prevStart, start));
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start); d.setDate(d.getDate() + i);
      const key = dayStr(d);
      return { key, done: all.some(s => s.date === key), future: d.getTime() > Date.now() };
    });
    return { now: stats(thisWeek), prev: stats(lastWeek), days, streak: calcStreak(all) };
  }, [refreshKey]);

  const { now, prev, days, streak } = data;
  const todayKey = dayStr(new Date());

  return (
    <div className="weekly">
      <div className="weekly-title">This week</div>
      <div className="weekly-days">
        {days.map((d, i) => (
          <div key={d.key} className={`weekly-day${d.done ? ' done' : ''}${d.key === todayKey ? ' today' : ''}${d.future ? ' future' : ''}`}>
            <span className="weekly-dot">{d.done ? '●' : '○'}</span>
            <span className="weekly-dlabel">{DAY_LABELS[i]}</span>
          </div>
        ))}
      </div>
      {now.sessions === 0 ? (
        <div className="weekly-empty">No sessions yet this week. Even two minutes counts.</div>
      ) : (
        <div className="weekly-grid">
          <div className="weekly-stat">
            <b>{now.mins}<small> min</small></b>
            <span>{delta(now.mins, prev.mins, ' min')}</span>
          </div>
          <div className="weekly-stat">
            <b>{now.sessions}</b>
            <span>{delta(now.sessions, prev.sessions, '')}</span>
          </div>
          <div className="weekly-stat">
            <b>{streak}<small> day streak</small></b>
            <span>{now.top ? `Most used: ${TECH_LABELS[now.top] || now.top}` : ''}</span>
          </div>
          <div className="weekly-stat">
            <b>{now.mood ? MOODS[Math.round(now.mood) - 1] : '—'}</b>
            <span>{now.mood ? `Average mood after (${now.mood.toFixed(1)}/5)` : 'Rate your mood after a session'}</span>
          </div>
        </div>
      )}
    </div>
  );
}

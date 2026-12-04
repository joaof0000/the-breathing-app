import { useState } from 'react';
import { isNative } from '../lib/native';
import { useLang } from '../i18n/LangContext';
import { PAGE_TEXT } from '../i18n/pageText';
import './WeeklySummary.css';

const KEY = 'breathwork_cal_time_v1';
const pad = (n: number) => String(n).padStart(2, '0');

function stamp(d: Date) {
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
}

function startEnd(time: string) {
  const [h, m] = time.split(':').map(Number);
  const start = new Date();
  start.setHours(h, m, 0, 0);
  if (start.getTime() < Date.now()) start.setDate(start.getDate() + 1);
  const end = new Date(start.getTime() + 10 * 60000);
  return { start, end };
}

const esc = (s: string) => s.replace(/[\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');

export default function CalendarReminder() {
  const { lang } = useLang();
  const P = PAGE_TEXT[lang];
  const [time, setTime] = useState(() => { try { return localStorage.getItem(KEY) || '08:00'; } catch { return '08:00'; } });
  const save = (v: string) => { setTime(v); try { localStorage.setItem(KEY, v); } catch { /* */ } };

  const googleUrl = () => {
    const { start, end } = startEnd(time || '08:00');
    const q = new URLSearchParams({
      action: 'TEMPLATE', text: P.remEventTitle, details: P.remEventDetails,
      dates: `${stamp(start)}/${stamp(end)}`, recur: 'RRULE:FREQ=DAILY',
    });
    return 'https://calendar.google.com/calendar/render?' + q.toString();
  };

  const downloadIcs = () => {
    const { start, end } = startEnd(time || '08:00');
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Breathwork//Daily reminder//EN', 'BEGIN:VEVENT',
      `UID:breathwork-daily-${Date.now()}@breathwork`, `DTSTAMP:${stamp(new Date())}`,
      `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`, 'RRULE:FREQ=DAILY',
      `SUMMARY:${esc(P.remEventTitle)}`, `DESCRIPTION:${esc(P.remEventDetails)}`,
      'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', `DESCRIPTION:${esc(P.remEventTitle)}`, 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'breathwork-daily.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  return (
    <div className="weekly reminder">
      <div className="weekly-title">🔔 {P.remTitle}</div>
      <div className="weekly-empty" style={{ marginBottom: '0.7rem' }}>{P.remSub}</div>
      <div className="backup-btns" style={{ flexWrap: 'wrap' }}>
        <input type="time" className="reminder-time" value={time} aria-label={P.remTime} onChange={e => save(e.target.value)} />
        <a className="history-export" href={googleUrl()} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
          📅 {P.remGoogle}
        </a>
        {!isNative && <button className="history-export" onClick={downloadIcs}>⬇ {P.remIcs}</button>}
      </div>
      <div className="weekly-empty" style={{ marginTop: '0.6rem', fontSize: '0.7rem' }}>{P.remNote}</div>
    </div>
  );
}

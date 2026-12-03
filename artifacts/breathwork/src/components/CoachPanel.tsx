import { useMemo, useState } from 'react';
import { buildSummary, localCoach, askCoach, coachConnected, type CoachAnswer } from '../lib/coach';
import { TECH_LABELS } from '../data/techniques';
import { notify } from '../lib/notify';
import { useLang } from '../i18n/LangContext';
import { useX } from '../i18n/extra';
import './WeeklySummary.css';

interface Props { refreshKey: number; onStartTech: (tech: string) => void }

export default function CoachPanel({ refreshKey, onStartTech }: Props) {
  const x = useX();
  const c = x.coach;
  const { lang } = useLang();
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [ai, setAi] = useState<CoachAnswer | null>(null);

  // On-device insights: instant, offline, private.
  const local = useMemo(() => localCoach(buildSummary(), x), [refreshKey, x]);
  const answer = ai ?? local;

  const run = async () => {
    setBusy(true);
    try {
      setAi(await askCoach(question, lang));
    } catch (e) {
      if (!(e instanceof Error && e.message === 'NOT_CONNECTED')) notify(c.error);
      setAi(null);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="weekly coach">
      <div className="weekly-title">✨ {c.title}</div>
      <div className="weekly-empty">{c.sub}</div>

      {coachConnected ? (
        <>
          <textarea className="coach-q" value={question} maxLength={500} placeholder={c.placeholder}
            onChange={e => setQuestion(e.target.value)} aria-label={c.ask} />
          <button className="history-export" disabled={busy} onClick={run}>
            {busy ? c.thinking : question.trim() ? c.send : c.analyze}
          </button>
        </>
      ) : (
        <div className="coach-note">{c.notConnected}</div>
      )}

      {answer.summary && <div className="coach-summary">{answer.summary}</div>}

      {answer.insights.length > 0 && (
        <>
          <div className="coach-h">{c.insightsTitle}</div>
          <ul className="coach-list">{answer.insights.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </>
      )}

      {answer.recommend.length > 0 && (
        <>
          <div className="coach-h">{c.tryTitle}</div>
          {answer.recommend.map((r, i) => (
            <div className="coach-rec" key={i}>
              <div>
                <b>{TECH_LABELS[r.tech] || r.tech} · {r.minutes} {x.weekly.min}</b>
                <span>{r.why}</span>
              </div>
              <button className="history-export" onClick={() => onStartTech(r.tech)}>{c.startThis}</button>
            </div>
          ))}
        </>
      )}

      {coachConnected && <div className="coach-note">{c.privacy}</div>}
    </div>
  );
}

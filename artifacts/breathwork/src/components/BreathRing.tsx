import { useEffect } from 'react';
import { useX } from '../i18n/extra';
import { useLang } from '../i18n/LangContext';
import './BreathRing.css';

interface Props {
  fill: number;
  phaseClass: string;
  phaseName: string;
  countdown: string;
  info: string;
  running: boolean;
  onBegin: () => void;
  onStop: () => void;
  paused?: boolean;
  onTogglePause?: () => void;
  showWimHofPrompt?: boolean;
  wimHofPromptText?: string;
  wimHofLiveTimer?: string;
  onWimHofStop?: () => void;
  showJournal?: boolean;
  journalText?: string;
  onJournalChange?: (t: string) => void;
  journalMood?: number;
  onJournalMoodChange?: (m: number) => void;
  onSaveInsight?: () => void;
  onSkipInsight?: () => void;
  onShare?: () => void;
  shareLoading?: boolean;
  idleIntention?: string;
  idleTechLabel?: string;
  idleGratitude?: string;
}

const CIRC = 2 * Math.PI * 95;

/** How "full of air" the breath is right now, 0 (empty) to 1 (full). Drives the circle and the flower. */
function breathLevel(phaseClass: string, phaseName: string, fill: number): number {
  const f = Math.min(1, Math.max(0, fill));
  const n = phaseName.toLowerCase();
  if (phaseClass === 'p-fire') return 0.55 + 0.3 * (f < 0.5 ? f * 2 : (1 - f) * 2); // quick pumps
  if (n.startsWith('inhale') || n.includes('inhale') || phaseClass === 'p-inhale') return f;
  if (n.startsWith('exhale') || n.includes('exhale') || phaseClass === 'p-exhale') return 1 - f;
  if (phaseClass === 'p-hold') return 1;     // holding in, full
  if (phaseClass === 'p-hold2') return 0;    // holding out, empty
  if (phaseClass === 'p-ret') return 0.1;    // retention after exhale
  return 0.5;
}

const MOOD_EMOJIS = ['😔', '😐', '🙂', '😊', '🌟'];

export default function BreathRing({
  fill,
  phaseClass,
  phaseName,
  countdown,
  info,
  running,
  onBegin,
  onStop,
  paused,
  onTogglePause,
  showWimHofPrompt,
  wimHofPromptText,
  wimHofLiveTimer,
  onWimHofStop,
  showJournal,
  journalText,
  onJournalChange,
  journalMood,
  onJournalMoodChange,
  onSaveInsight,
  onSkipInsight,
  onShare,
  shareLoading,
  idleIntention,
  idleTechLabel,
  idleGratitude,
}: Props) {
  const { t } = useLang();
  const x = useX();
  const phases = t.phases as Record<string, string>;

  const offset = CIRC * (1 - Math.min(1, Math.max(0, fill)));
  const isIdle = !running && !showWimHofPrompt && !showJournal;

  const displayPhase = phases[phaseName] ?? phaseName;
  const active = running || !!showWimHofPrompt;
  const breath = active ? breathLevel(phaseClass, phaseName, fill) : 0.5;

  // Share the breath with the background flower so it pulses with you.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--breath', String(breath));
  }, [breath]);
  useEffect(() => () => { document.documentElement.style.removeProperty('--breath'); }, []);

  return (
    <div
      className={`ring-wrap ${phaseClass}${isIdle ? ' ring-idle' : ''}${active ? ' ring-running' : ''}`}
      style={{ ['--breath' as string]: breath }}
    >
      <div className="breath-orb" aria-hidden="true" />
      <svg className="ring-svg" viewBox="0 0 220 220">
        <circle cx="110" cy="110" r="95" className="ring-track" />
        <circle
          cx="110" cy="110" r="95"
          className="ring-fill"
          strokeDasharray={CIRC}
          strokeDashoffset={offset}
          style={{ transition: fill === 0 ? 'none' : 'stroke-dashoffset 0.5s linear', opacity: fill < 0.03 ? 0 : 1 }}
        />
      </svg>

      <div className="ring-content">
        {isIdle && (
          <>
            {idleTechLabel && (
              <div className="ring-idle-tech">{idleTechLabel}</div>
            )}
            {idleGratitude && (
              <div className="ring-idle-grateful">{t.ring.gratefulFor}<br />
                <span className="ring-idle-grateful-text">{idleGratitude}</span>
              </div>
            )}
            {idleIntention && (
              <div className="ring-idle-intention">"{idleIntention}"</div>
            )}
            <button className="btn-begin" onClick={onBegin}>{t.ring.begin}</button>
          </>
        )}

        {running && !showWimHofPrompt && !showJournal && (
          <>
            <div className="r-phase">{paused ? x.pause.paused : displayPhase}</div>
            <div className="r-count">{countdown}</div>
            {info && <div className="r-info">{info}</div>}
            <div className="ring-actions">
              {onTogglePause && (
                <button className="btn-stop btn-pause" onClick={onTogglePause}>
                  {paused ? `▶ ${x.pause.resume}` : `❚❚ ${x.pause.pause}`}
                </button>
              )}
              <button className="btn-stop" onClick={onStop}>{t.ring.stop}</button>
            </div>
          </>
        )}

        {showWimHofPrompt && (
          <div className="wh-prompt">
            <div className="wh-prompt-text">{wimHofPromptText}</div>
            {wimHofLiveTimer && <div className="wh-live-timer">{wimHofLiveTimer}</div>}
            {onWimHofStop && (
              <button className="wh-stop-btn" onClick={onWimHofStop}>
                {t.session.wimhofBreatheNow}
              </button>
            )}
          </div>
        )}

        {showJournal && (
          <div className="journal-prompt">
            <div className="journal-label">How do you feel now?</div>
            <div className="journal-mood-row">
              {MOOD_EMOJIS.map((emoji, i) => {
                const rating = i + 1;
                return (
                  <button
                    key={rating}
                    className={`journal-mood-btn${journalMood === rating ? ' selected' : ''}`}
                    onClick={() => onJournalMoodChange?.(journalMood === rating ? 0 : rating)}
                    title={String(rating)}
                  >
                    {emoji}
                  </button>
                );
              })}
            </div>
            <textarea
              className="journal-textarea"
              placeholder={t.ring.journalPlaceholder}
              value={journalText}
              onChange={e => onJournalChange?.(e.target.value)}
              rows={2}
              maxLength={200}
            />
            <button className="journal-save-btn" onClick={onSaveInsight}>
              {t.ring.saveInsight}
            </button>
            {onShare && (
              <button
                className="journal-share-btn"
                onClick={onShare}
                disabled={shareLoading}
                title="Share session card"
              >
                {shareLoading ? '…' : '↗ Share'}
              </button>
            )}
            <button className="journal-skip-btn" onClick={onSkipInsight}>
              {t.ring.skipInsight}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { applyReminder, isNative, loadReminder } from '../lib/native';
import { notify } from '../lib/notify';
import { useX } from '../i18n/extra';
import './WeeklySummary.css';

export default function ReminderPanel() {
  const r = useX().reminder;
  const initial = loadReminder();
  const [enabled, setEnabled] = useState(initial.enabled);
  const [time, setTime] = useState(initial.time);
  const [busy, setBusy] = useState(false);

  useEffect(() => { /* keep state in sync if storage changed elsewhere */ }, []);

  const apply = async (on: boolean, t: string) => {
    setBusy(true);
    const res = await applyReminder(on, t);
    setBusy(false);
    if (res === 'ok') { setEnabled(true); notify(r.set(t)); }
    else if (res === 'cleared') { setEnabled(false); notify(r.cleared); }
    else if (res === 'denied') { setEnabled(false); notify(r.denied); }
    else { setEnabled(false); notify(r.nativeOnly); }
  };

  return (
    <div className="weekly reminder">
      <div className="weekly-title">🔔 {r.title}</div>
      <div className="weekly-empty" style={{ marginBottom: '0.7rem' }}>{isNative ? r.sub : r.nativeOnly}</div>
      {isNative && (
        <div className="backup-btns">
          <input
            type="time"
            className="reminder-time"
            value={time}
            aria-label={r.time}
            onChange={e => { setTime(e.target.value); if (enabled && e.target.value) void apply(true, e.target.value); }}
          />
          <button className="history-export" disabled={busy || !time} onClick={() => apply(!enabled, time)}>
            {enabled ? `✓ ${r.on}` : r.off}
          </button>
        </div>
      )}
    </div>
  );
}

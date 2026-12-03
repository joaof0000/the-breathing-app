import { useRef, useState } from 'react';
import { exportBackup, restoreBackup } from '../lib/backup';
import { useX } from '../i18n/extra';
import { notify } from '../lib/notify';
import './WeeklySummary.css';

export default function BackupPanel() {
  const fileRef = useRef<HTMLInputElement>(null);
  const b = useX().backup;
  const [msg, setMsg] = useState('');

  const onExport = async () => {
    try { await exportBackup(); setMsg(b.ready); }
    catch (e) { console.error(e); setMsg(b.failed); notify(b.failed); }
  };

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    try {
      const { sessions } = restoreBackup(await f.text());
      setMsg(b.restored(sessions));
      setTimeout(() => window.location.reload(), 1200);
    } catch (err) {
      setMsg(err instanceof Error && err.message === 'NOT_BACKUP' ? b.notBackup : err instanceof Error && err.message === 'NOT_VALID' ? b.notValid : b.unreadable);
    }
  };

  return (
    <div className="weekly backup">
      <div className="weekly-title">{b.title}</div>
      <div className="weekly-empty" style={{ marginBottom: '0.7rem' }}>
        {b.desc}
      </div>
      <div className="backup-btns">
        <button className="history-export" onClick={onExport}>{b.save}</button>
        <button className="history-export" onClick={() => fileRef.current?.click()}>{b.restore}</button>
        <input ref={fileRef} type="file" accept=".json,application/json" hidden onChange={onFile} />
      </div>
      {msg && <div className="backup-msg">{msg}</div>}
    </div>
  );
}
